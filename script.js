/* ==========================================================================
   EDIT HERE ONLY — ALL EDITABLE SITE CONTENT LIVES IN SITE_DATA BELOW.
   Change the text, tags, projects, links and placeholders here. You do not
   need to touch index.html or style.css to update the site.

   Anything marked "TODO" is a placeholder waiting for your real detail.
   ========================================================================== */

const SITE_DATA = {
  meta: {
    name: "Abdulfatai Abdulbasit",
    shortName: "Phibrain",
    aliases: "Phibrain / Multimind",
    location: "Ilorin, Nigeria"
  },

  hero: {
    eyebrow: "Ilorin, Nigeria",
    titleLine: "Backend developer in training · API security · Educational technology",
    intro: [
      "I'm Abdulfatai Abdulbasit, a 400-level student of Computer Science and Education at the University of Ilorin. I build small backend systems with Python and FastAPI.",
      "Right now I'm learning how APIs break and how to protect them. This site keeps my work, notes and projects in one place."
    ],
    buttons: [
      { label: "View projects", url: "#projects" },
      { label: "Contact me", url: "#contact" },
      { label: "Download CV", todo: "CV file / link" }
    ]
  },

  about: {
    paragraphs: [
      "I'm Abdulfatai Abdulbasit. I go by Phibrain and Multimind. I'm in 400 level in the Department of Educational Technology at the University of Ilorin, studying Computer Science and Education, and I'm also working through a Computer Science degree at the University of the People.",
      "I teach Computer Studies, run a few small ventures including a poultry business, and use Linux every day. My direction is clear: backend work, APIs that hold up, and the security around them. I write code, test it, and keep learning."
    ]
  },

  skills: [
    { group: "Backend", tags: ["Python", "FastAPI", "Pydantic", "REST APIs", "CRUD", "HTTPException error handling", "Postgres (Neon)"] },
    { group: "Frontend", tags: ["HTML", "CSS", "JavaScript", "React"] },
    { group: "Tools", tags: ["Git/GitHub", "Zed", "OpenCode", "Vercel", "Linux (CachyOS, Hyprland)", "fish/zsh"] },
    { group: "Media / automation", tags: ["Manim", "edge-tts", "ffmpeg", "ReportLab"] },
    { group: "Currently learning", highlight: true, tags: ["FastAPI deeper (SQL, Docker, pytest, Redis, auth)", "API security"] }
  ],

  projects: [
    {
      title: "Tenant Management App",
      description: "React, FastAPI and Neon Postgres on Vercel. Tracks tenant records and rent due dates for a landlord's property.",
      tags: ["React", "FastAPI", "Neon Postgres", "Vercel"],
      featured: true,
      links: [{ label: "GitHub", todo: true }, { label: "Live demo", todo: true }]
    },
    {
      title: "Husnah Coll",
      description: "E-commerce storefront for perfumes and accessories. Product browsing, cart flow and a clean checkout layout.",
      tags: ["HTML", "CSS", "JavaScript"],
      featured: true,
      links: [{ label: "GitHub", todo: true }, { label: "Live demo", todo: true }]
    },
    {
      title: "Jibola Stitches",
      description: "Clothing store website with 22 products rendered from a products.json file, with a simple grid and product detail view.",
      tags: ["JavaScript", "JSON", "CSS"],
      featured: true,
      links: [{ label: "GitHub", todo: true }, { label: "Live demo", todo: true }]
    },
    {
      title: "FastAPI mini-projects",
      description: "To-do API, Student Records API, Poultry and Store Inventory API, and a Movie Library CRUD API. Each one practises models, validation and error handling.",
      tags: ["Python", "FastAPI", "Pydantic", "REST APIs"],
      links: [{ label: "GitHub", todo: true }, { label: "Live demo", todo: true }]
    },
    {
      title: "EDT 314 Automated Video Pipeline",
      description: "Python pipeline that turns written scripts into instructional videos using Manim, edge-tts and ffmpeg, with audio and visuals assembled automatically.",
      tags: ["Python", "Manim", "edge-tts", "ffmpeg"],
      links: [{ label: "GitHub", todo: true }, { label: "Sample video", todo: true }]
    },
    {
      title: "Fan Control Panel for Linux",
      description: "Low, Normal and High fan modes with a live temperature graph on an Acer TravelMate running CachyOS.",
      tags: ["Python", "Linux", "CachyOS"],
      links: [{ label: "GitHub", todo: true }, { label: "Live demo", todo: true }]
    },
    {
      title: "Custom Linux desktop",
      description: "Hyprland and Caelestia rice, a custom violet SDDM login theme, and a Quickshell wallpaper picker.",
      tags: ["Hyprland", "Caelestia", "SDDM", "Quickshell"],
      links: [{ label: "GitHub", todo: true }, { label: "Screenshots", todo: true }]
    },
    {
      title: "Virus Detected simulation",
      description: "Desktop app that pops up when a USB is plugged in. Built as a teaching aid for Computer Studies.",
      tags: ["Python", "Desktop app", "Teaching aid"],
      links: [{ label: "GitHub", todo: true }, { label: "Live demo", todo: true }]
    },
    {
      title: "SIWES Portfolio and NexaTech Solutions",
      description: "A SIWES portfolio site and a dummy WordPress company site used to practise layout, content structure and publishing.",
      tags: ["WordPress", "HTML", "CSS"],
      links: [{ label: "GitHub", todo: true }, { label: "Live demo", todo: true }]
    },
    {
      title: "Study-material generator",
      description: "OCR'd scanned past questions into formatted Word and PDF study guides and question banks for exam revision.",
      tags: ["Python", "OCR", "ReportLab", "PDF"],
      links: [{ label: "GitHub", todo: true }, { label: "Sample output", todo: true }]
    }
  ],

  fyp: {
    status: "Research in progress",
    body: "A literature review of 20 papers covering BOLA/IDOR, mass assignment, OAuth 2.0, OpenID Connect, JWT and access control. I'm mapping where these failures happen in real APIs and what defenses the papers actually recommend.",
    tags: ["BOLA / IDOR", "Mass assignment", "OAuth 2.0", "OpenID Connect", "JWT", "Access control"]
  },

  experience: [
    {
      role: "Teaching Practice, Computer Studies (Digital Technology)",
      org: "JSS 3, GDSS Akerebiata",
      detail: "Planned lessons and taught classes of about 80 students. Built my own instructional materials for the topics I covered."
    },
    {
      role: "Document production and academic writing support",
      org: "Freelance",
      detail: "Formatting, transcription, and Word/PDF production for students at UNILORIN."
    },
    {
      role: "Phibrain Agro (poultry)",
      org: "Started in 100 level",
      detail: "Broiler rearing and sales. I ran the records and the business side as well as the farm work."
    },
    {
      role: "SIWES industrial training",
      org: "Industrial training placement",
      detail: "Applied course work in a working environment and documented the placement in a portfolio."
    }
  ],

  education: [
    {
      degree: "B.Sc.(Ed) Computer Science and Education",
      school: "University of Ilorin",
      status: "400 level",
      detail: "Department of Educational Technology. Coursework: educational technology, research methods, curriculum development, linguistics."
    },
    {
      degree: "B.Sc. Computer Science",
      school: "University of the People",
      status: "In progress · Expected 2030",
      detail: "Computer Science coursework taken online alongside my degree at UNILORIN."
    }
  ],

  writing: {
    body: "Outside of code I write short mystery stories. I like tight plots and ordinary people making bad decisions. The first set is still being edited.",
    link: { label: "Read the stories", todo: true }
  },

  contact: {
    intro: "If you want to talk about backend work, API security, teaching, or a small project, send a message. The form opens your email app with the message filled in.",
    mailtoRecipient: "TODO_YOUR_EMAIL@example.com",
    links: [
      { label: "Email", todo: true },
      { label: "GitHub", todo: true },
      { label: "LinkedIn", todo: true },
      { label: "WhatsApp", todo: true },
      { label: "X", todo: true }
    ]
  },

  footerNote: "Built with plain HTML, CSS and JavaScript. No frameworks, no tracking."
};

