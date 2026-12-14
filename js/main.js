/* Scroll reveal: elements with .reveal fade up once, and .reveal-wipe images uncover,
   the first time they enter the view. Groups marked data-stagger reveal one after another.
   If IntersectionObserver is missing, everything is simply shown.
   Reduced-motion users never see the movement (handled in CSS). */
(function () {
  var items = document.querySelectorAll(".reveal, .reveal-wipe");
  if (!items.length) return;

  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    group.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.setProperty("--d", (i % 4) * 90 + "ms");
    });
  });

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  items.forEach(function (el) {
    observer.observe(el);
  });
})();
