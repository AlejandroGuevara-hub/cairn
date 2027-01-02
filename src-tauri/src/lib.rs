mod db;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .manage(db::DbState::default())
        .invoke_handler(tauri::generate_handler![
            db::db_open_project,
            db::db_close_project,
            db::db_execute,
            db::db_select,
            db::db_transaction,
            db::db_backup_project
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
