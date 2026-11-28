// Typing effect + reveal-on-scroll. Pure decoration.
(function () {
  const roles = ["Data Analyst", "Data Engineer", "BI Specialist", "Data Governance", "Data Trainer"];
  const el = document.getElementById("typed");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (el && !reduce) {
    let r = 0, i = roles[0].length, deleting = true;
    const tick = () => {
      const word = roles[r];
      if (deleting) { i--; if (i <= 0) { deleting = false; r = (r + 1) % roles.length; } }
      else { i++; if (i >= roles[r].length) { deleting = true; setTimeout(tick, 1800); el.textContent = roles[r]; return; } }
      el.textContent = (deleting ? word : roles[r]).slice(0, Math.max(i, 0));
      setTimeout(tick, deleting ? 45 : 85);
    };
    setTimeout(tick, 2000);
  }
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduce) { items.forEach(n => n.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  items.forEach(n => io.observe(n));
})();
