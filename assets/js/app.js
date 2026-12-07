/* ==========================================================================
   app.js — 站点唯一的脚本。
   内容来自 content.js（window.SITE），这里只负责渲染与交互：
   页面转场、跑马灯聚光、卡片翻转、项目筛选与预览、详情页渲染。
   ========================================================================== */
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
  const base = doc.body.dataset.base || "";

  /* ------------------------------------------------------------------ veil */
  function initVeil() {
    const veil = $(".veil");
    if (!veil) return;
    let leaving = null;
    doc.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey) return;
      let url;
      try {
        url = new URL(href, location.href);
      } catch (err) {
        return;
      }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.hash) return; // same page anchor
      e.preventDefault();
      if (leaving) return;
      leaving = true;
      if (reduceMotion) {
        location.href = url.href;
        return;
      }
      veil.classList.add("is-active");
      void veil.offsetHeight;
      veil.classList.add("is-in");
      setTimeout(() => {
        location.href = url.href;
      }, 640);
      const from = location.href;
      // 兜底：导航没有发生（被拦截/目标不可达）时，1.8s 后收起幕布，避免卡住
      setTimeout(() => {
        if (location.href === from) {
          veil.classList.remove("is-in", "is-active");
          leaving = null;
        }
      }, 1800);
    });
  }

  /* ----------------------------------------------------------------- loader */
  function initLoader() {
    const loader = $("#loader");
    if (!loader) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("sdq-entered") === "1";
    } catch (err) {}
    if (seen || reduceMotion) {
      loader.remove();
      return;
    }
    try {
      sessionStorage.setItem("sdq-entered", "1");
    } catch (err) {}
    doc.body.classList.add("is-locked");
    const num = $(".loader__count", loader);
    const bar = $(".loader__track span", loader);
    let n = 0;
    const step = () => {
      n = Math.min(100, n + Math.round(3 + Math.random() * 9));
      if (num) num.textContent = String(n).padStart(3, "0");
      if (bar) bar.style.transform = "scaleX(" + n / 100 + ")";
      if (n < 100) {
        setTimeout(step, 40 + Math.random() * 70);
      } else {
        setTimeout(() => {
          loader.classList.add("is-leaving");
          doc.body.classList.remove("is-locked");
          setTimeout(() => loader.remove(), 650);
        }, 260);
      }
    };
    setTimeout(step, 120);
  }

  /* --------------------------------------------------------------- masthead */
  function socialsHTML() {
    const dots = { github: "github", wechat: "wechat", xiaohongshu: "xhs", douyin: "douyin", x: "x" };
    return (S.socials || [])
      .map((s) => {
        const dot = `<i class="social__dot social__dot--${dots[s.id] || "x"}"></i>`;
        if (s.kind === "qr") {
          return `<button class="social social--qr" type="button" aria-haspopup="true" aria-expanded="false" title="微信二维码">${dot}${esc(s.label)}<span class="qr-pop"><img src="${esc(s.qr)}" alt="微信二维码"><small>微信扫码 · 待更换</small></span></button>`;
        }
        if (s.placeholder) {
          return `<span class="social is-placeholder" title="待补充">${dot}${esc(s.label)}<small style="font-family:var(--font-mono);font-size:8px;opacity:.6">TODO</small></span>`;
        }
        return `<a class="social" href="${esc(s.href)}" target="_blank" rel="noreferrer">${dot}${esc(s.label)}</a>`;
      })
      .join("");
  }

  function mastheadHTML() {
    const links = S.nav
      .map(
        (n, i) =>
          `<a class="masthead__link${i > 1 ? " masthead__link--hide-sm" : ""}" href="${esc(n.href)}"${
            (page === "home" && n.href === "index.html") || (page !== "home" && n.href.startsWith(page)) ? ' aria-current="page"' : ""
          }>${esc(n.label)}</a>`
      )
      .join("");
    const c = S.contact;
    return `<nav class="masthead__nav" aria-label="主导航">
      ${links}
      <div class="contact" data-open="false">
        <button class="contact__trigger" type="button" aria-expanded="false" aria-controls="contact-panel">
          联系我
          <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.25 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="contact__panel" id="contact-panel" role="dialog" aria-label="联系我">
          <p class="contact__title">CONTACT / 2026</p>
          <div class="rail is-open" data-rail="contact">
            <button class="rail__head" type="button" aria-expanded="true">联系我 <span>EMAIL · TEL</span></button>
            <div class="rail__body">
              <div class="contact__row"><span>EMAIL</span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div>
              <div class="contact__row"><span>TEL</span><a href="tel:${esc(c.phone)}">${esc(c.phone)}</a></div>
              <div class="contact__row"><span>NOTE</span><span>${esc(c.note)}</span></div>
            </div>
          </div>
          <div class="rail" data-rail="social">
            <button class="rail__head" type="button" aria-expanded="false">找到我 <span>SOCIAL</span></button>
            <div class="rail__body">
              <div class="socials">${socialsHTML()}</div>
            </div>
          </div>
          ${page === "home" ? `<button class="contact__replay" type="button">重看开场 <span aria-hidden="true">↗</span></button>` : ""}
          <p class="contact__legal">内容受保护 · 请勿抓取与下载</p>
        </div>
      </div>
    </nav>
    <div class="masthead__right">
      <span class="masthead__identity">${esc(S.meta.name)}作品集</span>
      <span class="masthead__badge">ZH · ${esc(S.meta.year)}</span>
    </div>`;
  }

  function initMasthead() {
    const host = $("#masthead");
    if (!host) return;
    host.className = "masthead";
    host.innerHTML = mastheadHTML();
    const contact = $(".contact", host);
    const trigger = $(".contact__trigger", host);
    const setOpen = (open) => {
      contact.dataset.open = String(open);
      trigger.setAttribute("aria-expanded", String(open));
    };
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(contact.dataset.open !== "true");
    });
    doc.addEventListener("click", (e) => {
      if (!contact.contains(e.target)) setOpen(false);
    });
    doc.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
    // hero “联系我”按钮 -> 打开面板
    const heroContact = $("[data-open-contact]");
    if (heroContact) {
      heroContact.addEventListener("click", (e) => {
        e.preventDefault();
        setOpen(true);
        if (isTouch) contact.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    }

    // two rails: contact / social
    $$(".rail", contact).forEach((rail) => {
      const head = $(".rail__head", rail);
      head.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = !rail.classList.contains("is-open");
        rail.classList.toggle("is-open", open);
        head.setAttribute("aria-expanded", String(open));
        if (open) track("rail-open", { rail: rail.dataset.rail });
      });
    });

    // wechat QR popover
    const qrBtn = $(".social--qr", contact);
    if (qrBtn) {
      qrBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = !qrBtn.classList.contains("is-qr-open");
        qrBtn.classList.toggle("is-qr-open", open);
        qrBtn.setAttribute("aria-expanded", String(open));
      });
    }

    // replay the entry scene
    const replay = $(".contact__replay", contact);
    if (replay) {
      replay.addEventListener("click", () => {
        setOpen(false);
        doc.dispatchEvent(new CustomEvent("sdq:replay"));
      });
    }

    $$(".social, .contact__row a", contact).forEach((el) => {
      el.addEventListener("click", () => track("contact-click", { label: el.textContent.trim().slice(0, 20) }));
    });
  }

  /* ---------------------------------------------------------------- marquee */
  function marqueeRow(words) {
    const unit = words.map((w) => `<span class="marquee__word">${esc(w)}</span>`).join("");
    return `<div class="marquee__row"><div class="marquee__track">${unit.repeat(6)}</div></div>`;
  }

  function initMarquee() {
    const host = $("#marquee");
    if (!host) return;
    const m = S.marquee;
    const words = m.line2.concat(m.line1);
    const row = marqueeRow(words);
    host.innerHTML = `<div class="marquee__layer marquee__layer--mono">${row}</div>
      <div class="marquee__layer marquee__layer--color" aria-hidden="true">${row}</div>`;
    const ticker = host.closest(".ticker") || host;
    let raf = 0;
    ticker.addEventListener("pointermove", (e) => {
      if (isTouch) return;
      const r = ticker.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        host.style.setProperty("--mx", x + "%");
        host.style.setProperty("--my", y + "%");
      });
    });
  }

  /* ------------------------------------------------------------------ cards */
  function initCards() {
    const host = $("#cards");
    if (!host) return;
    host.innerHTML = S.cards
      .map(
        (c, i) => `<a class="card" href="${esc(c.href)}" style="--accent:${esc(c.accent)}" data-reveal style="--delay:${i * 0.05}s" aria-label="${esc(c.title)} ${esc(c.en)}">
        <span class="card__inner">
          <span class="card__face card__front">
            <span class="card__media">
              <span class="card__no">${esc(c.no)}</span>
              <img src="${esc(c.cover)}" alt="" loading="${i < 3 ? "eager" : "lazy"}" decoding="async" />
            </span>
            <span class="card__label">
              <span class="card__title">${esc(c.title)}</span>
              <span class="card__en">${esc(c.en)}</span>
            </span>
          </span>
          <span class="card__face card__back">
            <span class="card__no">${esc(c.no)} / ${esc(c.en)}</span>
            <span class="card__list" role="list">
              ${c.items.map((it) => `<span role="listitem">${esc(it)}</span>`).join("")}
            </span>
            <span class="card__open"><span>OPEN</span><span aria-hidden="true">↗</span></span>
          </span>
        </span>
      </a>`
      )
      .join("");
    $$(".card", host).forEach((card) => {
      card.addEventListener("click", () => track("card-click", { href: card.getAttribute("href") }));
    });
    if (isTouch) {
      $$(".card", host).forEach((card) => {
        card.addEventListener("click", (e) => {
          if (!card.classList.contains("is-flipped")) {
            e.preventDefault();
            $$(".card", host).forEach((c) => c !== card && c.classList.remove("is-flipped"));
            card.classList.add("is-flipped");
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------- hero */
  const SOCIAL_ICONS = {
    github:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
    wechat:
      '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.3 2.6C3.6 2.6 1.4 4.4 1.4 6.7c0 1.3.7 2.4 1.9 3.2l-.5 1.6 1.8-.9c.5.1 1.1.2 1.7.2"/><path d="M9.6 5.6c-2.4 0-4.3 1.7-4.3 3.7s1.9 3.7 4.3 3.7c.5 0 1-.1 1.5-.2l1.5.8-.4-1.4c1-.7 1.6-1.7 1.6-2.9 0-2-1.9-3.7-4.2-3.7Z"/><circle cx="4.6" cy="6.1" r=".6" fill="currentColor" stroke="none"/><circle cx="7.6" cy="6.1" r=".6" fill="currentColor" stroke="none"/><circle cx="8.3" cy="9.2" r=".6" fill="currentColor" stroke="none"/><circle cx="10.9" cy="9.2" r=".6" fill="currentColor" stroke="none"/></svg>',
    douyin:
      '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v9.1a2.7 2.7 0 1 1-2.1-2.63"/><path d="M10 2c.35 2.1 1.65 3.3 3.3 3.55"/></svg>',
    xiaohongshu:
      '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><rect x="2.4" y="2.9" width="11.2" height="10.2" rx="2.6"/><path d="M8 12.1s-3.1-2.2-3.1-4.2c0-1.1.8-1.9 1.8-1.9.6 0 1 .3 1.3.7.3-.4.7-.7 1.3-.7 1 0 1.8.8 1.8 1.9 0 2-3.1 4.2-3.1 4.2Z"/></svg>',
  };

  function heroRailsHTML() {
    const c = S.contact;
    const ids = ["github", "wechat", "douyin", "xiaohongshu"];
    const socials = (S.socials || []).filter((s) => ids.includes(s.id));
    return `<div class="rail-pill rail-pill--contact" data-rail>
      <button class="rail-pill__trigger" type="button" aria-expanded="false">
        <span>联系我</span><span class="rail-pill__arrow" aria-hidden="true">→</span>
      </button>
      <div class="rail-pill__body">
        <button class="rail-pill__copy" type="button" data-copy="${esc(c.phone)}" title="点击复制手机号">${esc(c.phone)}</button>
        <button class="rail-pill__copy" type="button" data-copy="${esc(c.email)}" title="点击复制邮箱">${esc(c.email)}</button>
      </div>
    </div>
    <div class="rail-pill rail-pill--social" data-rail>
      <button class="rail-pill__trigger" type="button" aria-expanded="false">
        <span>找到我</span><span class="rail-pill__arrow" aria-hidden="true">→</span>
      </button>
      <div class="rail-pill__body rail-pill__body--icons">
        ${socials
          .map((s) =>
            s.id === "github"
              ? `<a class="rail-icon" href="${esc(s.href)}" target="_blank" rel="noreferrer" aria-label="打开 GitHub" title="GitHub">${SOCIAL_ICONS.github}</a>`
              : `<button class="rail-icon" type="button" data-qr="${esc(s.qr || "")}" data-label="${esc(s.label)}" aria-label="${esc(s.label)} 二维码" title="${esc(s.label)}">${SOCIAL_ICONS[s.id] || ""}</button>`
          )
          .join("")}
      </div>
    </div>`;
  }

  function initHero() {
    const host = $("#hero");
    if (!host) return;
    const h = S.hero;
    host.innerHTML = `
      <p class="hero__greeting">${esc(h.greeting)}</p>
      <h1 class="hero__name">
        <span class="hero__name-cn">${esc(h.name)}</span>
        <span class="hero__name-latin">${esc(S.meta.latin)}</span>
      </h1>
      <p class="hero__line">${esc(h.line)} <span class="arrow" aria-hidden="true">↘</span></p>
      <div class="hero__rails">${heroRailsHTML()}</div>`;
  }

  function initHeroRails() {
    const rails = $$(".rail-pill");
    if (!rails.length) return;
    const closeAll = (except) => {
      rails.forEach((r) => {
        if (r === except) return;
        r.classList.remove("is-open");
        const t = $(".rail-pill__trigger", r);
        if (t) t.setAttribute("aria-expanded", "false");
      });
    };
    const openOnly = (rail) => {
      closeAll(rail);
      rail.classList.add("is-open");
      const t = $(".rail-pill__trigger", rail);
      if (t) t.setAttribute("aria-expanded", "true");
    };
    const hoverable = window.matchMedia("(hover: hover)").matches;
    rails.forEach((rail) => {
      const trigger = $(".rail-pill__trigger", rail);
      if (!trigger) return;
      if (hoverable) {
        rail.addEventListener("mouseenter", () => openOnly(rail));
      }
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = !rail.classList.contains("is-open");
        closeAll(rail);
        rail.classList.toggle("is-open", open);
        trigger.setAttribute("aria-expanded", String(open));
      });
    });
    const wrap = $(".hero__rails");
    if (wrap && hoverable) {
      doc.addEventListener("mousemove", (e) => {
        if (!wrap.contains(e.target)) closeAll(null);
      });
    }
    doc.addEventListener("click", (e) => {
      if (e.target.closest(".rail-pill")) return;
      closeAll(null);
    });
    doc.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll(null);
    });
  }

  function initCopy() {
    doc.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      e.preventDefault();
      const text = btn.dataset.copy || "";
      if (!text) return;
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch (err) {}
      if (!ok) {
        try {
          const ta = doc.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.left = "-9999px";
          doc.body.appendChild(ta);
          ta.select();
          ok = doc.execCommand("copy");
          ta.remove();
        } catch (err) {}
      }
      if (ok) {
        showToast("已复制 " + text);
        btn.classList.add("is-copied");
        setTimeout(() => btn.classList.remove("is-copied"), 1400);
        track("copy", { type: text.includes("@") ? "email" : "phone" });
      } else {
        showToast("复制失败，请手动选择");
      }
    });
  }

  function initQrModal() {
    const modal = doc.createElement("div");
    modal.className = "qr-modal";
    modal.id = "qrModal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="qr-modal__backdrop" data-qr-close></div>
      <div class="qr-modal__panel" role="dialog" aria-modal="true" aria-labelledby="qrTitle">
        <button class="qr-modal__close" type="button" data-qr-close aria-label="关闭">×</button>
        <p class="qr-modal__eyebrow">SCAN / 二维码</p>
        <h2 class="qr-modal__title" id="qrTitle"></h2>
        <img class="qr-modal__img" alt="二维码" />
        <p class="qr-modal__note">二维码占位，之后替换成你的</p>
      </div>`;
    doc.body.appendChild(modal);
    const title = $(".qr-modal__title", modal);
    const img = $(".qr-modal__img", modal);
    const close = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    };
    const open = (label, src) => {
      if (!src) return;
      title.textContent = label;
      img.src = src;
      img.alt = label + " 二维码";
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      track("qr-open", { label });
    };
    doc.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qr]");
      if (btn) {
        e.preventDefault();
        open(btn.dataset.label || "", btn.dataset.qr || "");
        return;
      }
      if (e.target.closest("[data-qr-close]")) close();
    });
    doc.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* --------------------------------------------------------------- timeline */
  function timelineHTML() {
    const n = S.education.length;
    const dates = S.educationDates || [];
    const steps = Math.max(1, dates.length - 1);
    const pct = (i) => ((i / steps) * 100).toFixed(3) + "%";
    const per = dates.length / Math.max(1, n);
    const schools = S.education
      .map((e, i) => {
        const pos = pct(i * per);
        return `<button class="timeline__school-block" type="button" data-edu="${i}" style="left:${pos}" aria-label="${esc(e.school)} 详情">
          <span class="timeline__logos">
            ${e.logo ? `<img class="timeline__logo" src="${esc(e.logo)}" alt="" />` : ""}
            ${e.collegeLogo ? `<img class="timeline__logo timeline__logo--college" src="${esc(e.collegeLogo)}" alt="" />` : ""}
          </span>
          <span class="timeline__school">${esc(e.school)}</span>
          <span class="timeline__degree">${esc(e.degree)}</span>
        </button>`;
      })
      .join("");
    const ticks = dates.map((d, i) => `<span class="timeline__tick" style="left:${pct(i)}">${esc(d)}</span>`).join("");
    return `<div class="timeline__schools">${schools}</div>
      <div class="timeline__axis"><div class="timeline__ticks">${ticks}</div></div>`;
  }

  function initTimeline() {
    $$("[data-timeline]").forEach((host) => {
      host.innerHTML = timelineHTML();
    });
  }

  /* ----------------------------------------------------------------- footer */
  function initFooter() {
    $$("[data-footer]").forEach((host) => {
      host.className = "footer";
      host.innerHTML = `<span>© ${esc(S.meta.year)} ${esc(S.meta.name)}${S.meta.realName ? `（${esc(S.meta.realName)}）` : ""} · ${esc(S.meta.location)}</span>
        <span class="footer__links">
          <a href="mailto:${esc(S.meta.email)}">EMAIL</a>
          <a href="${esc(S.meta.github)}" target="_blank" rel="noreferrer">GITHUB</a>
          <a href="#top">TOP ↑</a>
        </span>`;
    });
  }

  /* ----------------------------------------------------------------- reveal */
  function initReveal() {
    const items = $$("[data-reveal]");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    items.forEach((el) => io.observe(el));
    // safety net: never leave content hidden (print, odd engines, no IO callbacks)
    setTimeout(() => items.forEach((el) => el.classList.add("is-in")), 1600);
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

    const rowsHTML = () =>
      S.projects
        .map(
          (p) => `<a class="row" href="project.html?id=${esc(p.id)}" data-cat="${esc(p.cat)}" data-cover="${esc(p.cover)}">
            <span class="row__no">${esc(p.no)}</span>
            <span class="row__title">${esc(p.title)}<span class="row__sub">${esc(p.subtitle)}</span></span>
            <span class="row__tags">${esc(p.tags.join(" / "))}</span>
            <span class="row__year">${esc(p.year)}</span>
            <span class="row__arrow" aria-hidden="true">↗</span>
          </a>`
        )
        .join("");

    const render = () => {
      list.innerHTML = rowsHTML();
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
        history.replaceState(null, "", active === "all" ? location.pathname : "#" + active);
      });
      const hash = location.hash.replace("#", "");
      if (hash && S.filters.some((f) => f.id === hash)) apply(hash);
    }
    render();

    /* floating preview */
    const preview = $("#preview");
    if (preview && !isTouch && window.matchMedia("(min-width: 861px)").matches) {
      const img = $("img", preview);
      list.addEventListener("mouseover", (e) => {
        const row = e.target.closest(".row");
        if (!row) return;
        img.src = row.dataset.cover;
        preview.classList.add("is-on");
      });
      list.addEventListener("mouseout", (e) => {
        if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".row")) return;
        preview.classList.remove("is-on");
      });
      list.addEventListener("mousemove", (e) => {
        preview.style.left = e.clientX + "px";
        preview.style.top = e.clientY + "px";
      });
    }
  }

  /* ------------------------------------------------------------ project page */
  function initArticle() {
    if (page !== "project") return;
    const host = $("#article");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id");
    const idx = Math.max(0, S.projects.findIndex((p) => p.id === id));
    const p = S.projects[idx] || S.projects[0];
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
          <p class="eyebrow">03 / ABOUT — ${esc(S.meta.name)}</p>
          <h1 class="about-hero__title">${esc(S.meta.realName || S.meta.name)}<br />${esc(S.meta.latin)}</h1>
          <p class="about-hero__lead">${esc(S.about.lead)}</p>
        </div>
        <figure class="about-hero__figure">
          <img src="assets/img/avatar.png" alt="${esc(S.meta.realName || S.meta.name)} 的照片" />
          <figcaption>PORTRAIT / ${esc(S.meta.year)}</figcaption>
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
    const exp = $("#experience");
    if (exp) {
      exp.innerHTML = (S.experience || [])
        .map(
          (e) => `<article class="exp">
            <span class="exp__period">${esc(e.period)}</span>
            <div class="exp__body">
              <h3 class="exp__org">${esc(e.org)}<span>${esc(e.team)}</span></h3>
              <p class="exp__role">${esc(e.role)}</p>
              <p class="exp__summary">${esc(e.summary)}</p>
              <ul class="exp__list">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
            </div>
          </article>`
        )
        .join("");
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

  /* ---------------------------------------------------------------- notes */
  function initNotes() {
    const host = $("#notes");
    if (!host) return;
    host.innerHTML = S.notes
      .map(
        (n) => `<article class="note">
          <span class="note__no">${esc(n.no)}</span>
          <span class="note__date">${esc(n.date)}</span>
          <div>
            <h2 class="note__title">${esc(n.title)}</h2>
            <p class="note__excerpt">${esc(n.excerpt)}</p>
          </div>
          <span class="note__status">${esc(n.status)}</span>
        </article>`
      )
      .join("");
  }

  /* ---------------------------------------------------------------- work */
  function projectRowHTML(p) {
    return `<a class="row" href="project.html?id=${esc(p.id)}">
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
          (e) => `<article class="exp">
            <span class="exp__period">${esc(e.period)}</span>
            <div class="exp__body">
              <h3 class="exp__org">${esc(e.org)}<span>${esc(e.team)}</span></h3>
              <p class="exp__role">${esc(e.role)}</p>
              <p class="exp__summary">${esc(e.summary)}</p>
              <ul class="exp__list">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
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
    const a = (S.articles || []).find((x) => x.id === id) || (S.articles || [])[0];
    if (!a) return;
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

  /* --------------------------------------------------------------- visitor */
  function ensureVisitor(markSeen) {
    let id = "";
    let seen = false;
    try {
      id = localStorage.getItem("sdq_visitor") || "";
      if (!id) {
        id = (crypto && crypto.randomUUID) ? crypto.randomUUID() : "v-" + Date.now().toString(36) + Math.random().toString(36).slice(2);
        localStorage.setItem("sdq_visitor", id);
      }
      seen = localStorage.getItem("sdq_seen_before") === "1";
      if (markSeen) localStorage.setItem("sdq_seen_before", "1");
    } catch (err) {}
    return { id, seen };
  }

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
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2400);
  }

  /* ---------------------------------------------------------------- mascot */
  function initMascot() {
    const mascot = $("#mascot");
    const btn = $("#mascotBtn");
    const bubble = $("#mascotBubble");
    if (!mascot || !btn || !bubble) return;
    const phrases = (S.mascot && S.mascot.phrases) || ["hi!"];
    let timer = 0;
    const pop = () => {
      const phrase = phrases[Math.floor(Math.random() * phrases.length)];
      bubble.textContent = phrase;
      bubble.classList.add("is-on");
      clearTimeout(timer);
      timer = setTimeout(() => {
        bubble.textContent = "hi!";
        bubble.classList.remove("is-on");
      }, 2600);
      track("mascot-click", { phrase });
    };
    btn.addEventListener("click", pop);

    if (isTouch || reduceMotion) return;
    let targetX = 0;
    let targetY = 0;
    let targetR = 0;
    let x = 0;
    let y = 0;
    let r = 0;
    const tick = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      r += (targetR - r) * 0.08;
      mascot.style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0) rotate(" + r.toFixed(2) + "deg)";
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    window.addEventListener("pointermove", (e) => {
      const rect = mascot.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(360, window.innerWidth);
      const dy = (e.clientY - cy) / Math.max(360, window.innerHeight);
      targetR = Math.max(-7, Math.min(7, dx * 26));
      targetX = Math.max(-10, Math.min(10, dx * 30));
      targetY = Math.max(-6, Math.min(6, dy * 12));
    });
  }

  /* ------------------------------------------------------------ media state */
  function initMediaStates() {
    $$("img").forEach((img) => {
      if (img.complete && img.naturalWidth) {
        img.classList.add("is-media-ready");
        return;
      }
      img.classList.add("is-media-loading");
      img.addEventListener("load", () => {
        img.classList.remove("is-media-loading");
        img.classList.add("is-media-ready");
      }, { once: true });
      img.addEventListener("error", () => img.classList.remove("is-media-loading"), { once: true });
    });
  }

  /* ---------------------------------------------------------------- entry */
  function initEntry() {
    const entry = $("#entry");
    const ring = $("#ring");
    const stage = $("#stage");
    if (!entry || !ring) return;
    const cards = S.cards;
    const n = cards.length;
    ring.innerHTML = cards.map((c, i) => `
      <div class="ring-slot" style="--a:${(i * 360) / n}deg">
        <button class="ring-card" type="button" data-href="${esc(c.href)}" data-cat="${esc(c.id)}" tabindex="-1">
          <img src="${esc(c.cover)}" alt="">
          <span>${esc(c.title)}</span>
        </button>
      </div>`).join("");
    const slots = $$(".ring-slot", ring);
    const btns = $$(".ring-card", ring);
    const setRadius = () => {
      const r = Math.min(290, Math.max(140, Math.min(window.innerWidth * 0.28, window.innerHeight * 0.3)));
      ring.style.setProperty("--r", r + "px");
    };
    setRadius();
    window.addEventListener("resize", setRadius);

    const norm = (a) => ((((a % 360) + 540) % 360) - 180);
    let angle = 0;
    let velocity = 0;
    let dragging = false;
    let lastX = 0;
    let paused = false;
    const paint = () => {
      slots.forEach((slot, i) => {
        const a = (i * 360) / n + angle;
        slot.style.setProperty("--a", a.toFixed(2) + "deg");
        const d = Math.abs(norm(a));
        btns[i].classList.toggle("is-front", d < 320 / n);
      });
    };
    const loop = () => {
      if (!paused && !dragging) {
        if (Math.abs(velocity) > 0.03) {
          angle += velocity;
          velocity *= 0.94;
        } else {
          angle -= 0.05;
        }
      }
      paint();
      requestAnimationFrame(loop);
    };
    paint();
    requestAnimationFrame(loop);

    ring.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      velocity = 0;
      ring.setPointerCapture(e.pointerId);
    });
    ring.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      angle += dx * 0.35;
      velocity = dx * 0.35;
    });
    const endDrag = () => { dragging = false; };
    ring.addEventListener("pointerup", endDrag);
    ring.addEventListener("pointercancel", endDrag);
    ring.addEventListener("pointerleave", endDrag);

    const reveal = () => {
      entry.classList.add("is-leaving");
      setTimeout(() => {
        entry.classList.add("is-hidden");
        if (stage) {
          stage.removeAttribute("aria-hidden");
          stage.removeAttribute("inert");
        }
      }, 680);
    };
    const enter = (href) => {
      ensureVisitor(true);
      track("enter-studio", { href: href || "" });
      reveal();
      if (href) setTimeout(() => { location.href = href; }, 700);
    };
    $("#enterStudio").addEventListener("click", () => enter(""));
    btns.forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation();
      enter(b.dataset.href);
    }));

    const visitor = ensureVisitor(false);
    const forceSkip = new URLSearchParams(location.search).get("intro") === "0";
    if (visitor.seen || forceSkip) {
      entry.classList.add("is-hidden");
      paused = true;
      if (stage) stage.removeAttribute("aria-hidden");
    } else {
      if (stage) {
        stage.setAttribute("aria-hidden", "true");
        stage.setAttribute("inert", "");
      }
    }

    doc.addEventListener("sdq:replay", () => {
      ensureVisitor(true);
      entry.classList.remove("is-hidden", "is-leaving");
      angle = 0;
      velocity = 0;
      paused = false;
      paint();
      if (stage) {
        stage.setAttribute("aria-hidden", "true");
        stage.setAttribute("inert", "");
      }
      track("replay-entry");
    });
    doc.addEventListener("visibilitychange", () => { paused = doc.hidden; });
  }

  function initLiquid() {
    const canvas = $("#liquid");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let mx = 0.5;
    let amp = 1;
    let t = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      amp = 2.2;
    });
    const draw = () => {
      t += 0.016;
      amp += (1 - amp) * 0.05;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (!doc.hidden) {
        const layers = [
          { color: "rgba(255,74,28,0.88)", a: 9, s: 1.3, o: 0, edge: "rgba(255,214,196,0.55)" },
          { color: "rgba(242,240,233,0.14)", a: 5, s: 0.8, o: 1.7, edge: null },
        ];
        layers.forEach((L) => {
          ctx.beginPath();
          ctx.moveTo(0, height);
          for (let x = 0; x <= width; x += 4) {
            const y = height * 0.76 + Math.sin(x * 0.04 * L.s + t * 2 + L.o + mx * 3) * L.a * (0.6 + amp * 0.3);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fillStyle = L.color;
          ctx.fill();
          if (L.edge) {
            ctx.strokeStyle = L.edge;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        });
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------- education */
  function initTimelineDrawer() {
    if (!doc.querySelector("[data-timeline]")) return;
    const drawer = doc.createElement("div");
    drawer.className = "drawer";
    drawer.innerHTML = `
      <div class="drawer__backdrop" data-close></div>
      <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="教育经历">
        <button class="drawer__close" type="button" data-close aria-label="关闭">×</button>
        <p class="drawer__eyebrow">EDUCATION</p>
        <div class="drawer__logos"></div>
        <h2 class="drawer__title"></h2>
        <p class="drawer__period"></p>
        <ul class="drawer__list"></ul>
      </div>`;
    doc.body.appendChild(drawer);
    const open = (index) => {
      const e = S.education[index];
      if (!e) return;
      $(".drawer__title", drawer).textContent = e.school;
      const logoBox = $(".drawer__logos", drawer);
      logoBox.innerHTML = [e.logo, e.collegeLogo]
        .filter(Boolean)
        .map((src, i) => `<img class="drawer__logo${i === 0 ? " drawer__logo--main" : ""}" src="${esc(src)}" alt="" />`)
        .join("");
      $(".drawer__period", drawer).textContent = e.degree + " · " + e.period;
      $(".drawer__list", drawer).innerHTML = (e.note || []).map((x) => `<li>${esc(x)}</li>`).join("");
      drawer.classList.add("is-open");
      track("education-open", { school: e.school });
    };
    const close = () => drawer.classList.remove("is-open");
    doc.addEventListener("click", (e) => {
      const entry = e.target.closest("[data-edu]");
      if (entry) open(Number(entry.dataset.edu));
      if (e.target.closest("[data-close]")) close();
    });
    doc.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  function initCursor() {
    if (isTouch || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const canvas = doc.createElement("canvas");
    canvas.className = "cursor-layer";
    doc.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const points = [];
    let last = 0;
    window.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - last < 16) return;
      last = now;
      points.push({ x: e.clientX, y: e.clientY, t: now });
      if (points.length > 48) points.shift();
    });
    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, width, height);
      points.forEach((p) => {
        const age = (now - p.t) / 650;
        if (age > 1) return;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4 * (1 - age), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(17,17,17," + (0.22 * (1 - age)).toFixed(3) + ")";
        ctx.fill();
      });
      while (points.length && now - points[0].t > 800) points.shift();
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------- utilities */
  function initScenePause() {
    doc.addEventListener("visibilitychange", () => {
      doc.body.classList.toggle("is-scene-paused", doc.hidden);
    });
  }

  function initProtection() {
    doc.addEventListener("contextmenu", (e) => {
      if (e.target.closest("img, .card__media")) {
        e.preventDefault();
        showToast("内容受保护，请勿抓取与下载");
      }
    });
    doc.addEventListener("dragstart", (e) => {
      if (e.target.tagName === "IMG") e.preventDefault();
    });
  }

  async function initReleaseCheck() {
    if (page !== "home") return;
    try {
      const res = await fetch("release.json", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data.version && S.meta.version && data.version !== S.meta.version) {
        showToast("站点已更新，刷新查看最新版本");
      }
    } catch (err) {}
  }

  /* ------------------------------------------------ back / bfcache recovery */
  function initBackRecovery() {
    // 进入前进/后退缓存前先把幕布收掉，避免 bfcache 快照带着黑幕
    window.addEventListener("pagehide", (event) => {
      if (!event.persisted) return;
      const veil = $(".veil");
      if (veil) veil.classList.remove("is-in", "is-active");
      doc.body.classList.remove("is-locked");
    });
    window.addEventListener("pageshow", (event) => {
      // 浏览器从前进/后退缓存恢复页面时，可能带着「离场幕布」或半截加载器
      if (event.persisted) {
        const veil = $(".veil");
        if (veil) veil.classList.remove("is-in", "is-active");
        const loader = $("#loader");
        if (loader) loader.remove();
        doc.body.classList.remove("is-locked", "is-scene-paused");
        const entry = $("#entry");
        if (entry && entry.classList.contains("is-leaving")) {
          entry.classList.remove("is-leaving");
          const stage = $("#stage");
          if (stage) stage.removeAttribute("aria-hidden");
        }
      }
    });
  }

  /* ------------------------------------------------------------------- meta */
  function initMeta() {
    doc.title = page === "home" ? S.meta.title : doc.title;
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", S.meta.description);
    $$("[data-year]").forEach((el) => (el.textContent = S.meta.year));
    $$("[data-name]").forEach((el) => (el.textContent = S.meta.name));
  }

  /* ------------------------------------------------------------------- boot */
  function boot() {
    // dev helper: ?scroll=900 jumps to a section (handy for screenshots)
    const scrollTo = new URLSearchParams(location.search).get("scroll");
    if (scrollTo) setTimeout(() => window.scrollTo(0, Number(scrollTo) || 0), 60);
    initMeta();
    initVeil();
    initBackRecovery();
    initLoader();
    initMasthead();
    initMarquee();
    initCards();
    initHero();
    initHeroRails();
    initCopy();
    initQrModal();
    initMascot();
    initTimeline();
    initFooter();
    initProjects();
    initArticle();
    initAbout();
    initWork();
    initResearch();
    initHobbies();
    initArticles();
    initArticlePage();
    initEntry();
    initLiquid();
    initTimelineDrawer();
    initScenePause();
    initProtection();
    initCursor();
    initMediaStates();
    initReleaseCheck();
    initReveal();
    track("pageview", { page: location.pathname.split("/").pop() || "index.html" });
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

