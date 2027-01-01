(function () {
  "use strict";

  const root = document.documentElement;
  const params = new URLSearchParams(window.location.search);

  if (params.has("embed")) {
    root.classList.add("embed");
  }

  const NOTES = {
    root: {
      title: "Mapa del proyecto",
      tags: ["#proyecto", "#tablero"],
      note: [
        "# Mapa del proyecto",
        "",
        "El tablero reúne las piezas de **Atlas** en un solo espacio: notas, decisiones y referencias conectadas.",
        "",
        "## Punto de partida",
        "- 8 nodos visibles y 5 conexiones.",
        "- Tres capas de foco: Lógica, Diseño y General.",
        "- Todo vive en local; el archivo es la fuente de verdad.",
        "",
        "> Cada nodo es un hito; cada conexión, un camino.",
      ].join("\n"),
    },
    logic: {
      title: "Lógica del producto",
      tags: ["#producto", "#alcance"],
      note: [
        "# Lógica del producto",
        "",
        "Lo que Cairn debe hacer y, sobre todo, lo que decide no hacer.",
        "",
        "## Reglas del MVP",
        "- Un proyecto es un tablero infinito con nodos y conexiones.",
        "- El grafo es libre: no hay jerarquía obligatoria.",
        "- Las capas atenúan o esconden; nunca borran.",
        "- Sin cuentas, sin nube y sin telemetría.",
        "",
        "> El contenido manda; la interfaz se retira.",
      ].join("\n"),
    },
    design: {
      title: "Diseño",
      tags: ["#identidad", "#interfaz"],
      note: [
        "# Diseño",
        "",
        "La interfaz se construye alrededor del contenido, no al revés.",
        "",
        "## Criterios",
        "- Tema oscuro cuidado para sesiones largas.",
        "- Jerarquía tipográfica clara y movimiento sobrio.",
        "- Conexiones presentes sin tapar el texto.",
        "- Selección reconocible y capas que aportan calma.",
        "",
        "> Menos adornos, más espacio para pensar.",
      ].join("\n"),
    },
    arch: {
      title: "Arquitectura",
      tags: ["#técnica", "#decisiones"],
      note: [
        "# Arquitectura",
        "",
        "Aplicación de escritorio local-first con **Tauri 2**, React, TypeScript y SQLite por proyecto.",
        "",
        "## Límites",
        "- Rust reducido al mínimo; dominio puro en TypeScript.",
        "- El motor de canvas es propio.",
        "- Sin peticiones de red en el MVP.",
        "- Los archivos del usuario son portables y legibles.",
        "",
        "> La simplicidad también es una decisión de arquitectura.",
      ].join("\n"),
    },
    research: {
      title: "Investigación",
      tags: ["#exploración", "#preguntas"],
      note: [
        "# Investigación",
        "",
        "Preguntas abiertas que alimentan las decisiones de producto y de identidad.",
        "",
        "## En curso",
        "- ¿Qué elementos concretos de Orca queremos retomar?",
        "- ¿Qué acento cromático acompaña mejor al tema oscuro?",
        "- ¿Cómo se leen los nodos con textos largos?",
        "- ¿Qué señales visuales debe tener una conexión tipada?",
        "",
        "> Una buena pregunta vale más que una respuesta rápida.",
      ].join("\n"),
    },
    spec: {
      title: "Sistema visual",
      tags: ["#identidad", "#decisión"],
      note: [
        "# Sistema visual",
        "",
        "La identidad de Cairn traduce el **montón de piedras** en un lenguaje sereno: piedra, tinta, papel y una señal de óxido.",
        "",
        "## Decisiones",
        "- El contenido manda; la interfaz se retira.",
        "- Las capas atenúan, no decoran.",
        "- Cada nodo es un hito; cada conexión, un camino.",
        "- Menhir da la estructura; Grabado, la materia; Hito, las capas; Nova Round, la voz.",
        "",
        "> Identidad aprobada: Menhir + Grabado + capas de Hito + Nova Round.",
      ].join("\n"),
    },
    typo: {
      title: "Tipografía y color",
      tags: ["#diseño", "#recursos"],
      note: [
        "# Tipografía y color",
        "",
        "Tres familias open source con papeles claros: **display**, **interfaz** y **monoespaciada**.",
        "",
        "## Reglas",
        "- La display se reserva para títulos y marca.",
        "- La interfaz sostiene la lectura y los controles.",
        "- La monoespaciada marca datos, código y etiquetas.",
        "- El acento se usa con moderación: selección, foco y estado.",
        "",
        "> El color señala; no decora.",
      ].join("\n"),
    },
    refs: {
      title: "Referencias",
      tags: ["#biblioteca", "#inspiración"],
      note: [
        "# Referencias",
        "",
        "Aplicaciones que inspiran experiencia y lenguaje visual, sin copiar su interfaz.",
        "",
        "## Qué miramos",
        "- **Figma:** precisión del canvas y paneles laterales.",
        "- **Obsidian Canvas:** Markdown local y tema oscuro cuidado.",
        "- **Heptabase:** claridad para estudiar e investigar.",
        "- **Miro y Canva:** sensación de espacio amplio y accesible.",
        "",
        "> La referencia orienta; la identidad debe ser propia.",
      ].join("\n"),
    },
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[ch];
    });
  }

  function renderInline(value) {
    return escapeHtml(value)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function renderMarkdown(source) {
    const lines = String(source).replace(/\r\n?/g, "\n").split("\n");
    let html = "";
    let listOpen = false;

    function closeList() {
      if (listOpen) {
        html += "</ul>";
        listOpen = false;
      }
    }

    for (const rawLine of lines) {
      const line = rawLine.trimEnd();
      let match;

      if (/^\s*$/.test(line)) {
        closeList();
        continue;
      }

      if ((match = line.match(/^###\s+(.+)/))) {
        closeList();
        html += "<h3>" + renderInline(match[1]) + "</h3>";
      } else if ((match = line.match(/^##\s+(.+)/))) {
        closeList();
        html += "<h2>" + renderInline(match[1]) + "</h2>";
      } else if ((match = line.match(/^#\s+(.+)/))) {
        closeList();
        html += "<h1>" + renderInline(match[1]) + "</h1>";
      } else if ((match = line.match(/^>\s?(.*)/))) {
        closeList();
        html += "<blockquote><p>" + renderInline(match[1]) + "</p></blockquote>";
      } else if ((match = line.match(/^[-*]\s+(.+)/))) {
        if (!listOpen) {
          html += "<ul>";
          listOpen = true;
        }
        html += "<li>" + renderInline(match[1]) + "</li>";
      } else {
        closeList();
        html += "<p>" + renderInline(line) + "</p>";
      }
    }

    closeList();
    return html;
  }

  function countWords(source) {
    const clean = String(source)
      .replace(/[#>*_`-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return clean ? clean.split(" ").length : 0;
  }

  function init() {
    const body = document.body;
    const themeButtons = Array.from(document.querySelectorAll("[data-set-theme]"));
    const layerButtons = Array.from(document.querySelectorAll("[data-layer]"));
    const restButtons = Array.from(document.querySelectorAll("[data-rest]"));
    const nodes = Array.from(document.querySelectorAll(".node"));
    const edgeGroups = Array.from(document.querySelectorAll(".edge-group"));
    const focusLabels = Array.from(document.querySelectorAll("[data-focus-label]"));
    const canvasFocusLabels = Array.from(document.querySelectorAll("[data-focus-canvas]"));
    const tabButtons = Array.from(document.querySelectorAll("[data-tab]"));
    const tabPanels = Array.from(document.querySelectorAll("[data-panel]"));
    const editor = document.querySelector("[data-editor]");
    const preview = document.querySelector("[data-preview]");
    const titleEl = document.querySelector("[data-inspector-title]");
    const tagsEl = document.querySelector("[data-inspector-tags]");
    const wordCountEl = document.querySelector("[data-word-count]");
    const board = document.querySelector("[data-board]");

    const nodeByKey = new Map();
    nodes.forEach(function (node) {
      nodeByKey.set(node.dataset.node, node);
    });

    const layerNames = { all: "Todas", logic: "Lógica", design: "Diseño" };
    let currentKey = null;

    function setTheme(theme) {
      const next = theme === "light" ? "light" : "dark";
      body.dataset.theme = next;
      themeButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.setTheme === next));
      });
    }

    themeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        setTheme(button.dataset.setTheme);
      });
    });

    function nodeMatches(node, layer) {
      if (layer === "all") return true;
      return String(node.dataset.layers || "")
        .split(/\s+/)
        .includes(layer);
    }

    function applyFocus(layer) {
      const activeLayer = ["all", "logic", "design"].includes(layer) ? layer : "all";
      const focused = activeLayer !== "all";
      let visibleCount = 0;

      layerButtons.forEach(function (button) {
        const isActive = button.dataset.layer === activeLayer;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      nodes.forEach(function (node) {
        const matches = nodeMatches(node, activeLayer);
        if (matches) visibleCount += 1;
        node.classList.toggle("is-lit", focused && matches);
        node.classList.toggle("is-dimmed", focused && !matches);
      });

      edgeGroups.forEach(function (group) {
        const fromNode = nodeByKey.get(group.dataset.from);
        const toNode = nodeByKey.get(group.dataset.to);
        const matches =
          activeLayer === "all" ||
          (fromNode && toNode && nodeMatches(fromNode, activeLayer) && nodeMatches(toNode, activeLayer));
        group.classList.toggle("is-lit", focused && Boolean(matches));
        group.classList.toggle("is-dimmed", focused && !matches);
      });

      focusLabels.forEach(function (label) {
        label.textContent =
          activeLayer === "all"
            ? "Todas (" + nodes.length + ")"
            : layerNames[activeLayer] + " (" + visibleCount + ")";
      });

      canvasFocusLabels.forEach(function (label) {
        label.textContent =
          activeLayer === "all"
            ? "Todas las capas"
            : "Capa " + layerNames[activeLayer] + " · " + visibleCount + " nodos";
      });
    }

    function applyRest(mode) {
      const activeMode = mode === "hide" ? "hide" : "dim";
      if (board) board.dataset.rest = activeMode;
      restButtons.forEach(function (button) {
        const isActive = button.dataset.rest === activeMode;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }

    layerButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyFocus(button.dataset.layer);
      });
    });

    restButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyRest(button.dataset.rest);
      });
    });

    function updateWordCount(value) {
      if (!wordCountEl) return;
      const count = countWords(value);
      wordCountEl.textContent = count + (count === 1 ? " palabra" : " palabras");
    }

    function renderPreview() {
      if (!editor || !preview) return;
      preview.innerHTML = renderMarkdown(editor.value);
      updateWordCount(editor.value);
    }

    function selectTab(name) {
      const target = name === "preview" ? "preview" : "edit";
      tabButtons.forEach(function (button) {
        const isActive = button.dataset.tab === target;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-selected", String(isActive));
        button.tabIndex = isActive ? 0 : -1;
      });
      tabPanels.forEach(function (panel) {
        panel.hidden = panel.dataset.panel !== target;
      });
    }

    tabButtons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        selectTab(button.dataset.tab);
      });
      button.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = tabButtons[(index + direction + tabButtons.length) % tabButtons.length];
        selectTab(next.dataset.tab);
        next.focus();
      });
    });

    function selectNode(node, rerender) {
      if (!node) return;
      nodes.forEach(function (item) {
        const isSelected = item === node;
        item.classList.toggle("is-selected", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      });

      currentKey = node.dataset.node;
      const titleNode = node.querySelector("h3");
      const info = NOTES[currentKey] || {
        title: titleNode ? titleNode.textContent : "Nota",
        tags: ["#nota"],
        note: "# " + (titleNode ? titleNode.textContent : "Nota") + "\n\nEscribe aquí la nota del nodo.",
      };

      if (titleEl) titleEl.textContent = info.title;
      if (tagsEl) {
        tagsEl.replaceChildren.apply(
          tagsEl,
          info.tags.map(function (tag) {
            const span = document.createElement("span");
            span.className = "tag";
            span.textContent = tag;
            return span;
          })
        );
      }
      if (editor) editor.value = info.note;
      if (rerender !== false) renderPreview();
    }

    nodes.forEach(function (node) {
      node.addEventListener("click", function () {
        selectNode(node);
      });
      node.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectNode(node);
        }
      });
    });

    if (editor) {
      editor.addEventListener("input", function () {
        if (currentKey && NOTES[currentKey]) {
          NOTES[currentKey].note = editor.value;
        }
        renderPreview();
      });
    }

    const initialNode = document.querySelector(".node.is-selected") || nodes[0] || null;

    setTheme(params.get("theme") === "light" || body.dataset.theme === "light" ? "light" : "dark");
    applyFocus("all");
    applyRest("dim");
    selectTab("edit");
    selectNode(initialNode);
    renderPreview();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
