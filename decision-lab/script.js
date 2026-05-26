// progress bar
const bar = document.getElementById("progressBar");
const updateProgress = () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
  bar.style.width = p + "%";
};
document.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
);
document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
