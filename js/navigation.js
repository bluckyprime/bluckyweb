
document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navigation");

  if (toggle && nav) {

    toggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
      });
    });

  }

  // Interactive BLUCKY profile

  const trigger = document.getElementById("profileTrigger");
  const overlay = document.getElementById("profileOverlay");
  const close = document.getElementById("profileClose");

  if (!trigger || !overlay || !close) return;

  function openProfile() {

    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
    trigger.setAttribute("aria-expanded", "true");

    document.body.style.overflow = "hidden";

  }

  function closeProfile() {

    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
    trigger.setAttribute("aria-expanded", "false");

    document.body.style.overflow = "";

  }

  trigger.addEventListener("click", openProfile);
  close.addEventListener("click", closeProfile);

  overlay.addEventListener("click", event => {

    if (event.target === overlay) {
      closeProfile();
    }

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeProfile();
    }

  });

});
