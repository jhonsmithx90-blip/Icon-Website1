// ============================================================
// Icon Website - ORIGINAL readable version (Mohammad's master)
// No encoding / no security hiding here. Keep this private.
// For GitHub publishing, use the encoded version instead.
// ============================================================

"use strict";

// All icons are loaded from one plain JSON file.
let ICONS = [];

// Icons from #4005 (index 4004) onward are LOCKED.
const LOCK_FROM_INDEX = 4004;

// Unlock code for locked icons (case does not matter).
const UNLOCK_CODE = "IsmailX";

// Current page state.
const state = {
  query: "",
  sort: "popular", // Popular first is the fixed default on every load
  shown: 120, // how many cards are visible (infinite scroll adds more)
  current: null, // index of the open icon, or null
  tab: "web", // web | android | apple
  format: "xml", // xml | compose (Android tab)
  size: 96,
  color: "#111827",
  primary: "#111827",
  background: "white", // white | dark (for PNG/SVG export)
  unlockedFor: -1, // only the currently open icon can be unlocked
};

const $ = (selector) => document.querySelector(selector);

// ------------------------------------------------------------
// Load icon data
// ------------------------------------------------------------
async function loadIcons() {
  const response = await fetch("assets/icons-data.json");
  ICONS = await response.json();
  $("#loading").style.display = "none";
  renderGrid();
}

// ------------------------------------------------------------
// Search helpers
// ------------------------------------------------------------
// Normalize a name/query: lowercase, drop a trailing
// .xml/.svg/.png, and ignore spaces, underscores and hyphens.
function normalize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/\s*\.(xml|svg|png)\s*$/, "")
    .replace(/[\s_-]+/g, "");
}

// Return icon indexes in the current sort order, filtered by search.
function visibleIndexes() {
  let indexes = ICONS.map((_, i) => i);

  if (state.sort === "new") {
    // Newest locked icons first, then the rest in normal order.
    const locked = indexes.filter((i) => i >= LOCK_FROM_INDEX).reverse();
    const rest = indexes.filter((i) => i < LOCK_FROM_INDEX);
    indexes = locked.concat(rest);
  } else if (state.sort === "az") {
    indexes.sort((a, b) => (ICONS[a].name < ICONS[b].name ? -1 : 1));
  } else if (state.sort === "za") {
    indexes.sort((a, b) => (ICONS[a].name > ICONS[b].name ? -1 : 1));
  }
  // "popular" = original dataset order, nothing to do.

  if (state.query) {
    const q = normalize(state.query);
    indexes = indexes.filter(
      (i) =>
        normalize(ICONS[i].name).includes(q) ||
        normalize(ICONS[i].original).includes(q)
    );
  }
  return indexes;
}

// ------------------------------------------------------------
// Colors and SVG rendering
// ------------------------------------------------------------
// The icon's real primary color (first fixed color), or dark gray.
function primaryColor(icon) {
  if (icon.colors) {
    for (const color of icon.colors) {
      if (color) return color;
    }
  }
  return "#111827";
}

// Fill color for one path.
// - In the grid, original colors are kept.
// - In detail/export, paths with the primary color follow the
//   color picker; other fixed colors (like white) stay.
function fillFor(icon, pathIndex, pickedColor, inGrid) {
  const fixed = icon.colors ? icon.colors[pathIndex] : null;
  if (inGrid) return fixed || "#e5e7eb";
  if (!fixed) return pickedColor;
  if (fixed.toLowerCase() === state.primary.toLowerCase()) return pickedColor;
  return fixed;
}

// Build an SVG string for an icon. Optional solid background
// is used for PNG/SVG exports so shared icons display clearly.
function iconSvg(icon, size, pickedColor, inGrid, background) {
  let paths = "";
  icon.paths.forEach((pathData, i) => {
    paths +=
      '<path d="' + pathData + '" fill="' +
      fillFor(icon, i, pickedColor, inGrid) + '" fill-rule="evenodd"/>';
  });
  const bg = background
    ? '<rect width="24" height="24" fill="' + background + '"/>'
    : "";
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + size +
    '" height="' + size + '" viewBox="0 0 24 24">' + bg + paths + "</svg>"
  );
}

