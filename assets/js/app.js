/* 静态页面共享导航、首页交互与内容渲染。数据由 content.js 提供。 */
(function () {
  "use strict";

  const S = window.SITE;
  if (!S) return;

  const doc = document;
  const $ = (sel, root = doc) => root.querySelector(sel);
  const $$ = (sel, root = doc) => Array.from(root.querySelectorAll(sel));
  const esc = (str) =>
    String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;

  const page = doc.body.dataset.page || "home";

  const githubIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
  const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const arrow = icon("M5 19 19 5M6 5h13v13");
  const mail = icon("M3 5h18v14H3zM3 6l9 7 9-7");
  const cap = icon("M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v6");
  const cross = icon("M6 6l12 12M18 6 6 18");
  const github = () => `<a class="github" target="_blank" rel="noopener noreferrer" href="${esc(S.meta.github)}">${githubIcon} GitHub ${arrow}</a>`;
  const art = id => `<span class="sticker sticker--${esc(id)}" aria-hidden="true"></span>`;

  function initMasthead() {
    const host = $("#masthead");
    const section = ({ projects: "work", project: "work", article: "writing" })[page] || page;
    host.innerHTML = `
      <a class="brand" href="index.html" aria-label="帅大谦首页">
        <img src="assets/img/sun.svg" width="46" height="46" alt="" />
        <span>Shuaidaqian</span>
      </a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="打开导航">
        ${icon("M3 6h18M3 12h18M3 18h18")}${cross}
      </button>
      <nav id="main-nav" aria-label="主导航">
        ${S.nav.map(n => `<a href="${esc(n.href)}"${section === n.id ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`).join("")}
      </nav>
      <button class="btn contact-btn" data-contact aria-haspopup="dialog">${mail}${esc(S.contact.title)}</button>`;

    const menu = $(".menu-toggle", host);
    const toggle = show => {
      menu.setAttribute("aria-expanded", String(show));
      menu.setAttribute("aria-label", show ? "关闭导航" : "打开导航");
    };
    menu.addEventListener("click", () => toggle(menu.getAttribute("aria-expanded") !== "true"));
    doc.addEventListener("click", e => {
      if (!menu.contains(e.target)) toggle(false);
    });
    host.addEventListener("focusout", e => {
      if (!host.contains(e.relatedTarget)) toggle(false);
    });
    doc.addEventListener("keydown", e => {
      if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        toggle(false);
        menu.focus();
      }
    });
    const head = $(".page-head");
    if (head) head.insertAdjacentHTML("beforeend", art(section));
  }

  function initFooter() {
    const host = $("[data-footer]");
    host.innerHTML = `<span>© ${esc(S.meta.year)} ${esc(S.meta.name)}（${esc(S.meta.realName)}） · ${esc(S.meta.location)}</span>
      <div class="footer-links">
        <button data-contact aria-haspopup="dialog">联系我</button>${github()}
        <a class="to-top" href="#top" aria-label="回到顶部">${icon("M12 21V4M4 12l8-8 8 8")}</a>
      </div>`;
  }

  function initHome() {
    if (page !== "home") return;
    doc.title = S.meta.title;
    $('meta[name="description"]').content = S.meta.description;
    $("#greeting").textContent = S.hero.greeting;
    $("[data-name]").textContent = S.meta.name;
    $("#tagline").textContent = S.meta.tagline;
    $("#signature").textContent = S.hero.signature;
    $("#byline").innerHTML = `<a href="research.html">${cap}${esc(S.hero.bio)}</a>${github()}`;
    $("#cards").innerHTML = S.cards.map(c => {
      const nav = S.nav.find(n => n.id === c.id);
      return `<a href="${esc(nav.href)}" class="card card--${esc(c.id)}">
        ${art(c.id)}
        <span class="card-label">${esc(c.title)}<span class="hand" lang="en" aria-hidden="true">${esc(c.en)}</span></span>
        ${arrow}
      </a>`;
    }).join("");

    const button = $("#mascotBtn");
    const bubble = $("#mascotBubble");
    let timer, next = 0;
    button.addEventListener("click", () => {
      const lines = S.mascot.phrases;
      bubble.textContent = lines[next++ % lines.length];
      bubble.parentElement.classList.add("speaking");
      clearTimeout(timer);
      timer = setTimeout(() => {
        bubble.textContent = "Hi!";
        bubble.parentElement.classList.remove("speaking");
      }, 2800);
      if (!reduceMotion) {
        button.animate([{rotate:"0deg"}, {rotate:"-8deg", scale:1.06}, {rotate:"5deg"}, {rotate:"0deg"}], {duration:400});
      }
      track("mascot-click");
    });
    if (!reduceMotion && !isTouch) {
      const collage = $("#mascot");
      collage.addEventListener("pointermove", event => {
        const box = collage.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        button.style.transform = `rotate(${x * 12}deg) translateX(${x * 10}px)`;
      });
      collage.addEventListener("pointerleave", () => button.style.removeProperty("transform"));
    }
  }

  function schoolLogos(school) {
    return `<span class="logos">${[school.logo, school.collegeLogo].filter(Boolean)
      .map(src => `<img src="${esc(src)}" alt="" loading="lazy"/>`).join("")}</span>`;
  }

  function initTimeline() {
    const timeline = $("[data-timeline]");
    if (!timeline) return;
    const schools = S.education.map((s,i) => `<button class="stop" data-edu="${i}" aria-haspopup="dialog">
      <span class="period">${esc(s.period)}</span>${schoolLogos(s)}
      <strong>${esc(s.school)}</strong><span>${esc(s.degree)}</span>${arrow}
    </button>`);
    const jobIcon = id => id === "kwai"
      ? '<svg viewBox="0 0 48 48"><path d="M5 14 22 5l20 7 1 22-17 10-20-8Z" fill="#ffba84"/><path d="m5 14 21 8 16-10M26 22v22"/><path fill="#fff5ca" d="m12 10 20 8v9l5-3v-9L17 8Z"/><path d="m11 29 8 3"/></svg>'
      : '<svg viewBox="0 0 48 48"><path d="M6 12h35v23C41 46 6 46 6 35Z" fill="#a7caff"/><ellipse cx="23.5" cy="12" rx="17.5" ry="7" fill="#dbedff"/><path d="M6 24c0 10 35 10 35 0"/><path stroke-width="4" d="M33 25h.5m-.5 11h.5"/></svg>';
    const jobs = S.experience.slice().reverse().map(job => `<a href="work.html#${esc(job.project)}" class="stop">
      <span class="period">${esc(job.period)}</span><span class="job-icon" aria-hidden="true">${jobIcon(job.project)}</span>
      <strong>${esc(job.org)}</strong><span>${esc(job.role)}</span>${arrow}
    </a>`);
    timeline.innerHTML = (page === "home" ? schools.concat(jobs) : schools).join("");
  }

  function initPanels() {
    const panel = doc.createElement("dialog");
    panel.setAttribute("aria-labelledby", "panel-title");
    panel.innerHTML = `<button class="close" aria-label="关闭" autofocus>${cross}</button><div id="panel-body"></div>`;
    doc.body.append(panel);
    const body = $("#panel-body");
    const open = html => {
      body.innerHTML = html;
      panel.showModal();
    };
    $(".close", panel).addEventListener("click", () => panel.close());
    panel.addEventListener("click", e => {
      if (e.target === panel) panel.close();
    });
    $$("[data-edu]").forEach(btn => btn.addEventListener("click", () => {
      const s = S.education[Number(btn.dataset.edu)];
      open(`${schoolLogos(s)}<h2 id="panel-title">${esc(s.school)}</h2>
        <p>${esc(s.degree)} · ${esc(s.period)}</p>
        <ul>${s.note.map(item => `<li>${esc(item)}</li>`).join("")}</ul>`);
      track("education-open", {school:s.school});
    }));
    const c = S.contact;
    const contactRow = (label, href, value) => `<div class="contact-row">
      <a href="${href}:${esc(value)}"><small>${label}</small>${esc(value)}</a>
      <button data-copy="${esc(value)}" aria-label="复制${label}">复制</button>
    </div>`;
    const socials = S.socials.filter(s => !s.placeholder).map(s => {
      if (s.kind === "qr") return `<details><summary>${esc(s.label)}</summary><img src="${esc(s.qr)}" alt="${esc(s.label)}二维码" width="160"/></details>`;
      if (s.id === "github") return github();
      return `<a href="${esc(s.href)}" target="_blank" rel="noreferrer">${esc(s.label)} ↗</a>`;
    }).join("");
    $$("[data-contact]").forEach(btn => btn.addEventListener("click", () => {
      open(`<p class="hand">Say hello!</p><h2 id="panel-title">${esc(c.title)}</h2>
        <p>${esc(c.note)}</p>${contactRow("邮箱","mailto",S.meta.email)}${contactRow("手机","tel",S.meta.phone)}
        <div class="socials">${socials}</div><span class="copy-status" role="status"></span>`);
      track("contact-open");
    }));
    body.addEventListener("click", async e => {
      const button = e.target.closest("[data-copy]");
      if (!button) return;
      const status = $(".copy-status", body);
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        status.textContent = "已复制" + button.previousElementSibling.querySelector("small").textContent;
      } catch {
        status.textContent = "请选中上面的文字手动复制";
      }
    });
  }

  /* --------------------------------------------------------------- projects */
  function countBy(cat) {
    return cat === "all" ? S.projects.length : S.projects.filter((p) => p.cat === cat).length;
  }

  function initProjects() {
    const list = $("#archive");
    if (!list) return;
    const filters = $("#filters");
    let active = "all";

    list.innerHTML = S.projects.map(projectRowHTML).join("");
    const render = () => {
      $$(".row", list).forEach((row) => {
        row.hidden = active !== "all" && row.dataset.cat !== active;
      });
    };

    if (filters) {
      filters.innerHTML = S.filters
        .map(
          (f) =>
            `<button class="filter" type="button" data-filter="${esc(f.id)}" aria-pressed="${f.id === active}">${esc(f.label)} <span>${String(countBy(f.id)).padStart(2, "0")}</span></button>`
        )
        .join("");
      const apply = (id) => {
        active = S.filters.some((f) => f.id === id) ? id : "all";
        $$(".filter", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === active)));
        render();
      };
      filters.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter");
        if (!btn) return;
        apply(btn.dataset.filter);
        history.replaceState(null, "", location.pathname + location.search + (active === "all" ? "" : "#" + active));
      });
      apply(location.hash.slice(1));
      window.addEventListener("hashchange", () => {
        if (location.hash !== "#top") apply(location.hash.slice(1));
      });
    }

    /* floating preview */
    const preview = $("#preview");
    if (preview && !isTouch) {
      const img = new Image();
      img.alt = "";
      list.addEventListener("mouseover", (e) => {
        const row = e.target.closest(".row");
        if (!row) return;
        if (!img.parentNode) preview.append(img);
        if (img.getAttribute("src") !== row.dataset.cover) img.src = row.dataset.cover;
        preview.classList.add("is-on");
      });
      list.addEventListener("mouseout", (e) => {
        if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".row")) return;
        preview.classList.remove("is-on");
      });
      list.addEventListener("mousemove", (e) => {
        preview.style.left = Math.min(e.clientX + 24, window.innerWidth - 256) + "px";
        preview.style.top = Math.min(e.clientY + 15, window.innerHeight - 180) + "px";
      });
    }
  }

  /* ------------------------------------------------------------ project page */
  function missingEntry(host, type, url) {
    doc.title = type + "未找到 · " + S.meta.name;
    host.innerHTML = `<header class="article__head"><h1>${type}未找到</h1>
      <a class="link-more" href="${url}">返回${type}列表 →</a></header>`;
  }

  function initArticle() {
    if (page !== "project") return;
    const host = $("#article");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id");
    const idx = id ? S.projects.findIndex((p) => p.id === id) : 0;
    const p = S.projects[idx];
    if (!p) return missingEntry(host, "项目", "projects.html");
    $('meta[name="description"]').content = p.summary;
    const next = S.projects[(idx + 1) % S.projects.length];
    doc.title = p.title + " · " + S.meta.name;

    host.innerHTML = `
      <a class="article__back" href="projects.html">← 返回作品档案</a>
      <header class="article__head">
        <div>
          <p class="eyebrow">${esc(p.catLabel)} — ${esc(p.no)}</p>
          <h1 class="article__title">${esc(p.title)}</h1>
          <p class="article__sub">${esc(p.subtitle)}</p>
        </div>
        <p class="page-head__lead">${esc(p.summary)}</p>
      </header>
      <figure class="article__cover"><img src="${esc(p.cover)}" alt="${esc(p.title)} 封面" /></figure>
      <div class="article__body">
        <aside class="article__side">
          <dl class="meta-block"><dt>年份</dt><dd>${esc(p.year)}</dd></dl>
          <dl class="meta-block"><dt>角色</dt><dd>${esc(p.role)}</dd></dl>
          <dl class="meta-block"><dt>技术</dt><dd>${esc(p.stack)}</dd></dl>
          <dl class="meta-block"><dt>标签</dt><dd>${esc(p.tags.join(" / "))}</dd></dl>
          ${
            p.links.length
              ? `<div class="article__links">${p.links
                  .map(
                    (l) =>
                      `<a class="btn btn--ghost" href="${esc(l.href)}" target="_blank" rel="noreferrer">${esc(l.label)} <span class="arrow" aria-hidden="true">↗</span></a>`
                  )
                  .join("")}</div>`
              : ""
          }
        </aside>
        <div class="article__main">
          <div class="article__numbers">
            ${p.numbers
              .map(
                (n) => `<div class="num"><span class="num__value">${esc(n.value)}</span><span class="num__label">${esc(n.label)}</span></div>`
              )
              .join("")}
          </div>
          ${p.sections
            .map(
              (sec, i) => `<section class="article__section">
                <span class="article__section-no">${String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2>${esc(sec.title)}</h2>
                  ${sec.body.map((t) => `<p>${esc(t)}</p>`).join("")}
                  ${sec.list ? `<ul>${sec.list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
                </div>
              </section>`
            )
            .join("")}
        </div>
      </div>
      <a class="next" href="project.html?id=${esc(next.id)}">
        <span>
          <span class="next__label mono">NEXT PROJECT — ${esc(next.no)}</span>
          <span class="next__title">${esc(next.title)}</span>
        </span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`;
  }

  /* ---------------------------------------------------------------- about */
  function initAbout() {
    const hero = $("#about-hero");
    if (hero) {
      hero.innerHTML = `
        <div>
          <p class="eyebrow">ABOUT · ${esc(S.meta.name)}</p>
          <h1 class="about-hero__title">${esc(S.meta.realName || S.meta.name)}<span class="hand">${esc(S.hero.signature)}</span></h1>
          <p class="about-hero__lead">${esc(S.about.lead)}</p>
        </div>
        <figure class="about-hero__figure">
          <img src="assets/img/avatar.png" alt="${esc(S.meta.realName || S.meta.name)} 的照片" />
          <figcaption>${esc(S.meta.name)}</figcaption>
        </figure>`;
    }
    const copy = $("#about-copy");
    if (copy) copy.innerHTML = S.about.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("");
    const now = $("#about-now");
    if (now) {
      now.className = "about-now";
      now.innerHTML = S.about.now.map((n) => `<dl class="now-row"><dt>${esc(n.k)}</dt><dd>${esc(n.v)}</dd></dl>`).join("");
    }
    const skills = $("#skills");
    if (skills) {
      skills.innerHTML = `<div class="skills__grid">${S.about.skills
        .map(
          (g) => `<div class="skill"><h3>${esc(g.group)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`
        )
        .join("")}</div>`;
    }
    const honors = $("#honors");
    if (honors) {
      honors.innerHTML = (S.about.honors || [])
        .map((h, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span>${esc(h)}</li>`)
        .join("");
    }
    const aboutArticles = $("#about-articles");
    if (aboutArticles) {
      aboutArticles.innerHTML = (S.articles || [])
        .slice(0, 3)
        .map((a) => {
          const isPublished = a.body && a.body.length;
          const inner = `<span class="article-teaser__date">${esc(a.date)}</span>
            <span class="article-teaser__title">${esc(a.title)}</span>
            <span class="article-teaser__status">${esc(a.status)}</span>`;
          return isPublished
            ? `<a class="article-teaser" href="article.html?id=${esc(a.id)}">${inner}</a>`
            : `<div class="article-teaser article-teaser--planned">${inner}</div>`;
        })
        .join("");
    }
    const aboutContact = $("#about-contact");
    if (aboutContact) {
      aboutContact.innerHTML = `
        <a class="btn" href="mailto:${esc(S.meta.email)}">写邮件 <span class="arrow" aria-hidden="true">→</span></a>
        <a class="btn btn--ghost" href="${esc(S.meta.github)}" target="_blank" rel="noreferrer">GitHub <span class="arrow" aria-hidden="true">↗</span></a>
        <a class="btn btn--ghost" href="tel:${esc(S.meta.phone)}">${esc(S.meta.phone)}</a>`;
    }
  }

  /* ---------------------------------------------------------------- work */
  function projectRowHTML(p) {
    return `<a class="row" data-cat="${esc(p.cat)}" data-cover="${esc(p.cover)}" href="project.html?id=${esc(p.id)}">
      <span class="row__no">${esc(p.no)}</span>
      <span class="row__title">${esc(p.title)}<span class="row__sub">${esc(p.subtitle)}</span></span>
      <span class="row__tags">${esc(p.tags.join(" / "))}</span>
      <span class="row__year">${esc(p.year)}</span>
      <span class="row__arrow" aria-hidden="true">↗</span>
    </a>`;
  }

  function initWork() {
    const exp = $("#experience");
    if (exp) {
      exp.innerHTML = (S.experience || [])
        .map(
          (e) => `<article class="exp" id="${esc(e.project)}">
            <span class="exp__period">${esc(e.period)}</span>
            <div class="exp__body">
              <h3 class="exp__org">${esc(e.org)}<span>${esc(e.team)}</span></h3>
              <p class="exp__role">${esc(e.role)}</p>
              <p class="exp__summary">${esc(e.summary)}</p>
              <ul class="exp__list">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
              <a class="link-more" href="project.html?id=${esc(e.project)}">项目详情 ↗</a>
            </div>
          </article>`
        )
        .join("");
    }
    const archive = $("#work-archive");
    if (archive) archive.innerHTML = S.projects.map(projectRowHTML).join("");
  }

  function initResearch() {
    const host = $("#research-highlights");
    if (host) {
      host.innerHTML = (S.researchHighlights || [])
        .map(
          (r) => `<a class="research-card" href="${esc(r.href)}">
            <span class="research-card__k">${esc(r.k)}</span>
            <h2 class="research-card__title">${esc(r.title)}</h2>
            <p class="research-card__meta">${esc(r.meta)}</p>
            <p class="research-card__note">${esc(r.note)}</p>
            <span class="research-card__arrow" aria-hidden="true">↗</span>
          </a>`
        )
        .join("");
    }
    const archive = $("#research-archive");
    if (archive) archive.innerHTML = S.projects.filter((p) => p.cat === "research").map(projectRowHTML).join("");
    const train = $("#research-training");
    if (train) {
      const items = ["5G 通信", "通信网理论", "概率机器学习", "矩阵理论", "强化学习与优化"];
      train.innerHTML = items.map((t, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span>${esc(t)}</li>`).join("");
    }
  }

  function initHobbies() {
    const host = $("#hobbies");
    if (!host) return;
    host.innerHTML = (S.hobbies || [])
      .map(
        (h, i) => `<article class="hobby">
          <span class="hobby__no">${String(i + 1).padStart(2, "0")}</span>
          <div class="hobby__body">
            <h2 class="hobby__name">${esc(h.name)}<span>${esc(h.en)}</span></h2>
            <p class="hobby__text">${esc(h.text)}</p>
          </div>
        </article>`
      )
      .join("");
  }

  function initArticles() {
    const host = $("#articles");
    if (!host) return;
    host.innerHTML = (S.articles || [])
      .map((a, i) => {
        const published = a.body && a.body.length;
        const inner = `<span class="note__no">${String(i + 1).padStart(2, "0")}</span>
          <span class="note__date">${esc(a.date)}</span>
          <div><h2 class="note__title">${esc(a.title)}</h2><p class="note__excerpt">${esc(a.excerpt)}</p></div>
          <span class="note__status">${esc(a.status)}</span>`;
        return published
          ? `<a class="note note--link" href="article.html?id=${esc(a.id)}">${inner}</a>`
          : `<div class="note note--planned">${inner}</div>`;
      })
      .join("");
  }

  function initArticlePage() {
    if (page !== "article") return;
    const host = $("#article");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id");
    const a = id ? S.articles.find((x) => x.id === id) : S.articles[0];
    if (!a) return missingEntry(host, "文章", "writing.html");
    $('meta[name="description"]').content = a.excerpt;
    doc.title = a.title + " · " + S.meta.name;
    const body = (a.body || []).length
      ? a.body.map((p) => `<p>${esc(p)}</p>`).join("")
      : `<p class="write-empty">这篇还在写。先去 <a href="writing.html">文章列表</a> 看看别的。</p>`;
    host.innerHTML = `<a class="article__back" href="writing.html">← 返回博客与文章</a>
      <header class="article__head">
        <div>
          <p class="eyebrow">BLOG &amp; WRITING / ${esc(a.status)}</p>
          <h1 class="article__title">${esc(a.title)}</h1>
          <p class="article__sub">${esc(a.date)} · ${esc(a.status)}</p>
        </div>
        <p class="page-head__lead">${esc(a.excerpt)}</p>
      </header>
      <div class="write-body">${body}</div>`;
  }

  /* Local analytics and release checks */
  function track(name, data) {
    try {
      const events = JSON.parse(localStorage.getItem("sdq_events") || "[]");
      events.push({ t: Date.now(), name, data: data || null });
      localStorage.setItem("sdq_events", JSON.stringify(events.slice(-80)));
    } catch (err) {}
    const endpoint = S.analytics && S.analytics.endpoint;
    if (endpoint && navigator.sendBeacon) {
      try {
        navigator.sendBeacon(endpoint, JSON.stringify({ name, data: data || null, ts: Date.now() }));
      } catch (err) {}
    }
  }

  let toastTimer = 0;
  function showToast(message) {
    let toast = $("#toast");
    if (!toast) {
      toast = doc.createElement("div");
      toast.id = "toast";
      toast.setAttribute("role", "status");
      doc.body.append(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2400);
  }

  async function initReleaseCheck() {
    if (page !== "home" || location.protocol === "file:") return;
    try {
      const res = await fetch("release.json", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data.version && S.meta.version && data.version !== S.meta.version) {
        showToast("站点已更新，刷新查看最新版本");
      }
    } catch (err) {}
  }

  // Preserve the existing artwork notice without blocking ordinary links.
  doc.addEventListener("contextmenu", event => {
    if (!event.target.closest("img")) return;
    event.preventDefault();
    showToast("内容受保护，请勿抓取与下载");
  });
  doc.addEventListener("dragstart", event => {
    if (event.target.tagName === "IMG") event.preventDefault();
  });

  initMasthead();
  initFooter();
  initHome();
  initTimeline();
  initPanels();
  initProjects();
  initArticle();
  initAbout();
  initWork();
  initResearch();
  initHobbies();
  initArticles();
  initArticlePage();
  initReleaseCheck();
  track("pageview", { page: location.pathname.split("/").pop() || "index.html" });
})();
