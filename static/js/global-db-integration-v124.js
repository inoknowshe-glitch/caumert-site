/* V12.4 family navigation layer: product page links, OE counts, honest empty states. */
(function () {
  var FAMILY_PAGES = {
    "classical": "/zh/products/classical-v-belts/",
    "narrow": "/zh/products/narrow-v-belts/",
    "rawedge": "/zh/products/raw-edge-v-belts/",
    "banded": "/zh/products/banded-v-belts/",
    "metric-timing": "/zh/products/timing-belts/",
    "imperial-timing": "/zh/products/timing-belts/",
    "curvilinear": "/zh/products/timing-belts/",
    "ribbed": "/zh/products/poly-v-belts/"
  };

  var INDUSTRY_PAGES = {
    "auto-timing": "/zh/industries/automotive/",
    "accessory": "/zh/industries/automotive/",
    "agri": "/zh/industries/agriculture/",
    "powersports-cvt": "/zh/industries/motorcycle/",
    "conveyor": "/zh/industries/industrial/"
  };

  function renderFamilyMeta() {
    var store = window.CAUMERT_OE;
    if (!store || !Array.isArray(store.records)) return;

    var counts = {};
    store.records.forEach(function (r) {
      var id = r.family_id || (store.inferOeFamily ? store.inferOeFamily(r) : "unmapped");
      counts[id] = (counts[id] || 0) + 1;
    });

    document.querySelectorAll(".family[data-family-id]").forEach(function (card) {
      var id = card.getAttribute("data-family-id");
      var n = counts[id] || 0;
      var details = card.querySelector(".details");
      var oeBtn = card.querySelector(".family-oe-link");

      if (details && !details.querySelector(".family-oe-count")) {
        var label = document.createElement("b");
        label.className = "family-oe-count";
        label.textContent = "当前公开 OE / 设备应用行";
        var value = document.createElement("p");
        value.className = "family-oe-count-p";
        value.textContent = n
          ? n + " 条；均保留目录来源、适用范围与核验状态。"
          : "0 条；本产品族暂无公开可核验的应用行，不用猜测车型替代。";
        details.appendChild(label);
        details.appendChild(value);
      }

      if (oeBtn && n === 0) {
        oeBtn.disabled = true;
        oeBtn.classList.add("is-empty");
        oeBtn.setAttribute("aria-disabled", "true");
        oeBtn.textContent = "本产品族暂无公开 OE 应用行";
      }

      var page = FAMILY_PAGES[id];
      var pageLabel = "查看产品页与型号索引";
      if (!page && INDUSTRY_PAGES[id]) {
        page = INDUSTRY_PAGES[id];
        pageLabel = "查看行业应用与选型";
      }
      if (page && !card.querySelector(".family-product-link")) {
        var link = document.createElement("a");
        link.className = "family-product-link";
        link.href = page;
        link.innerHTML = pageLabel + " <span aria-hidden=\"true\">→</span>";
        if (oeBtn) oeBtn.parentNode.insertBefore(link, oeBtn);
        else card.appendChild(link);
      }
    });
  }

  function applyFamilyFromQuery() {
    var fam = new URLSearchParams(location.search).get("family");
    if (!fam) return;
    var tries = 0;
    function run() {
      var store = window.CAUMERT_OE;
      if (store && Array.isArray(store.records) && store.records.length) {
        if (typeof store.openOeForFamily === "function") store.openOeForFamily(fam);
        var familySelect = document.getElementById("oe-family");
        if (familySelect) familySelect.setAttribute("data-deep-link", fam);
        if (location.hash === "#oe-data") {
          var anchor = document.getElementById("oe-data");
          if (anchor) setTimeout(function () { anchor.scrollIntoView({ block: "start", behavior: "smooth" }); }, 120);
        }
      } else if (tries++ < 20) {
        setTimeout(run, 160);
      }
    }
    run();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderFamilyMeta);
  } else {
    renderFamilyMeta();
  }
  applyFamilyFromQuery();
})();
