(function () {
  "use strict";

  var body = document.body;
  var fab = document.getElementById("hf-fab");
  var drawer = document.getElementById("hf-drawer");
  var overlay = document.getElementById("hf-overlay");
  var drawerClose = document.querySelector(".hf-drawer-close");
  var form = document.getElementById("hf-rfq-form");
  var success = document.getElementById("hf-rfq-success");
  var openButtons = document.querySelectorAll("[data-rfq-open]");
  var burger = document.querySelector(".hf-burger");
  var mobileMenu = document.getElementById("hf-mobile-menu");
  var mobileClose = document.querySelector(".hf-mobile-close");

  var STORE_KEY = "caumert_rfq_fab_pos_v1";
  var isDragging = false;
  var moved = false;
  var startX = 0;
  var startY = 0;
  var startLeft = 0;
  var startTop = 0;
  var activePointer = null;

  function edgeMargin() {
    return window.innerWidth <= 820 ? 16 : 24;
  }

  function fabSize() {
    return fab ? fab.offsetWidth : 48;
  }

  function clampTop(top) {
    var size = fabSize();
    return Math.max(16, Math.min(window.innerHeight - size - 16, top));
  }

  function setFabPosition(left, top) {
    if (!fab) return;
    var size = fabSize();
    left = Math.max(edgeMargin(), Math.min(window.innerWidth - size - edgeMargin(), left));
    top = clampTop(top);
    fab.style.left = left + "px";
    fab.style.top = top + "px";
    fab.style.right = "auto";
    fab.style.bottom = "auto";
  }

  function positionFabFromStore() {
    if (!fab) return;
    var saved = null;
    try {
      saved = JSON.parse(window.localStorage.getItem(STORE_KEY) || "null");
    } catch (e) {
      saved = null;
    }
    var size = fabSize();
    var margin = edgeMargin();
    var top = saved && typeof saved.top === "number" ? saved.top : window.innerHeight * 0.55;
    var edge = saved && saved.edge === "left" ? "left" : "right";
    var left = edge === "left" ? margin : window.innerWidth - size - margin;
    setFabPosition(left, top);
  }

  function saveFabPosition(edge) {
    if (!fab) return;
    var size = fabSize();
    var left = parseFloat(fab.style.left || "0");
    var top = parseFloat(fab.style.top || "0");
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify({
        edge: edge,
        top: Math.round(top),
        size: size
      }));
    } catch (e) {
      /* ignore storage failures */
    }
  }

  function currentEdge() {
    if (!fab) return "right";
    var left = parseFloat(fab.style.left || "0");
    var size = fabSize();
    return left + size / 2 < window.innerWidth / 2 ? "left" : "right";
  }

  function snapFab() {
    if (!fab) return;
    var edge = currentEdge();
    var margin = edgeMargin();
    var size = fabSize();
    var left = edge === "left" ? margin : window.innerWidth - size - margin;
    setFabPosition(left, parseFloat(fab.style.top || "0"));
    saveFabPosition(edge);
  }

  /* ---------- Drawer ---------- */
  function isDrawerOpen() {
    return drawer && drawer.classList.contains("is-open");
  }

  function syncBodyLock() {
    var menuOpen = mobileMenu && mobileMenu.classList.contains("is-open");
    body.classList.toggle("hf-lock", isDrawerOpen() || menuOpen);
  }

  function resetDrawerForm() {
    if (!form || !success) return;
    if (!success.hidden) {
      form.reset();
      form.hidden = false;
      success.hidden = true;
    }
  }

  function openDrawer() {
    if (!drawer || !overlay) return;
    closeMobileMenu();
    resetDrawerForm();
    drawer.classList.add("is-open");
    overlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    syncBodyLock();
    window.setTimeout(function () {
      var first = drawer.querySelector("input");
      if (first) first.focus({ preventScroll: true });
    }, 260);
  }

  function closeDrawer() {
    if (!drawer || !overlay) return;
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    syncBodyLock();
    if (fab) fab.focus({ preventScroll: true });
  }

  if (openButtons.length) {
    Array.prototype.forEach.call(openButtons, function (button) {
      button.addEventListener("click", openDrawer);
    });
  }

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);

  /* ---------- Mobile menu ---------- */
  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    if (burger) burger.setAttribute("aria-expanded", "true");
    syncBodyLock();
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    if (burger) burger.setAttribute("aria-expanded", "false");
    syncBodyLock();
  }

  if (burger) burger.addEventListener("click", openMobileMenu);
  if (mobileClose) mobileClose.addEventListener("click", closeMobileMenu);
  if (mobileMenu) {
    Array.prototype.forEach.call(mobileMenu.querySelectorAll("a"), function (link) {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (isDrawerOpen()) closeDrawer();
      if (mobileMenu && mobileMenu.classList.contains("is-open")) closeMobileMenu();
    }
  });

  /* ---------- Inquiry form ---------- */
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var company = String(data.get("company") || "").trim();
      var email = String(data.get("email") || "").trim();
      var wechat = String(data.get("wechat") || "").trim();
      var message = String(data.get("message") || "").trim();
      var subject = "CAUMERT 询盘｜" + name + "｜" + (message ? message.slice(0, 32) : "产品咨询");
      var lines = [
        "姓名：" + name,
        "公司：" + company,
        "邮箱：" + email,
        "微信 / WhatsApp：" + wechat,
        "",
        "产品型号 / 需求：",
        message
      ];
      var mailto = "mailto:sales@caumert.com?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\r\n"));

      if (success) {
        form.hidden = true;
        success.hidden = false;
      }
      window.location.href = mailto;
    });
  }

  /* ---------- Floating button: drag + snap + remember ---------- */
  if (fab) {
    positionFabFromStore();

    fab.addEventListener("pointerdown", function (event) {
      if (event.button !== undefined && event.button !== 0) return;
      isDragging = true;
      moved = false;
      activePointer = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startLeft = parseFloat(fab.style.left || "0");
      startTop = parseFloat(fab.style.top || "0");
      fab.classList.add("is-dragging");
      try { fab.setPointerCapture(event.pointerId); } catch (e) {}
      event.preventDefault();
    });

    fab.addEventListener("pointermove", function (event) {
      if (!isDragging || event.pointerId !== activePointer) return;
      var dx = event.clientX - startX;
      var dy = event.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      setFabPosition(startLeft + dx, startTop + dy);
      event.preventDefault();
    });

    function finishDrag(event) {
      if (!isDragging || event.pointerId !== activePointer) return;
      isDragging = false;
      fab.classList.remove("is-dragging");
      try { fab.releasePointerCapture(event.pointerId); } catch (e) {}
      activePointer = null;
      if (moved) {
        snapFab();
      } else {
        openDrawer();
      }
      event.preventDefault();
    }

    fab.addEventListener("pointerup", finishDrag);
    fab.addEventListener("pointercancel", function (event) {
      if (event.pointerId !== activePointer) return;
      isDragging = false;
      activePointer = null;
      fab.classList.remove("is-dragging");
      snapFab();
    });

    fab.addEventListener("click", function (event) {
      if (event.detail === 0) openDrawer();
    });

    window.addEventListener("resize", function () {
      var edge = currentEdge();
      var margin = edgeMargin();
      var size = fabSize();
      var currentTop = parseFloat(fab.style.top || "0");
      var left = edge === "left" ? margin : window.innerWidth - size - margin;
      setFabPosition(left, currentTop);
    });
  }
})();