/* ==========================================================================
   Nothing below this line needs editing for normal content updates.
   ========================================================================== */

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

const todoButton = (label, context, extraClass = "") =>
  `<button type="button" class="link-chip link-chip--todo ${extraClass}" data-todo="${escapeHTML(context)}">` +
  `${escapeHTML(label)} <span class="todo-badge">TODO</span></button>`;

function renderHero() {
  const data = SITE_DATA.hero;
  document.getElementById("brand-text").textContent = SITE_DATA.meta.shortName;

  document.getElementById("hero-content").innerHTML = `
    <p class="eyebrow reveal">${escapeHTML(data.eyebrow)}</p>
    <h1 id="hero-heading" class="hero__title reveal">${escapeHTML(SITE_DATA.meta.name)}</h1>
    <p class="hero__alias reveal">also known as ${escapeHTML(SITE_DATA.meta.aliases)}</p>
    <p class="hero__line reveal">${escapeHTML(data.titleLine)}</p>
    <div class="hero__intro reveal">
      ${data.intro.map((line) => `<p>${escapeHTML(line)}</p>`).join("")}
    </div>
    <div class="hero__actions reveal">
      ${data.buttons.map((button) => button.todo
        ? todoButton(button.label, button.todo, "btn btn--ghost btn--todo")
        : `<a class="btn btn--primary" href="${escapeHTML(button.url)}">${escapeHTML(button.label)}</a>`
      ).join("")}
    </div>
  `;
}

