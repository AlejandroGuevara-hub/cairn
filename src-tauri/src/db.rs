use std::fs;
use std::path::PathBuf;
use std::sync::Mutex;
use std::time::Duration;

use rusqlite::{Connection, params_from_iter, types::ValueRef};
use serde::Deserialize;
use serde_json::{Map, Number, Value};
use tauri::{AppHandle, Manager, State};

#[derive(Default)]
pub struct DbState {
    inner: Mutex<Option<OpenDb>>,
}

struct OpenDb {
    project_id: String,
    path: PathBuf,
    conn: Connection,
}

#[derive(Deserialize)]
pub struct SqlStatement {
    sql: String,
    #[serde(default)]
    params: Vec<Value>,
}

fn is_valid_project_id(id: &str) -> bool {
    id.len() == 26
        && id.bytes().all(|b| {
            matches!(
                b,
                b'0'..=b'9' | b'A'..=b'H' | b'J' | b'K' | b'M' | b'N' | b'P'..=b'T' | b'V'..=b'Z'
            )
        })
}

fn json_to_sql(value: &Value) -> Result<rusqlite::types::Value, String> {
    match value {
        Value::Null => Ok(rusqlite::types::Value::Null),
        Value::Bool(flag) => Ok(rusqlite::types::Value::Integer(i64::from(*flag))),
        Value::Number(number) => {
            if let Some(integer) = number.as_i64() {
                Ok(rusqlite::types::Value::Integer(integer))
            } else if let Some(float) = number.as_f64() {
                if float.is_finite() {
                    Ok(rusqlite::types::Value::Real(float))
                } else {
                    Err("Número no finito en parámetros SQL".to_string())
                }
            } else {
                Err("Número inválido en parámetros SQL".to_string())
            }
        }
        Value::String(text) => Ok(rusqlite::types::Value::Text(text.clone())),
        _ => Err("Parámetro SQL no escalar".to_string()),
    }
}

fn to_sql_params(values: &[Value]) -> Result<Vec<rusqlite::types::Value>, String> {
    values.iter().map(json_to_sql).collect()
}

fn lock_state<'a>(
    state: &'a State<'_, DbState>,
) -> Result<std::sync::MutexGuard<'a, Option<OpenDb>>, String> {
    state
        .inner
        .lock()
        .map_err(|_| "Estado de base de datos bloqueado".to_string())
}

#[tauri::command]
pub fn db_open_project(
    app: AppHandle,
    state: State<'_, DbState>,
    project_id: String,
) -> Result<(), String> {
    if !is_valid_project_id(&project_id) {
        return Err("ID de proyecto inválido".to_string());
    }

    let app_data = app
        .path()
        .app_data_dir()
        .map_err(|error| format!("No se encontró el directorio de datos: {error}"))?;
    let project_dir = app_data.join("projects").join(&project_id);
    fs::create_dir_all(&project_dir)
        .map_err(|error| format!("No se pudo crear la carpeta del proyecto: {error}"))?;
    let path = project_dir.join("project.sqlite");

    let conn = Connection::open(&path)
        .map_err(|error| format!("No se pudo abrir la base del proyecto: {error}"))?;
    conn.busy_timeout(Duration::from_secs(5))
        .map_err(|error| format!("No se pudo configurar busy_timeout: {error}"))?;
    conn.pragma_update(None, "foreign_keys", "ON")
        .map_err(|error| format!("No se pudo activar foreign_keys: {error}"))?;
    let _mode: String = conn
        .query_row("PRAGMA journal_mode = WAL", [], |row| row.get(0))
        .map_err(|error| format!("No se pudo activar WAL: {error}"))?;

    let mut guard = lock_state(&state)?;
    *guard = Some(OpenDb {
        project_id,
        path,
        conn,
    });
    Ok(())
}

#[tauri::command]
pub fn db_close_project(state: State<'_, DbState>) -> Result<(), String> {
    let mut guard = lock_state(&state)?;
    if let Some(open) = guard.take() {
        open.conn
            .close()
            .map_err(|(_, error)| format!("No se pudo cerrar la base: {error}"))?;
    }
    Ok(())
}

#[tauri::command]
pub fn db_execute(
    state: State<'_, DbState>,
    sql: String,
    params: Vec<Value>,
) -> Result<u64, String> {
    let guard = lock_state(&state)?;
    let open = guard
        .as_ref()
        .ok_or_else(|| "No hay proyecto abierto".to_string())?;
    let sql_params = to_sql_params(&params)?;
    let changed = open
        .conn
        .execute(&sql, params_from_iter(sql_params.iter()))
        .map_err(|error| format!("Error al ejecutar SQL: {error}"))?;
    Ok(changed as u64)
}

