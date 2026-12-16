// Mobile menu
const navToggle = document.querySelector(".nav-toggle");
const siteLinks = document.getElementById("site-links");
function setMenu(open) {
  siteLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteLinks.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});
navToggle.addEventListener("click", () => {
  setMenu(!siteLinks.classList.contains("open"));
});
siteLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Light and dark mode
const modeToggle = document.querySelector(".mode-toggle");
modeToggle.setAttribute("aria-pressed", String(document.documentElement.classList.contains("dark")));
modeToggle.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  modeToggle.setAttribute("aria-pressed", String(dark));
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) {}
});

// Back to top button
const toTop = document.querySelector(".to-top");
window.addEventListener(
  "scroll",
  () => toTop.classList.toggle("show", window.scrollY > 400),
  { passive: true }
);

// Mark the current section in the menu
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = siteLinks.querySelector(`a[href="#${entry.target.id}"]`);
      if (link) link.classList.toggle("active", entry.isIntersecting);
    });
  },
  { rootMargin: "-45% 0px -54% 0px" }
);
document.querySelectorAll("section[id]").forEach((s) => sectionObserver.observe(s));

// Soft reveal on scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.05 }
);
document.querySelectorAll(".rv").forEach((el) => revealObserver.observe(el));

// Apps section: filter chips
document.querySelectorAll("#app-chips .app-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.getAttribute("data-filter");
    document
      .querySelectorAll("#app-chips .app-chip")
      .forEach((c) => {
        c.classList.toggle("active", c === chip);
        c.setAttribute("aria-pressed", String(c === chip));
      });
    document.querySelectorAll("#app-grid .app-item").forEach((item) => {
      item.classList.toggle(
        "is-hidden",
        filter !== "all" && item.getAttribute("data-cat") !== filter
      );
    });
  });
});

// Project popups
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll("[data-open-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.getAttribute("data-open-modal")).showModal();
  });
});
document.querySelectorAll("dialog.project").forEach((dialog) => {
  // A click on the dark area around the popup closes it
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialog.querySelectorAll("video").forEach((video) => video.pause());
  });
  const track = dialog.querySelector(".gallery-track");
  dialog.querySelectorAll(".gallery-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.classList.contains("next") ? 1 : -1;
      track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: reducedMotion.matches ? "auto" : "smooth" });
    });
  });
});