// ------------------------------------------------------------
// Grid
// ------------------------------------------------------------
function renderGrid() {
  const indexes = visibleIndexes();
  const grid = $("#grid");
  $("#count").textContent = "4109+ icons";

  let html = "";
  const count = Math.min(state.shown, indexes.length);
  for (let j = 0; j < count; j++) {
    const i = indexes[j];
    const icon = ICONS[i];
    const locked = i >= LOCK_FROM_INDEX;
    html +=
      '<button class="card" data-i="' + i + '">' +
      '<span class="badges">' +
      (locked
        ? '<span class="b new">NEW</span><span class="b lock">LOCKED</span>'
        : "") +
      "</span>" +
      '<span class="ic">' + iconSvg(icon, 44, primaryColor(icon), true) + "</span>" +
      '<span class="nm">' + icon.name + ".xml</span>" +
      '<span class="no">#' + (i + 1) + "</span>" +
      "</button>";
  }
  grid.innerHTML = html || '<p class="empty">No icons found</p>';

  grid.querySelectorAll(".card").forEach((card) => {
    card.onclick = () => openDetail(Number(card.dataset.i));
  });
}

// ------------------------------------------------------------
// Detail panel
// ------------------------------------------------------------
function isLockedNow() {
  return state.current >= LOCK_FROM_INDEX && state.unlockedFor !== state.current;
}

function openDetail(index) {
  state.current = index;
  state.unlockedFor = -1; // every open starts locked again
  const icon = ICONS[index];
  state.primary = primaryColor(icon);
  state.color = state.primary;
  state.tab = "web";
  state.format = "xml";
  state.size = 96;

  $("#detail").classList.add("open");
  $("#dname").textContent = icon.name + ".xml";
  $("#dno").textContent = "#" + (index + 1) + " of 4109+";
  $("#picker").value = state.color;
  $("#hex").textContent = state.color.toUpperCase();
  $("#codein").value = "";
  $("#err").textContent = "";
  updateDetail();
}

function closeDetail() {
  state.unlockedFor = -1; // closing locks the icon again
  state.current = null;
  $("#detail").classList.remove("open");
}

// Android Vector Drawable XML code for the open icon.
function xmlCode(icon) {
  let code =
    '<?xml version="1.0" encoding="utf-8"?>\n' +
    '<vector xmlns:android="http://schemas.android.com/apk/res/android"\n' +
    '    android:width="24dp"\n' +
    '    android:height="24dp"\n' +
    '    android:viewportWidth="24"\n' +
    '    android:viewportHeight="24">\n';
  icon.paths.forEach((pathData, i) => {
    code +=
      "    <path\n" +
      '        android:fillColor="' + fillFor(icon, i, state.color, false) + '"\n' +
      '        android:fillType="evenOdd"\n' +
      '        android:pathData="' + pathData + '"/>\n';
  });
  return code + "</vector>";
}

// Jetpack Compose ImageVector code for the open icon.
function composeCode(icon) {
  let code =
    "val " + icon.name.replace(/[^a-zA-Z0-9]/g, "") + "Icon: ImageVector\n" +
    "    get() = ImageVector.Builder(\n" +
    '        name = "' + icon.name + '", defaultWidth = 24.dp,\n' +
    "        defaultHeight = 24.dp, viewportWidth = 24f,\n" +
    "        viewportHeight = 24f\n" +
    "    ).apply {\n";
  icon.paths.forEach((pathData, i) => {
    const hex = fillFor(icon, i, state.color, false).slice(1).toUpperCase();
    code +=
      "        path(fill = SolidColor(Color(0xFF" + hex + "))) {\n" +
      '            addPathNodes("' + pathData + '")\n' +
      "        }\n";
  });
  return code + "    }.build()";
}

function updateDetail() {
  if (state.current === null) return;
  const icon = ICONS[state.current];
  const locked = isLockedNow();

  $("#preview").innerHTML = iconSvg(icon, state.size, state.color, false);
  $("#sizeval").textContent = state.size + "px";

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("on", tab.dataset.t === state.tab);
  });

  // SVG/PNG buttons + background selector: Web tab only.
  $("#webtools").style.display = state.tab === "web" ? "flex" : "none";
  $("#androidtools").style.display = state.tab === "android" ? "flex" : "none";
  $("#codewrap").style.display = state.tab === "android" ? "block" : "none";
  $("#code").textContent = locked
    ? "Locked — enter the unlock code to view code."
    : state.format === "xml"
      ? xmlCode(icon)
      : composeCode(icon);

  $("#copy").disabled = locked;
  $("#dlSvg").disabled = locked;
  $("#dl").textContent = locked
    ? "Download PNG"
    : "Download " +
      (state.tab === "web" ? "SVG" : state.tab === "android" ? "XML" : "PNG");

  $("#locknote").style.display = locked ? "block" : "none";
  $("#unlockbox").style.display =
    state.current >= LOCK_FROM_INDEX && locked ? "block" : "none";
}

