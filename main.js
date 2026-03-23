// ── Navbar scroll shadow ──
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
});

// ── Mobile menu toggle ──
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ── Active nav link on scroll ──
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveLink() {
  const scrollY = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach((a) => a.classList.remove("active"));
      const active = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (active) active.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

// ── Scroll fade-in animation ──
function initFadeIn() {
  const targets = document.querySelectorAll(
    ".card, .project-card, .about-grid, .contact-form"
  );

  targets.forEach((el) => el.classList.add("fade-in"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

initFadeIn();

// ── Contact form ──
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const btn = e.target.querySelector(".btn-submit");
  const originalText = btn.textContent;

  btn.textContent = "전송 완료!";
  btn.style.background = "#22c55e";

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = "";
    e.target.reset();
  }, 2000);
});