function renderAbout() {
  document.getElementById("about-content").innerHTML = SITE_DATA.about.paragraphs
    .map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("");
}

function renderSkills() {
  document.getElementById("skills-groups").innerHTML = SITE_DATA.skills.map((group) => `
    <article class="skill-card glass reveal${group.highlight ? " skill-card--learning" : ""}">
      <h3>${escapeHTML(group.group)}</h3>
      <ul class="tag-list">
        ${group.tags.map((tag) => `<li class="tag">${escapeHTML(tag)}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderProjects() {
  document.getElementById("projects-grid").innerHTML = SITE_DATA.projects.map((project, index) => {
    const cover = project.featured
      ? `<img class="project-card__cover" src="assets/cover.svg" alt="" loading="lazy" decoding="async" width="800" height="220">`
      : "";
    const links = project.links.map((link) => link.todo
      ? todoButton(link.label, `${link.label} link for ${project.title}`)
      : `<a class="link-chip" href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)}</a>`
    ).join("");

    return `
      <article class="project-card glass reveal${project.featured ? " project-card--featured" : ""}">
        ${cover}
        <div class="project-card__body">
          <div class="project-card__top">
            <h3>${escapeHTML(project.title)}</h3>
            ${project.featured ? '<span class="featured-badge">Featured</span>' : ""}
          </div>
          <p class="project-card__desc">${escapeHTML(project.description)}</p>
          <ul class="tag-list tag-list--small">
            ${project.tags.map((tag) => `<li class="tag">${escapeHTML(tag)}</li>`).join("")}
          </ul>
          <div class="project-card__links">${links}</div>
          <span class="sr-only">Project ${index + 1} of ${SITE_DATA.projects.length}</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderFyp() {
  const data = SITE_DATA.fyp;
  document.getElementById("fyp-content").innerHTML = `
    <span class="status-pill">${escapeHTML(data.status)}</span>
    <p class="fyp-card__body">${escapeHTML(data.body)}</p>
    <ul class="tag-list">
      ${data.tags.map((tag) => `<li class="tag">${escapeHTML(tag)}</li>`).join("")}
    </ul>
  `;
}

function renderExperience() {
  document.getElementById("timeline").innerHTML = SITE_DATA.experience.map((item) => `
    <li class="timeline__item reveal">
      <span class="timeline__marker" aria-hidden="true"></span>
      <article class="timeline__card glass">
        <h3>${escapeHTML(item.role)}</h3>
        <p class="timeline__org">${escapeHTML(item.org)}</p>
        <p>${escapeHTML(item.detail)}</p>
      </article>
    </li>
  `).join("");
}

function renderEducation() {
  document.getElementById("education-list").innerHTML = SITE_DATA.education.map((item) => `
    <article class="education-card glass reveal">
      <p class="education-card__status">${escapeHTML(item.status)}</p>
      <h3>${escapeHTML(item.degree)}</h3>
      <p class="education-card__school">${escapeHTML(item.school)}</p>
      <p>${escapeHTML(item.detail)}</p>
    </article>
  `).join("");
}

function renderWriting() {
  const data = SITE_DATA.writing;
  document.getElementById("writing-content").innerHTML = `
    <p>${escapeHTML(data.body)}</p>
    ${data.link.todo
      ? todoButton(data.link.label, "Link to the mystery stories", "btn btn--ghost btn--todo")
      : `<a class="btn btn--ghost" href="${escapeHTML(data.link.url)}">${escapeHTML(data.link.label)}</a>`}
  `;
}

function renderContact() {
  const data = SITE_DATA.contact;
  document.getElementById("contact-intro").innerHTML = `<p>${escapeHTML(data.intro)}</p>`;
  document.getElementById("contact-links").innerHTML = data.links.map((link) => `
    <li>${link.todo
      ? todoButton(link.label, `${link.label} contact detail`)
      : `<a class="link-chip" href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)}</a>`
    }</li>
  `).join("");

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = String(fields.get("name") || "").trim();
    const email = String(fields.get("email") || "").trim();
    const message = String(fields.get("message") || "").trim();
    const recipient = data.mailtoRecipient;

    if (recipient.startsWith("TODO")) {
      status.textContent = "TODO: set SITE_DATA.contact.mailtoRecipient in script.js before this form can open an email.";
      return;
    }

    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\nFrom: ${name}\nReply to: ${email}`;
    status.textContent = "Opening your email app…";
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

function setupTodoNotice() {
  const notice = document.getElementById("todo-notice");
  let timer;

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-todo]");
    if (!trigger) return;
    notice.textContent = `TODO: add your real ${trigger.dataset.todo}. Edit SITE_DATA at the top of script.js.`;
    notice.hidden = false;
    notice.classList.add("is-visible");
    clearTimeout(timer);
    timer = setTimeout(() => {
      notice.classList.remove("is-visible");
      setTimeout(() => { notice.hidden = true; }, 250);
    }, 3600);
  });
}

function setupNavigation() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  const links = Array.from(menu.querySelectorAll("a"));

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) closeMenu();
  });

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let ticking = false;
  const updateActive = () => {
    const line = 140;
    let activeId = "";

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) activeId = section.id;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      activeId = sections[sections.length - 1].id;
    }

    links.forEach((link) => {
      if (link.getAttribute("href") === `#${activeId}`) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    document.querySelector(".site-header").classList.toggle("is-scrolled", window.scrollY > 12);
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActive);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("hashchange", updateActive);
  updateActive();
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  items.forEach((item) => observer.observe(item));
}

function init() {
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderFyp();
  renderExperience();
  renderEducation();
  renderWriting();
  renderContact();

  document.getElementById("footer-note").textContent = `© ${new Date().getFullYear()} ${SITE_DATA.meta.name}. ${SITE_DATA.footerNote}`;

  setupTodoNotice();
  setupNavigation();
  setupReveal();
}

init();
