(() => {
  "use strict";

  const SERIES = {
    spz: {
      title: "SPZ 窄 V 带系列",
      code: "SPZ",
      standard: "欧洲 DIN / ISO",
      dims: "9.7 × 8.0 mm（名义参考）",
      basis: "基准长度 Ld",
      note: "包布窄 V 带。截面尺寸为名义参考，正式规格以 CAUMERT 技术确认与采用的标准版本为准。",
      models: [
        { code: "SPZ-900", label: "Ld 900 mm", href: "/zh/products/narrow-v-belts/spz-900/" },
        { code: "SPZ-1400", label: "Ld 1400 mm", href: "/zh/products/narrow-v-belts/spz-1400/" }
      ]
    },
    spa: {
      title: "SPA 窄 V 带系列",
      code: "SPA",
      standard: "欧洲 DIN / ISO",
      dims: "12.7 × 10.0 mm（名义参考）",
      basis: "基准长度 Ld",
      note: "包布窄 V 带，欧洲标准独立系列。截面尺寸为名义参考，正式规格以技术确认与采用的标准版本为准。",
      models: [
        { code: "SPA-1250", label: "Ld 1250 mm", href: "/zh/products/narrow-v-belts/spa-1250/" },
        { code: "SPA-1800", label: "Ld 1800 mm", href: "/zh/products/narrow-v-belts/spa-1800/" }
      ]
    },
    spb: {
      title: "SPB 窄 V 带系列",
      code: "SPB",
      standard: "欧洲 DIN / ISO",
      dims: "16.3 × 13.0 mm（名义参考）",
      basis: "基准长度 Ld",
      note: "包布窄 V 带。SPB 与 5V / 15N 仅作近似截面参考，不代表可直接互换。",
      models: [
        { code: "SPB-2360", label: "Ld 2360 mm", href: "/zh/products/narrow-v-belts/spb-2360/" }
      ]
    },
    spc: {
      title: "SPC 窄 V 带系列",
      code: "SPC",
      standard: "欧洲 DIN / ISO",
      dims: "22.0 × 18.0 mm（名义参考）",
      basis: "基准长度 Ld",
      note: "包布窄 V 带，欧洲标准独立系列。SPC 与 8V / 25N 不建立等价关系。",
      models: [
        { code: "SPC-4500", label: "Ld 4500 mm", href: "/zh/products/narrow-v-belts/spc-4500/" }
      ]
    },
    "3v-9n": {
      title: "3V / 9N 窄 V 带系列",
      code: "3V / 9N",
      standard: "美洲 RMA / MPTA IP-22",
      dims: "9.5 × 8.0 mm（名义参考）",
      basis: "按所采用技术资料的 Le / 有效长度标记",
      note: "3V 与 9N 是同一美洲标准体系中的英制 / 公制标记。长度标记仍须按原设备标准核对。",
      models: []
    },
    "5v-15n": {
      title: "5V / 15N 窄 V 带系列",
      code: "5V / 15N",
      standard: "美洲 RMA / MPTA IP-22",
      dims: "15.9 × 13.5 mm（名义参考）",
      basis: "按所采用技术资料的 Le / 有效长度标记",
      note: "5V 与 15N 是同一美洲标准体系中的英制 / 公制标记。尺寸需按选定的 RMA / MPTA 技术表复核。",
      models: []
    },
    "8v-25n": {
      title: "8V / 25N 窄 V 带系列",
      code: "8V / 25N",
      standard: "美洲 RMA / MPTA IP-22",
      dims: "25.4 × 22.2 mm（名义参考）",
      basis: "按所采用技术资料的 Le / 有效长度标记",
      note: "8V 与 25N 是同一美洲标准体系中的英制 / 公制标记。不与 SPC 建立等价关系。",
      models: []
    }
  };

  const MODEL_ROWS = [
    { code: "SPZ-900", key: "SPZ900", series: "spz", href: "/zh/products/narrow-v-belts/spz-900/" },
    { code: "SPZ-1400", key: "SPZ1400", series: "spz", href: "/zh/products/narrow-v-belts/spz-1400/" },
    { code: "SPA-1250", key: "SPA1250", series: "spa", href: "/zh/products/narrow-v-belts/spa-1250/" },
    { code: "SPA-1800", key: "SPA1800", series: "spa", href: "/zh/products/narrow-v-belts/spa-1800/" },
    { code: "SPB-2360", key: "SPB2360", series: "spb", href: "/zh/products/narrow-v-belts/spb-2360/" },
    { code: "SPC-4500", key: "SPC4500", series: "spc", href: "/zh/products/narrow-v-belts/spc-4500/" }
  ];

  const STANDARD_LABEL = { eu: "欧洲 DIN / ISO", us: "美洲 RMA / MPTA" };
  const SERIES_ALIASES = {
    SPZ: "spz",
    SPA: "spa",
    SPB: "spb",
    SPC: "spc",
    "3V": "3v-9n",
    "9N": "3v-9n",
    "5V": "5v-15n",
    "15N": "5v-15n",
    "8V": "8v-25n",
    "25N": "8v-25n"
  };
  const STRUCTURE_LINKS = {
    "15J": { title: "联组窄 V 带", note: "15J 属于联组结构标记，不按单根 15N 处理。", href: "/zh/products/banded-v-belts/", label: "进入联组带目录" },
    "9J": { title: "联组窄 V 带", note: "9J 属于联组结构标记，不按单根 9N 处理。", href: "/zh/products/banded-v-belts/", label: "进入联组带目录" },
    "25J": { title: "联组窄 V 带", note: "25J 属于联组结构标记，不按单根 25N 处理。", href: "/zh/products/banded-v-belts/", label: "进入联组带目录" },
    "5VX": { title: "切边齿形窄 V 带", note: "X 类为切边齿形结构，转入独立目录。", href: "/zh/products/raw-edge-v-belts/", label: "进入切边齿形目录" },
    "3VX": { title: "切边齿形窄 V 带", note: "X 类为切边齿形结构，转入独立目录。", href: "/zh/products/raw-edge-v-belts/", label: "进入切边齿形目录" },
    "8VX": { title: "切边齿形窄 V 带", note: "X 类为切边齿形结构，转入独立目录。", href: "/zh/products/raw-edge-v-belts/", label: "进入切边齿形目录" },
    XPZ: { title: "切边齿形窄 V 带", note: "XPZ 属于切边齿形结构，转入独立目录。", href: "/zh/products/raw-edge-v-belts/", label: "进入切边齿形目录" },
    XPA: { title: "切边齿形窄 V 带", note: "XPA 属于切边齿形结构，转入独立目录。", href: "/zh/products/raw-edge-v-belts/", label: "进入切边齿形目录" },
    XPB: { title: "切边齿形窄 V 带", note: "XPB 属于切边齿形结构，转入独立目录。", href: "/zh/products/raw-edge-v-belts/", label: "进入切边齿形目录" },
    XPC: { title: "切边齿形窄 V 带", note: "XPC 属于切边齿形结构，转入独立目录。", href: "/zh/products/raw-edge-v-belts/", label: "进入切边齿形目录" }
  };

  const filterForm = document.getElementById("nv-filter-form");
  const filterStatus = document.getElementById("nv-filter-status");
  const filterBadge = document.getElementById("nv-filter-badge");
  const filterSidebar = document.getElementById("nv-sidebar");
  const filterOverlay = document.getElementById("nv-filter-overlay");
  const filterOpen = document.getElementById("nv-filter-open");
  const filterClose = document.getElementById("nv-filter-close");
  const cards = Array.from(document.querySelectorAll(".nv-series-card"));
  const blocks = Array.from(document.querySelectorAll(".nv-series-block"));
  const noResult = document.getElementById("nv-no-result");
  const searchForm = document.getElementById("nv-search-form");
  const searchInput = document.getElementById("nv-search-input");
  const searchResult = document.getElementById("nv-search-result");

  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[ch]));

  function norm(value) {
    return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  }

  function checkedStandards() {
    return Array.from(filterForm.querySelectorAll("input[name=standard]:checked")).map((el) => el.value);
  }

  function checkedSeries() {
    return Array.from(filterForm.querySelectorAll("input[name=series]:checked")).map((el) => el.value);
  }

  function applyFilters() {
    const standards = checkedStandards();
    const series = checkedSeries();
    const min = filterForm.elements.min.value.trim();
    const max = filterForm.elements.max.value.trim();
    let visible = 0;

    cards.forEach((card) => {
      const standardOk = standards.includes(card.dataset.standard);
      const seriesOk = series.length === 0 || series.includes(card.dataset.series);
      const show = standardOk && seriesOk;
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });

    blocks.forEach((block) => {
      const hasVisible = Array.from(block.querySelectorAll(".nv-series-card")).some((card) => !card.classList.contains("is-hidden"));
      block.classList.toggle("is-hidden", !hasVisible);
    });

    noResult.hidden = visible !== 0;
    if (filterBadge) filterBadge.textContent = String(visible);

    let status;
    if (!standards.length) {
      status = "未选择标准体系，显示全部系列";
    } else if (visible === 0) {
      status = "没有匹配的系列，请调整筛选条件";
    } else {
      const labels = standards.map((value) => STANDARD_LABEL[value]).filter(Boolean);
      status = `已显示 ${visible} 个系列 · ${labels.join(" / ")}`;
    }
    if (min || max) {
      status += ` · 长度 ${min || "不限"}–${max || "不限"} mm（待系列确认）`;
    }
    filterStatus.textContent = status;

    if (window.matchMedia("(max-width: 1023px)").matches) closeFilter();
  }

  function markUnapplied() {
    filterStatus.textContent = "筛选已选择，点击“应用筛选”更新结果";
  }

  filterForm.addEventListener("change", markUnapplied);
  filterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });

  filterForm.querySelectorAll(".nv-group-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      const body = document.getElementById(button.getAttribute("aria-controls"));
      if (body) body.hidden = expanded;
    });
  });

  document.getElementById("nv-reset").addEventListener("click", () => {
    filterForm.querySelectorAll("input[name=standard]").forEach((input) => { input.checked = true; });
    filterForm.querySelectorAll("input[name=series]").forEach((input) => { input.checked = false; });
    filterForm.elements.min.value = "";
    filterForm.elements.max.value = "";
    applyFilters();
  });

  function openFilter() {
    filterSidebar.classList.add("is-open");
    filterOverlay.classList.add("is-open");
    filterOverlay.setAttribute("aria-hidden", "false");
    filterOpen.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeFilter() {
    filterSidebar.classList.remove("is-open");
    filterOverlay.classList.remove("is-open");
    filterOverlay.setAttribute("aria-hidden", "true");
    filterOpen.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  filterOpen.addEventListener("click", openFilter);
  filterClose.addEventListener("click", closeFilter);
  filterOverlay.addEventListener("click", closeFilter);

  /* series drawer */
  const drawer = document.getElementById("nv-series-drawer");
  const drawerOverlay = document.getElementById("nv-series-overlay");
  const drawerTitle = document.getElementById("nv-drawer-title");
  const drawerStd = document.getElementById("nv-drawer-std");
  const drawerBody = document.getElementById("nv-drawer-body");
  const drawerClose = document.getElementById("nv-drawer-close");

  function quoteHref(id) {
    return `/zh/request-a-quote/?category=narrow-v-belts&series=${encodeURIComponent(id)}`;
  }

  function openSeries(id, updateUrl = true) {
    const data = SERIES[id];
    if (!data) return;

    drawerTitle.textContent = data.title;
    drawerStd.textContent = data.standard;
    const modelHtml = data.models.length
      ? data.models.map((model) => `<a class="nv-model-row" href="${esc(model.href)}"><strong>${esc(model.code)}</strong><span>${esc(model.label)}</span><b aria-hidden="true">→</b></a>`).join("")
      : `<div class="nv-model-empty">当前网站未公开该系列的具体长度 SKU。可提交所需长度、数量与设备信息，由工程按订单确认。</div>`;

    drawerBody.innerHTML = `
      <div class="nv-drawer-specs">
        <div class="nv-drawer-spec"><span>标准体系</span><strong>${esc(data.standard)}</strong></div>
        <div class="nv-drawer-spec"><span>截面 b₀ × h</span><strong>${esc(data.dims)}</strong></div>
        <div class="nv-drawer-spec"><span>长度基准</span><strong>${esc(data.basis)}</strong></div>
        <div class="nv-drawer-spec"><span>供应方式</span><strong>按规格与订单确认</strong></div>
      </div>
      <p class="nv-drawer-note">${esc(data.note)}</p>
      <section class="nv-drawer-section">
        <h3>网站公开型号</h3>
        <div class="nv-model-list">${modelHtml}</div>
      </section>
      <div class="nv-drawer-actions">
        <a class="nv-btn is-primary" href="${esc(quoteHref(id))}">提交 ${esc(data.code)} 询盘</a>
        <a class="nv-btn is-ghost" href="/downloads/caumert-catalogue-2026.pdf" download>下载产品目录</a>
      </div>`;

    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawerOverlay.classList.add("is-open");
    drawerOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("series", id);
      window.history.pushState({ series: id }, "", url);
    }
    drawerClose.focus({ preventScroll: true });
  }

  function closeSeries(updateUrl = true) {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawerOverlay.classList.remove("is-open");
    drawerOverlay.setAttribute("aria-hidden", "true");
    if (!filterSidebar.classList.contains("is-open")) document.body.style.overflow = "";
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.delete("series");
      window.history.replaceState({}, "", url);
    }
  }

  document.querySelectorAll("[data-series-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openSeries(link.dataset.seriesLink);
    });
  });

  drawerClose.addEventListener("click", () => closeSeries());
  drawerOverlay.addEventListener("click", () => closeSeries());

  /* search */
  function showSearchResult(html) {
    searchResult.innerHTML = html;
  }

  function seriesResult(id, query, extraNote = "") {
    const data = SERIES[id];
    if (!data) return;
    showSearchResult(`
      <div class="nv-result-card">
        <div class="nv-result-main">
          <span class="nv-result-kicker">匹配结果</span>
          <h3>${esc(data.title)}</h3>
          <p>${esc(data.standard)} · ${esc(query)}${extraNote ? " · " + esc(extraNote) : ""}</p>
        </div>
        <div class="nv-result-actions">
          <a class="nv-btn is-primary" href="?series=${encodeURIComponent(id)}" data-open-series="${esc(id)}">查看规格与型号</a>
          <a class="nv-btn is-ghost" href="${esc(quoteHref(id))}">询盘</a>
        </div>
      </div>`);
  }

  function structureResult(info, query) {
    showSearchResult(`
      <div class="nv-result-card">
        <div class="nv-result-main">
          <span class="nv-result-kicker">结构类型识别</span>
          <h3>${esc(info.title)}</h3>
          <p>${esc(info.note)} 输入：${esc(query)}</p>
        </div>
        <div class="nv-result-actions">
          <a class="nv-btn is-primary" href="${esc(info.href)}">${esc(info.label)}</a>
        </div>
      </div>`);
  }

  function modelResult(model) {
    showSearchResult(`
      <div class="nv-result-card">
        <div class="nv-result-main">
          <span class="nv-result-kicker">精确型号</span>
          <h3>${esc(model.code)}</h3>
          <p>已匹配到公开型号详情页；长度与结构参数请在该页核对。</p>
        </div>
        <div class="nv-result-actions">
          <a class="nv-btn is-primary" href="${esc(model.href)}">查看型号详情</a>
        </div>
      </div>`);
  }

  function noSearchResult(query) {
    showSearchResult(`
      <div class="nv-result-card">
        <div class="nv-result-main">
          <span class="nv-result-kicker">未找到精确结果</span>
          <h3>没有匹配“${esc(query)}”的公开型号</h3>
          <p>请核对型号、标准或长度标记；也可提交旧带印字、顶部宽度、带高与设备信息，由工程团队协助确认。</p>
        </div>
        <div class="nv-result-actions">
          <a class="nv-btn is-primary" href="/zh/request-a-quote/?category=narrow-v-belts">提交技术协助</a>
          <a class="nv-btn is-ghost" href="/downloads/caumert-catalogue-2026.pdf" download>产品目录</a>
        </div>
      </div>`);
  }

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = searchInput.value.trim();
    if (!raw) {
      showSearchResult(`<div class="nv-result-card"><div class="nv-result-main"><span class="nv-result-kicker">搜索提示</span><h3>请输入型号或标记</h3><p>例如 SPB 2500、5V、9N、15J 或 5VX。</p></div></div>`);
      return;
    }

    const key = norm(raw);
    const model = MODEL_ROWS.find((row) => row.key === key);
    if (model) {
      modelResult(model);
      return;
    }

    if (STRUCTURE_LINKS[key]) {
      structureResult(STRUCTURE_LINKS[key], raw);
      return;
    }

    if (key.includes("SCHMALKEILRIEMEN")) {
      const match = ["SPZ", "SPA", "SPB", "SPC"].find((code) => key.includes(code));
      if (match) {
        seriesResult(match.toLowerCase(), raw, "德语产品词按语言别名检索");
        return;
      }
    }

    if (SERIES_ALIASES[key]) {
      seriesResult(SERIES_ALIASES[key], raw);
      return;
    }

    const prefix = ["SPZ", "SPA", "SPB", "SPC"].find((code) => key.startsWith(code) && key.length > code.length);
    if (prefix) {
      seriesResult(prefix.toLowerCase(), raw, "已识别系列；具体长度需按规格确认");
      return;
    }

    noSearchResult(raw);
  });

  searchResult.addEventListener("click", (event) => {
    const link = event.target.closest("[data-open-series]");
    if (link) {
      event.preventDefault();
      openSeries(link.dataset.openSeries);
    }
  });

  /* initial state and URL state */
  applyFilters();
  const initialSeries = new URLSearchParams(window.location.search).get("series");
  if (initialSeries && SERIES[initialSeries]) {
    openSeries(initialSeries, false);
  }

  window.addEventListener("popstate", () => {
    const id = new URLSearchParams(window.location.search).get("series");
    if (id && SERIES[id]) openSeries(id, false);
    else closeSeries(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (drawer.classList.contains("is-open")) closeSeries();
    if (filterSidebar.classList.contains("is-open")) closeFilter();
  });
})();