#[tauri::command]
pub fn db_select(
    state: State<'_, DbState>,
    sql: String,
    params: Vec<Value>,
) -> Result<Vec<Map<String, Value>>, String> {
    let guard = lock_state(&state)?;
    let open = guard
        .as_ref()
        .ok_or_else(|| "No hay proyecto abierto".to_string())?;
    let sql_params = to_sql_params(&params)?;
    let mut statement = open
        .conn
        .prepare(&sql)
        .map_err(|error| format!("Error al preparar SQL: {error}"))?;
    let columns: Vec<String> = statement
        .column_names()
        .map(|name| name.to_string())
        .collect();
    let mut rows = statement
        .query(params_from_iter(sql_params.iter()))
        .map_err(|error| format!("Error al consultar SQL: {error}"))?;
    let mut result = Vec::new();

    while let Some(row) = rows
        .next()
        .map_err(|error| format!("Error al leer resultado SQL: {error}"))?
    {
        let mut object = Map::new();
        for (index, name) in columns.iter().enumerate() {
            let value = match row
                .get_ref(index)
                .map_err(|error| format!("Error al leer columna SQL: {error}"))?
            {
                ValueRef::Null => Value::Null,
                ValueRef::Integer(integer) => Value::Number(Number::from(integer)),
                ValueRef::Real(float) => Number::from_f64(float)
                    .map(Value::Number)
                    .unwrap_or(Value::Null),
                ValueRef::Text(text) => Value::String(String::from_utf8_lossy(text).into_owned()),
                ValueRef::Blob(bytes) => Value::Array(
                    bytes
                        .iter()
                        .map(|byte| Value::Number(u64::from(*byte).into()))
                        .collect(),
                ),
            };
            object.insert(name.clone(), value);
        }
        result.push(object);
    }

    Ok(result)
}

#[tauri::command]
pub fn db_transaction(
    state: State<'_, DbState>,
    statements: Vec<SqlStatement>,
) -> Result<(), String> {
    let mut guard = lock_state(&state)?;
    let open = guard
        .as_mut()
        .ok_or_else(|| "No hay proyecto abierto".to_string())?;
    let transaction = open
        .conn
        .transaction()
        .map_err(|error| format!("No se pudo iniciar la transacción: {error}"))?;

    for statement in &statements {
        let params = to_sql_params(&statement.params)?;
        transaction
            .execute(&statement.sql, params_from_iter(params.iter()))
            .map_err(|error| format!("Error en transacción SQL: {error}"))?;
    }

    transaction
        .commit()
        .map_err(|error| format!("No se pudo confirmar la transacción: {error}"))?;
    Ok(())
}

#[tauri::command]
pub fn db_backup_project(
    state: State<'_, DbState>,
    project_id: String,
    label: String,
) -> Result<String, String> {
    if !is_valid_project_id(&project_id) {
        return Err("ID de proyecto inválido".to_string());
    }
    let valid_label = !label.is_empty()
        && label.len() <= 80
        && !label.contains("..")
        && label
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_' | b'.'));
    if !valid_label {
        return Err("Etiqueta de copia inválida".to_string());
    }

    let guard = lock_state(&state)?;
    let open = guard
        .as_ref()
        .ok_or_else(|| "No hay proyecto abierto".to_string())?;
    if open.project_id != project_id {
        return Err("El proyecto abierto no coincide".to_string());
    }

    let _: (i64, i64, i64) = open
        .conn
        .query_row("PRAGMA wal_checkpoint(TRUNCATE)", [], |row| {
            Ok((row.get(0)?, row.get(1)?, row.get(2)?))
        })
        .map_err(|error| format!("No se pudo preparar la copia: {error}"))?;

    let project_dir = open
        .path
        .parent()
        .ok_or_else(|| "Ruta de proyecto inválida".to_string())?;
    let backups_dir = project_dir.join("backups");
    fs::create_dir_all(&backups_dir)
        .map_err(|error| format!("No se pudo crear carpeta de copias: {error}"))?;
    let destination = backups_dir.join(format!("{label}.sqlite"));
    fs::copy(&open.path, &destination)
        .map_err(|error| format!("No se pudo crear la copia de seguridad: {error}"))?;

    Ok(destination.to_string_lossy().to_string())
}
