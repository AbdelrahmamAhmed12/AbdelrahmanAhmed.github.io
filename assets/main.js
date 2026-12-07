(function () {
  const d = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" class="fill"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" class="fill"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    twitter:
      '<svg viewBox="0 0 24 24" class="fill"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>',
  };
  const LABELS = { github: "GitHub", linkedin: "LinkedIn", twitter: "X", email: "Email" };

  const iconLink = (key, href) => {
    const a = el("a", "social");
    a.href = href;
    if (!href.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    a.setAttribute("aria-label", LABELS[key] || key);
    a.title = LABELS[key] || key;
    a.innerHTML = ICONS[key] || "";
    if (!ICONS[key]) a.textContent = key;
    return a;
  };

  const initials = d.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Nav + hero
  document.title = `${d.name} — ${d.role}`;
  $("brand-mark").textContent = initials[0];
  $("brand-name").textContent = d.name;
  $("hero-name").textContent = d.name;
  $("hero-role").textContent = d.role;
  $("hero-tagline").textContent = d.tagline;
  if (d.headline) $("hero-headline").textContent = d.headline;
  else $("hero-headline").remove();
  if (d.available) $("status-text").textContent = d.availableText;
  else $("status").remove();
  if (d.cv) {
    $("cv-link").href = d.cv;
    $("cv-link").hidden = false;
    $("contact-cta").remove();
  }

  const portrait = $("portrait");
  if (d.photo) {
    const img = el("img");
    img.src = d.photo;
    img.alt = d.name;
    portrait.appendChild(img);
  } else {
    portrait.appendChild(el("span", "initials", initials));
  }
  (d.facts || []).forEach((f) => {
    const row = el("div");
    row.appendChild(el("dt", null, f.label));
    row.appendChild(el("dd", null, f.value));
    $("facts").appendChild(row);
  });

  const socials = Object.entries(d.links || {}).filter(([, v]) => v);
  if (d.email) socials.push(["email", `mailto:${d.email}`]);
  ["hero-socials", "contact-socials"].forEach((id) =>
    socials.forEach(([k, v]) => $(id).appendChild(iconLink(k, v)))
  );

  // About
  d.about.forEach((p) => $("about-text").appendChild(el("p", null, p)));
  (d.principles || []).forEach((x) => {
    const box = el("div", "principle");
    box.appendChild(el("h3", null, x.title));
    box.appendChild(el("p", null, x.text));
    $("principles").appendChild(box);
  });

  // Open source
  if (!d.openSource || !d.openSource.length) {
    $("code").remove();
    document.querySelector('.nav-links a[href="#code"]').remove();
  } else {
    d.openSource.forEach((r) => {
      const card = el("article", "repo");
      const head = el("div", "repo-head");
      const titleBox = el("div");
      titleBox.appendChild(el("h3", null, r.title));
      titleBox.appendChild(el("p", "repo-sub", r.subtitle));
      head.appendChild(titleBox);
      if (r.badge) head.appendChild(el("span", "badge", r.badge));
      card.appendChild(head);
      card.appendChild(el("p", "repo-desc", r.description));
      const dl = el("dl", "highlights");
      (r.highlights || []).forEach(([k, v]) => {
        const row = el("div");
        row.appendChild(el("dt", null, k));
        row.appendChild(el("dd", null, v));
        dl.appendChild(row);
      });
      card.appendChild(dl);
      if (r.code) {
        const pre = el("pre");
        pre.appendChild(el("code", null, r.code));
        card.appendChild(pre);
      }
      if (r.url) {
        const a = el("a", "text-link");
        a.href = r.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.innerHTML = `${ICONS.github}<span></span>${ICONS.arrow}`;
        a.querySelector("span").textContent = "View on GitHub";
        card.appendChild(a);
      }
      $("repos").appendChild(card);
    });
  }

  // Skills
  Object.entries(d.skills).forEach(([group, items]) => {
    const box = el("div", "skill-group");
    box.appendChild(el("h3", null, group));
    const tags = el("ul", "tags");
    items.forEach((s) => tags.appendChild(el("li", "tag", s)));
    box.appendChild(tags);
    $("skills-list").appendChild(box);
  });

  // Projects
  d.projects.forEach((p, i) => {
    const card = el("article", "project");
    const top = el("div", "project-top");
    top.appendChild(el("span", "project-cat", p.category || ""));
    top.appendChild(el("span", "project-num", String(i + 1).padStart(2, "0")));
    card.appendChild(top);
    card.appendChild(el("h3", null, p.title));
    card.appendChild(el("p", null, p.description));
    if (p.points && p.points.length) {
      const ul = el("ul", "points");
      p.points.forEach((x) => ul.appendChild(el("li", null, x)));
      card.appendChild(ul);
    }
    const tags = el("ul", "tags small");
    (p.stack || p.tags || []).forEach((t) => tags.appendChild(el("li", "tag", t)));
    card.appendChild(tags);
    const links = el("div", "project-links");
    [
      [p.repo, "Source code"],
      [p.demo, "Live demo"],
    ].forEach(([href, label]) => {
      if (!href) return;
      const a = el("a", "text-link");
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML = `<span></span>${ICONS.arrow}`;
      a.firstChild.textContent = label;
      links.appendChild(a);
    });
    if (links.children.length) card.appendChild(links);
    $("projects-list").appendChild(card);
  });

  // Experience
  if (!d.experience || !d.experience.length) {
    $("experience").remove();
    document.querySelector('.nav-links a[href="#experience"]').remove();
  } else {
    d.experience.forEach((x) => {
      const li = el("li");
      li.appendChild(el("span", "period", x.period));
      const body = el("div");
      body.appendChild(el("h3", null, x.title));
      body.appendChild(el("p", "place", x.place));
      if (x.details) body.appendChild(el("p", "details", x.details));
      li.appendChild(body);
      $("experience-list").appendChild(li);
    });
  }

  // Contact
  const mail = $("contact-email");
  mail.href = `mailto:${d.email}`;
  mail.textContent = d.email;
  $("copy-email").addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(d.email);
      e.target.textContent = "Copied ✓";
      setTimeout(() => (e.target.textContent = "Copy email"), 1800);
    } catch (err) {}
  });

  $("year").textContent = new Date().getFullYear();
  $("footer-name").textContent = d.name;

  // Theme
  $("theme-toggle").addEventListener("click", () => {
    const root = document.documentElement;
    const dark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch (e) {}
  });

  // Mobile menu
  const nav = $("nav-links");
  const menuBtn = $("menu-toggle");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", false);
    }
  });

  // Nav shadow on scroll
  const navEl = $("nav");
  const onScroll = () => navEl.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active nav link
  const links = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting)
          links.forEach((l) => l.classList.toggle("active", l.hash === "#" + en.target.id));
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal, .section").forEach((s) => io.observe(s));
})();
