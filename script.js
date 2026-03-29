const page = document.body.dataset.page;
const currentFile = window.location.pathname.split("/").pop() || "index.html";

function setActiveNav() {
  document.querySelectorAll(".site-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile || (currentFile === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  items.forEach((item) => observer.observe(item));
}

function initCounters() {
  const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;

  function animate(counter) {
    const target = Number(counter.dataset.target);
    const isDecimal = counter.classList.contains("decimal");
    const duration = 1400;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = target * (1 - Math.pow(1 - progress, 3));
      counter.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = isDecimal ? target.toFixed(1) : `${target}${target >= 100 ? "+" : ""}`;
      }
    }

    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => observer.observe(counter));
}

function initTabs() {
  const tabs = document.querySelectorAll(".tab-button");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((item) => item.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.panel === target);
      });
      tab.classList.add("active");
    });
  });
}

function initFacultyFilter() {
  const chips = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll(".teacher-card[data-category]");
  if (!chips.length || !cards.length) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      chips.forEach((item) => item.classList.remove("active"));
      chip.classList.add("active");

      cards.forEach((card) => {
        const visible = filter === "all" || card.dataset.category === filter;
        card.style.display = visible ? "" : "none";
      });
    });
  });
}

function saveInterestContext() {
  document.querySelectorAll(".contact-redirect").forEach((link) => {
    link.addEventListener("click", () => {
      const url = new URL(link.href, window.location.href);
      const interest = url.searchParams.get("interest");
      if (interest) {
        localStorage.setItem("scholarsInterest", interest);
      }
      localStorage.setItem("scholarsSourcePage", page || currentFile);
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const storedInterest = localStorage.getItem("scholarsInterest");
  const storedSource = localStorage.getItem("scholarsSourcePage");
  const interestInput = document.getElementById("interest");

  if (interestInput) {
    interestInput.value = params.get("interest") || storedInterest || "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim() || "";
    const grade = formData.get("grade")?.toString().trim() || "";
    const phone = formData.get("phone")?.toString().trim() || "";
    const interest = formData.get("interest")?.toString().trim() || "";
    const message = formData.get("message")?.toString().trim() || "No additional message";

    const whatsappMessage = [
      "Scholars Tuition Center Enquiry",
      `Student / Parent Name: ${name}`,
      `Current Class / Grade: ${grade}`,
      `Phone Number: ${phone}`,
      `Interested In: ${interest}`,
      `Message: ${message}`,
      `Source Page: ${storedSource || "contact"}`
    ].join("\n");

    localStorage.setItem("scholarsInterest", interest);
    const whatsappUrl = `https://wa.me/917306690408?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener");
  });
}

setActiveNav();
initMenu();
initReveal();
initCounters();
initTabs();
initFacultyFilter();
saveInterestContext();
initContactForm();
