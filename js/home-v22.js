(function () {
  "use strict";

  var page = document.querySelector(".hv-page");
  if (!page) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mobileQuery = window.matchMedia("(max-width: 767px)");
  var railKey = "caumert-contact-rail-v2";

  function isMobile() { return mobileQuery.matches; }
  function clamp(value, min, max) { return Math.min(Math.max(value, min), max); }

  /* ---------------- sticky header + back to top ---------------- */
  var header = document.getElementById("hv-header");
  var backtop = document.getElementById("hv-backtop");

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
    if (backtop) backtop.classList.toggle("is-visible", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backtop) {
    backtop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------- mobile menu ---------------- */
  var burger = document.getElementById("hv-burger");
  var mobileMenu = document.getElementById("hv-mobile-menu");
  var mobileClose = document.getElementById("hv-mobile-close");
  var menuOpen = false;

  function syncBodyLock() {
    var locked = menuOpen || drawerOpen;
    document.body.classList.toggle("hv-lock", locked);
  }

  function setMenu(open) {
    if (!mobileMenu || !burger) return;
    menuOpen = open;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    syncBodyLock();
    if (open && mobileClose) {
      setTimeout(function () { mobileClose.focus(); }, 220);
    } else if (!open) {
      burger.focus();
    }
  }

  if (burger) {
    burger.addEventListener("click", function () {
      setMenu(!menuOpen);
    });
  }
  if (mobileClose) {
    mobileClose.addEventListener("click", function () { setMenu(false); });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }
  mobileQuery.addEventListener("change", function () {
    if (!isMobile() && menuOpen) setMenu(false);
  });

  /* ---------------- contact rail: drag + snap + memory ---------------- */
  var rail = document.getElementById("hv-rail");
  var grip = document.getElementById("hv-rail-grip");
  var railDrag = null;
  var railDragging = false;

  function clearRailInline() {
    if (!rail) return;
    rail.style.left = "";
    rail.style.right = "";
    rail.style.top = "";
    rail.style.transform = "";
  }

  function readRailMemory() {
    try {
      var raw = window.localStorage.getItem(railKey);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || data.side !== "left" && data.side !== "right") return null;
      var ratio = Number(data.topRatio);
      if (!isFinite(ratio)) return null;
      return { side: data.side, topRatio: clamp(ratio, 0, 1) };
    } catch (err) { return null; }
  }

  function applyRailPosition(side, ratio) {
    if (!rail || isMobile()) return;
    rail.style.left = side === "left" ? "22px" : "auto";
    rail.style.right = side === "right" ? "22px" : "auto";
    rail.style.top = (clamp(ratio, 0, 1) * 100) + "%";
    rail.style.transform = "translateY(-50%)";
  }

  function restoreRail() {
    if (!rail) return;
    if (isMobile()) {
      clearRailInline();
      return;
    }
    var saved = readRailMemory();
    if (saved) applyRailPosition(saved.side, saved.topRatio);
  }
  restoreRail();

  function beginRailDrag(event) {
    if (!rail || isMobile() || event.button !== undefined && event.button !== 0) return;
    var rect = rail.getBoundingClientRect();
    railDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      moved: false
    };
    railDragging = false;
    rail.classList.add("is-dragging");
    rail.style.left = rect.left + "px";
    rail.style.right = "auto";
    rail.style.top = rect.top + "px";
    rail.style.transform = "none";
    event.preventDefault();
    if (grip.setPointerCapture) {
      try { grip.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
    }
  }

  function moveRail(event) {
    if (!railDrag || !rail || event.pointerId !== railDrag.pointerId) return;
    var dx = event.clientX - railDrag.startX;
    var dy = event.clientY - railDrag.startY;
    if (!railDrag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
    railDrag.moved = true;
    railDragging = true;
    var maxLeft = Math.max(8, window.innerWidth - railDrag.width - 8);
    var maxTop = Math.max(8, window.innerHeight - railDrag.height - 8);
    var left = clamp(railDrag.left + dx, 8, maxLeft);
    var top = clamp(railDrag.top + dy, 8, maxTop);
    rail.style.left = left + "px";
    rail.style.top = top + "px";
    rail.style.right = "auto";
    rail.style.transform = "none";
  }

  function endRailDrag(event) {
    if (!railDrag || !rail || event.pointerId !== railDrag.pointerId) return;
    if (railDragging) {
      var rect = rail.getBoundingClientRect();
      var side = (rect.left + rect.width / 2) < (window.innerWidth / 2) ? "left" : "right";
      var top = clamp(rect.top, 12, Math.max(12, window.innerHeight - rect.height - 12));
      var ratio = clamp((top + rect.height / 2) / window.innerHeight, 0, 1);
      applyRailPosition(side, ratio);
      try {
        window.localStorage.setItem(railKey, JSON.stringify({ side: side, topRatio: ratio }));
      } catch (err) { /* storage can be disabled */ }
    }
    rail.classList.remove("is-dragging");
    railDrag = null;
    railDragging = false;
    if (grip.releasePointerCapture) {
      try { grip.releasePointerCapture(event.pointerId); } catch (err) { /* ignore */ }
    }
  }

  if (grip && rail) {
    grip.addEventListener("pointerdown", beginRailDrag);
    window.addEventListener("pointermove", moveRail, { passive: false });
    window.addEventListener("pointerup", endRailDrag);
    window.addEventListener("pointercancel", endRailDrag);
  }

  var railResizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(railResizeTimer);
    railResizeTimer = setTimeout(function () {
      if (isMobile()) {
        clearRailInline();
        railDrag = null;
        railDragging = false;
        if (rail) rail.classList.remove("is-dragging");
      } else {
        restoreRail();
      }
    }, 180);
  });

  function syncRailDock() {
    if (!rail) return;
    if (!isMobile()) {
      rail.classList.remove("is-dormant");
      return;
    }
    rail.classList.toggle("is-dormant", window.scrollY < 620);
  }
  window.addEventListener("scroll", syncRailDock, { passive: true });
  if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", syncRailDock);
  syncRailDock();

  /* ---------------- drawer + focus ---------------- */
  var drawer = document.getElementById("hv-drawer");
  var overlay = document.getElementById("hv-overlay");
  var drawerClose = document.getElementById("hv-drawer-close");
  var drawerOpen = false;
  var lastFocus = null;

  function focusables(container) {
    return Array.prototype.slice.call(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled])'
    )).filter(function (el) { return el.offsetParent !== null; });
  }

  function setOverlay(open) {
    if (!overlay) return;
    if (open) {
      overlay.hidden = false;
      window.requestAnimationFrame(function () { overlay.classList.add("is-open"); });
    } else {
      overlay.classList.remove("is-open");
      setTimeout(function () { overlay.hidden = true; }, 320);
    }
  }

  function resetInquiryView() {
    var form = document.getElementById("hv-inquiry-form");
    var success = document.getElementById("hv-success");
    var status = document.getElementById("hv-form-status");
    if (form) form.hidden = false;
    if (success) success.hidden = true;
    if (status) { status.hidden = true; status.className = "hv-form-status"; }
    clearErrors(form);
  }

  function openDrawer(trigger) {
    if (!drawer) return;
    lastFocus = trigger || document.activeElement;
    resetInquiryView();
    drawerOpen = true;
    if (overlay) overlay.hidden = false;
    window.requestAnimationFrame(function () {
      drawer.classList.add("is-open");
      if (overlay) overlay.classList.add("is-open");
    });
    drawer.setAttribute("aria-hidden", "false");
    syncBodyLock();
    setTimeout(function () {
      if (drawerClose) drawerClose.focus();
    }, 260);
  }

  function closeDrawer() {
    if (!drawer || !drawerOpen) return;
    drawerOpen = false;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (overlay) {
      overlay.classList.remove("is-open");
      setTimeout(function () { if (!drawerOpen) overlay.hidden = true; }, 320);
    }
    syncBodyLock();
    if (lastFocus && typeof lastFocus.focus === "function") {
      setTimeout(function () { lastFocus.focus(); }, 80);
    }
  }

  document.querySelectorAll("[data-open-inquiry]").forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      if (menuOpen) setMenu(false);
      openDrawer(trigger);
    });
  });
  document.querySelectorAll("[data-close-drawer]").forEach(function (button) {
    button.addEventListener("click", closeDrawer);
  });
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (drawerOpen) closeDrawer();
      else if (menuOpen) setMenu(false);
    }
    if (event.key === "Tab") {
      var container = drawerOpen ? drawer : (menuOpen ? mobileMenu : null);
      if (!container) return;
      var items = focusables(container);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });

  /* ---------------- inquiry form ---------------- */
  var form = document.getElementById("hv-inquiry-form");
  var statusBox = document.getElementById("hv-form-status");
  var submitButton = document.getElementById("hv-submit");
  var successBox = document.getElementById("hv-success");
  var endpoint = "https://formsubmit.co/ajax/quote@caumert.com";

  function clearErrors(formEl) {
    if (!formEl) return;
    formEl.querySelectorAll(".hv-field.is-invalid").forEach(function (field) {
      field.classList.remove("is-invalid");
    });
    formEl.querySelectorAll(".hv-field-error").forEach(function (el) { el.remove(); });
  }

  function showError(input, message) {
    if (!input) return;
    var field = input.closest(".hv-field");
    if (!field) return;
    field.classList.add("is-invalid");
    var old = field.querySelector(".hv-field-error");
    if (old) old.remove();
    var error = document.createElement("span");
    error.className = "hv-field-error";
    error.textContent = message;
    field.appendChild(error);
    input.setAttribute("aria-invalid", "true");
  }

  function setStatus(message, info) {
    if (!statusBox) return;
    statusBox.hidden = false;
    statusBox.className = "hv-form-status" + (info ? " is-info" : "");
    statusBox.textContent = message;
  }

  function validateForm() {
    if (!form) return false;
    clearErrors(form);
    form.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });

    var name = document.getElementById("hv-name");
    var email = document.getElementById("hv-email");
    var messenger = document.getElementById("hv-messenger");
    var requirements = document.getElementById("hv-requirements");
    var file = document.getElementById("hv-file");
    var firstInvalid = null;

    if (!name || !name.value.trim()) {
      showError(name, "请填写姓名。");
      firstInvalid = firstInvalid || name;
    }
    if (!email || !email.value.trim()) {
      if (!messenger || !messenger.value.trim()) {
        showError(email, "邮箱与 WhatsApp / 微信至少填写一项。");
        firstInvalid = firstInvalid || email;
      }
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, "请填写有效的邮箱地址。");
      firstInvalid = firstInvalid || email;
    }
    if (!requirements || !requirements.value.trim()) {
      showError(requirements, "请填写产品型号或采购需求。");
      firstInvalid = firstInvalid || requirements;
    }
    if (file && file.files && file.files[0] && file.files[0].size > 10 * 1024 * 1024) {
      showError(file, "附件请控制在 10MB 以内。");
      firstInvalid = firstInvalid || file;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function mailtoFallback(payload) {
    var lines = [
      "姓名：" + (payload.name || ""),
      "公司：" + (payload.company || ""),
      "邮箱：" + (payload.email || ""),
      "WhatsApp / 微信：" + (payload.messenger || ""),
      "产品型号 / 需求：" + (payload.requirements || ""),
      "预计数量：" + (payload.quantity || "")
    ];
    return "mailto:quote@caumert.com?subject=" + encodeURIComponent("CAUMERT 中文官网询盘") +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function showSuccess(withAttachment) {
    if (!form || !successBox) return;
    if (statusBox) {
      statusBox.hidden = true;
      statusBox.className = "hv-form-status";
    }
    form.hidden = true;
    successBox.hidden = false;
    var copy = successBox.querySelector("p");
    if (copy) {
      copy.textContent = withAttachment
        ? "文字询盘已提交。表单附件不会自动上传，请将文件发送至 quote@caumert.com，或通过 WhatsApp 补充。"
        : "我们将在24个工作小时内回复。需要补充图纸或清单，可通过 WhatsApp 或邮件发送。";
    }
    form.reset();
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validateForm()) return;

      var honey = form.querySelector("[name='_honey']");
      if (honey && honey.value) {
        showSuccess(false);
        return;
      }

      var data = new FormData(form);
      var payload = {};
      data.forEach(function (value, key) {
        if (key === "attachment") return;
        if (key === "_honey") return;
        if (typeof value === "string") payload[key] = value;
      });

      var file = document.getElementById("hv-file");
      var hasFile = !!(file && file.files && file.files[0]);
      if (hasFile) {
        payload.attachment_name = file.files[0].name;
        payload.attachment_size = Math.ceil(file.files[0].size / 1024) + " KB";
      }

      payload.source_page = window.location.href;
      payload._subject = "CAUMERT 中文官网询盘";
      payload._template = "table";
      payload._captcha = "false";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.classList.add("is-loading");
        submitButton.innerHTML = '正在提交 <span aria-hidden="true">…</span>';
      }
      setStatus("正在提交询盘，请稍候。", true);

      var controller = new AbortController();
      var timeout = setTimeout(function () { controller.abort(); }, 12000);

      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      }).then(function (response) {
        clearTimeout(timeout);
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json().catch(function () { return {}; });
      }).then(function (json) {
        if (json && (json.success === false || json.success === "false")) throw new Error("提交未成功");
        showSuccess(hasFile);
      }).catch(function () {
        clearTimeout(timeout);
        var fallback = mailtoFallback(payload);
        statusBox.hidden = false;
        statusBox.className = "hv-form-status";
        statusBox.innerHTML = '提交未成功，请稍后重试，或 <a href="' + fallback + '">改用邮件发送</a>。已填写内容会保留。';
      }).finally(function () {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.classList.remove("is-loading");
          submitButton.innerHTML = '提交询盘 <span aria-hidden="true">→</span>';
        }
      });
    });
  }

  /* ---------------- application marquees ---------------- */
  var appMarquees = Array.prototype.slice.call(page.querySelectorAll(".hv-app-marquee"));
  if (appMarquees.length) {
    var appRows = [];
    var appHover = 0;
    var appVisible = true;
    var appLast = 0;
    var appManualUntil = 0;

    appMarquees.forEach(function (box) {
      var track = box.querySelector(".hv-app-track");
      var group = track && track.firstElementChild;
      if (!track || !group) return;
      var reverse = track.classList.contains("hv-app-track-reverse");
      var loop = group.getBoundingClientRect().width;
      track.style.animation = "none";
      var row = { track: track, group: group, reverse: reverse, loop: loop, offset: reverse ? -loop : 0 };
      row.track.style.transform = "translate3d(" + row.offset + "px, 0, 0)";
      appRows.push(row);

      box.addEventListener("pointerenter", function () { appHover += 1; });
      box.addEventListener("pointerleave", function () { appHover = Math.max(0, appHover - 1); });
      box.addEventListener("focusin", function () { appHover += 1; });
      box.addEventListener("focusout", function () { appHover = Math.max(0, appHover - 1); });
      box.addEventListener("pointerdown", function () {
        appManualUntil = performance.now() + 2400;
      }, { passive: true });
    });

    var appSection = document.getElementById("applications");
    if (appSection && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        appVisible = entries[0].isIntersecting;
      }, { rootMargin: "180px 0px" }).observe(appSection);
    }

    var appFrame = function (ts) {
      var dt = appLast ? Math.min(ts - appLast, 64) : 0;
      appLast = ts;
      if (appRows.length && !document.hidden && appVisible && appHover === 0 && ts >= appManualUntil && dt > 0) {
        var base = isMobile() ? 30 : 48;
        if (reduceMotion) base *= 0.6;
        appRows.forEach(function (row) {
          var speed = row.reverse ? base * 0.82 : base;
          row.offset += (row.reverse ? 1 : -1) * speed * dt / 1000;
          if (row.offset <= -row.loop) row.offset += row.loop;
          else if (row.offset > 0) row.offset -= row.loop;
          row.track.style.transform = "translate3d(" + row.offset.toFixed(2) + "px, 0, 0)";
        });
      }
      window.requestAnimationFrame(appFrame);
    };
    window.requestAnimationFrame(appFrame);

    var appResizeTimer = 0;
    window.addEventListener("resize", function () {
      window.clearTimeout(appResizeTimer);
      appResizeTimer = window.setTimeout(function () {
        appRows.forEach(function (row) {
          var next = row.group.getBoundingClientRect().width;
          if (!next || next === row.loop) return;
          var ratio = row.loop ? row.offset / row.loop : 0;
          row.loop = next;
          row.offset = ratio * next;
        });
      }, 160);
    }, { passive: true });
  }

  /* ---------------- one-time scroll reveal ---------------- */
  var revealItems = Array.prototype.slice.call(page.querySelectorAll("[data-reveal]"));
  if (revealItems.length && !reduceMotion && "IntersectionObserver" in window) {
    revealItems.forEach(function (el) {
      el.classList.add("hv-reveal");
      var delay = el.getAttribute("data-reveal-delay");
      if (delay) el.style.transitionDelay = delay + "ms";
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });
    revealItems.forEach(function (el) { observer.observe(el); });
  }
})();
