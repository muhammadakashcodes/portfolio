/* Pointer effects for mouse users only: card spotlight and a small magnetic pull on
   buttons marked data-magnetic. Touch devices and reduced-motion users skip all of it. */
(function () {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.addEventListener(
    "pointermove",
    function (e) {
      var card = e.target.closest && e.target.closest(".card-interactive");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--px", e.clientX - r.left + "px");
      card.style.setProperty("--py", e.clientY - r.top + "px");
    },
    { passive: true },
  );

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll("[data-magnetic]").forEach(function (el) {
    var max = 6;
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      var y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.setProperty("--mx", (x * max).toFixed(1) + "px");
      el.style.setProperty("--my", (y * max).toFixed(1) + "px");
    });
    el.addEventListener("pointerleave", function () {
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    });
  });
})();