// ------------------------------------------------------------
// Downloads (single icon only)
// ------------------------------------------------------------
function saveFile(filename, blob) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
    link.remove();
  }, 400);
}

function backgroundColor() {
  return state.background === "white" ? "#ffffff" : "#111827";
}

function downloadSvg() {
  const icon = ICONS[state.current];
  const svg = iconSvg(icon, 512, state.color, false, backgroundColor());
  saveFile(icon.name + ".svg", new Blob([svg], { type: "image/svg+xml" }));
}

function downloadPng() {
  const icon = ICONS[state.current];
  const svg = iconSvg(icon, 512, state.color, false, backgroundColor());
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    canvas.getContext("2d").drawImage(image, 0, 0, 512, 512);
    canvas.toBlob((blob) => saveFile(icon.name + ".png", blob));
  };
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// ------------------------------------------------------------
// Page events
// ------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  loadIcons();

  $("#search").addEventListener("input", function () {
    state.query = this.value;
    state.shown = 120;
    renderGrid();
  });

  $("#sort").addEventListener("change", function () {
    state.sort = this.value;
    state.shown = 120;
    renderGrid();
  });

  // Infinite scroll: load more cards when the sentinel is visible.
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      state.shown += 120;
      renderGrid();
    }
  }).observe($("#sentinel"));

  $("#close").onclick = closeDetail;
  $("#detail").addEventListener("click", function (event) {
    if (event.target === this) closeDetail();
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.onclick = () => {
      state.tab = tab.dataset.t;
      updateDetail();
    };
  });

  $("#minus").onclick = () => {
    state.size = Math.max(24, state.size - 8);
    updateDetail();
  };
  $("#plus").onclick = () => {
    state.size = Math.min(192, state.size + 8);
    updateDetail();
  };

  $("#picker").addEventListener("input", function () {
    state.color = this.value;
    $("#hex").textContent = this.value.toUpperCase();
    updateDetail();
  });

  $("#reset").onclick = () => {
    state.color = state.primary;
    $("#picker").value = state.color;
    $("#hex").textContent = state.color.toUpperCase();
    updateDetail();
  };

  document.querySelectorAll("[data-bg]").forEach((button) => {
    button.onclick = () => {
      state.background = button.dataset.bg;
      document.querySelectorAll("[data-bg]").forEach((b) =>
        b.classList.toggle("on", b === button)
      );
    };
  });

  document.querySelectorAll("[data-fmt]").forEach((button) => {
    button.onclick = () => {
      state.format = button.dataset.fmt;
      document.querySelectorAll("[data-fmt]").forEach((b) =>
        b.classList.toggle("on", b === button)
      );
      updateDetail();
    };
  });

  $("#dlSvg").onclick = () => {
    if (!isLockedNow()) downloadSvg();
  };
  $("#dlPng").onclick = downloadPng;

  $("#copy").onclick = () => {
    if (!isLockedNow() && navigator.clipboard) {
      navigator.clipboard.writeText($("#code").textContent);
    }
  };

  // Bottom download button follows the selected tab.
  // Locked icons can only download PNG.
  $("#dl").onclick = () => {
    if (isLockedNow() || state.tab === "apple") {
      downloadPng();
    } else if (state.tab === "web") {
      downloadSvg();
    } else {
      const icon = ICONS[state.current];
      saveFile(icon.name + ".xml", new Blob([xmlCode(icon)], { type: "text/xml" }));
    }
  };

  // Unlock: correct code unlocks ONLY the currently open icon.
  $("#unlock").onclick = () => {
    const entered = $("#codein").value.trim().toLowerCase();
    if (entered === UNLOCK_CODE.toLowerCase()) {
      state.unlockedFor = state.current;
      $("#err").textContent = "";
      updateDetail();
    } else {
      $("#err").textContent = "Wrong code";
    }
  };
});
