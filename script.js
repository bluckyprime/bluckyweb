// BLUCKY — INTERACTIONS

const profileTrigger = document.getElementById("profileTrigger");
const profileOverlay = document.getElementById("profileOverlay");
const profileClose = document.getElementById("profileClose");
const profileContact = document.getElementById("profileContact");

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

function openProfile() {
  profileOverlay.classList.add("open");
  profileTrigger.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeProfile() {
  profileOverlay.classList.remove("open");
  profileTrigger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

profileTrigger.addEventListener("click", openProfile);
profileClose.addEventListener("click", closeProfile);

profileOverlay.addEventListener("click", (event) => {
  if (event.target === profileOverlay) closeProfile();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProfile();
});

profileContact.addEventListener("click", closeProfile);

// Mobile navigation

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// Active navigation

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(section => sectionObserver.observe(section));

// Scroll reveal

const revealElements = document.querySelectorAll(
  ".section-heading, .about-main, .info-card, .skill-card, " +
  ".project-card, .service-row, .contact-panel"
);

revealElements.forEach(element => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(element => revealObserver.observe(element));
