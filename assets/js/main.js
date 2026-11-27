(function () {
  "use strict";
  var BP = 960;
  var drawer = document.getElementById("drawer");
  var burger = document.getElementById("burger");
  function setDrawer(open) {
    if (!drawer || !burger) return;
    drawer.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  if (burger) {
    burger.addEventListener("click", function () { setDrawer(!drawer.classList.contains("open")); });
  }
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer || (e.target.closest && e.target.closest("[data-close]"))) setDrawer(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setDrawer(false); closeMenus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > BP) setDrawer(false); });
  var items = document.querySelectorAll(".navitem.has-menu");
  function closeMenus() {
    for (var i = 0; i < items.length; i++) {
      items[i].classList.remove("open");
      var b = items[i].querySelector(".navlink");
      if (b) b.setAttribute("aria-expanded", "false");
    }
  }
  for (var i = 0; i < items.length; i++) {
    (function (it) {
      var btn = it.querySelector(".navlink");
      if (!btn) return;
      btn.addEventListener("click", function (e) {
        var wasOpen = it.classList.contains("open");
        closeMenus();
        if (!wasOpen) { it.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
        e.stopPropagation();
      });
    })(items[i]);
  }
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest(".navitem")) closeMenus();
  });
  var bar = document.getElementById("stickycall");
  var foot = document.getElementById("sitefooter");
  if (bar && foot && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      bar.classList.toggle("hide", en[0].isIntersecting);
    }, { threshold: 0, rootMargin: "0px 0px 0px 0px" });
    io.observe(foot);
  }
})();
