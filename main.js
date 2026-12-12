/**
 * ФБИ — официальный портал
 */

const SITE_CONFIG = {
  telegramHandle: "@fbi_organizer",
  webhookUrl: "",
  vkGroupUrl: "https://vk.com",
};

/**
 * Рейтинг берётся из data/ranking-data.js (window.FBI_RANKING),
 * собранного из data/tournament-autumn-2026.xlsx.
 * Пересборка: python scripts/build-ranking-data.py
 */
function getRankingBundle() {
  const data = window.FBI_RANKING;
  if (!data?.players || !data?.ranking) return null;

  const champion = data.players[data.ranking.championId];
  const contenders = (data.ranking.contenderIds || [])
    .map((id) => data.players[id])
    .filter(Boolean)
    .slice(0, 10);

  return {
    champion,
    contenders,
    compactContenders: data.ranking.compactContenders ?? 4,
    tournamentTitle: data.tournament?.title || "Осенний марафон 2026",
  };
}

/** Полные тексты положений — из data/docs-content.js (официальные DOCX). */
const DOCS = {
  ...(window.FBI_DOCS || {}),
  winter2027: {
    title: "Положение: марафоны клуба «ВАДА» (Коммунарка)",
    html: `
      <p><strong>Организатор:</strong> Федерация Бильярдного Искусства (ФБИ)<br/>
      <strong>Площадка:</strong> Клуб «ВАДА», Коммунарка, Москва</p>
      <h4>График марафонов</h4>
      <ul>
        <li><strong>Зимний марафон 2027</strong> — февраль 2027 (ближайший цикл)</li>
        <li><strong>Весенний марафон 2027</strong> — апрель 2027</li>
        <li><strong>Летний марафон 2027</strong> — август 2027</li>
        <li><strong>Осенний марафон 2027</strong> — ноябрь 2027</li>
      </ul>
      <p>Марафоны проходят в первые месяцы сезонов. Формат: групповой этап с гибким графиком встреч и плей-офф на равных. Подробное Положение публикуется за 14 дней до старта регистрации каждого цикла.</p>
    `,
  },
};

function normalizeTelegram(handle) {
  if (!handle) return "";
  return handle.startsWith("@") ? handle : `@${handle}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getInitials(name) {
  return String(name || "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.replace(/[^A-Za-zА-Яа-яЁё]/g, "").charAt(0))
    .join("")
    .toUpperCase() || "?";
}

function formatPoints(points) {
  return new Intl.NumberFormat("ru-RU").format(points);
}

/* ---------- Lucide icons ---------- */
function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  refreshIcons();
});

/* ---------- VK links ---------- */
const vkMedia = document.getElementById("vkLinkMedia");
const vkContacts = document.getElementById("vkLinkContacts");
if (vkMedia) vkMedia.href = SITE_CONFIG.vkGroupUrl;
if (vkContacts) vkContacts.href = SITE_CONFIG.vkGroupUrl;

/* ---------- Header scroll ---------- */
const siteHeader = document.getElementById("siteHeader");

function updateHeaderState() {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

/* ---------- Mobile nav ---------- */
const burgerBtn = document.getElementById("burgerBtn");
const mobileNav = document.getElementById("mobileNav");

function closeMobileNav() {
  if (!mobileNav || !burgerBtn) return;
  mobileNav.hidden = true;
  burgerBtn.setAttribute("aria-expanded", "false");
}

function toggleMobileNav() {
  if (!mobileNav || !burgerBtn) return;
  const willOpen = mobileNav.hidden;
  mobileNav.hidden = !willOpen;
  burgerBtn.setAttribute("aria-expanded", String(willOpen));
}

if (burgerBtn) burgerBtn.addEventListener("click", toggleMobileNav);

if (mobileNav) {
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });
}

/* ---------- Clubs dropdown ---------- */
const clubsDrop = document.querySelector(".nav-drop");
if (clubsDrop) {
  const clubsToggle = clubsDrop.querySelector(".nav-drop__toggle");
  const setClubsOpen = (open) => {
    clubsDrop.classList.toggle("is-open", open);
    if (clubsToggle) clubsToggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  if (clubsToggle) {
    clubsToggle.addEventListener("click", (event) => {
      event.preventDefault();
      setClubsOpen(!clubsDrop.classList.contains("is-open"));
    });
  }

  document.addEventListener("click", (event) => {
    if (!clubsDrop.contains(event.target)) setClubsOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setClubsOpen(false);
  });

  clubsDrop.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setClubsOpen(false));
  });
}

/* ---------- Smooth anchors ---------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    closeMobileNav();
  });
});

/* ---------- Reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Tournaments from data/events-data.js ---------- */
function pillClass(status) {
  if (status === "live") return "pill pill-live";
  if (status === "past") return "pill pill-past";
  return "pill pill-soon";
}

function renderMarathonSchedule() {
  const root = document.getElementById("marathonSchedule");
  const events = window.FBI_EVENTS;
  if (!root || !events?.marathonSchedule?.length) return;

  const venue = events.venues?.vada;
  const clubPage = document.body.classList.contains("page-vada");
  const head = clubPage
    ? `<div class="section-kicker">Домашняя серия</div>
        <p>Ближайший зимний цикл — февраль&nbsp;2027</p>`
    : `<div class="section-kicker">Домашняя серия</div>
        <h3>Марафоны клуба «ВАДА»</h3>
        <p>${escapeHtml(venue?.full || "Коммунарка, Москва")} — сезонный график (кроме ближайшего зимнего цикла: февраль 2027)</p>`;

  root.innerHTML = `
    <div class="marathon-schedule__head">
      <div>
        ${head}
      </div>
    </div>
    <ol class="marathon-schedule__list">
      ${events.marathonSchedule
        .map(
          (item) => `
        <li class="marathon-schedule__item mist-glow">
          <span class="marathon-schedule__when">${escapeHtml(item.when)}</span>
          <span class="marathon-schedule__title">${escapeHtml(item.title)}</span>
        </li>`
        )
        .join("")}
    </ol>
  `;
}

function renderTournaments() {
  const grid = document.getElementById("tournamentsGrid");
  const events = window.FBI_EVENTS;
  if (!grid || !events?.tournaments?.length) return;

  grid.innerHTML = events.tournaments
    .map((t) => {
      const details = (t.details || [])
        .map(
          ([k, v]) =>
            `<li><span>${escapeHtml(k)}</span><span>${escapeHtml(v)}</span></li>`
        )
        .join("");
      const btnClass = t.cta === "gold" ? "btn btn-gold btn-sm" : "btn btn-gold-outline btn-sm";
      const featured = t.featured ? " t-card--featured" : "";
      const closed = t.closed ? " t-card--closed" : "";
      const highlight = t.highlight
        ? `<p class="t-highlight">${escapeHtml(t.highlight)}</p>`
        : "";
      const access = t.accessNote
        ? `<p class="t-access">${escapeHtml(t.accessNote)}</p>`
        : "";
      const ctaLabel = t.ctaLabel || "Читать Положение";
      return `
        <article class="glass-card t-card mist-glow reveal${featured}${closed}" data-status="${escapeHtml(t.status)}" data-series="${escapeHtml(t.series || "")}">
          <div>
            <div class="t-meta-top">
              <span class="${pillClass(t.status)}${t.closed ? " pill-closed" : ""}">${escapeHtml(t.pill || "")}</span>
              <span class="t-dates">${escapeHtml(t.dates || "")}</span>
            </div>
            <h3>${escapeHtml(t.title)}</h3>
            ${highlight}
            ${access}
            <p>${escapeHtml(t.description || "")}</p>
            <ul class="t-list">${details}</ul>
          </div>
          <button type="button" class="${btnClass}" data-open-doc="${escapeHtml(t.docId || "reglament")}">${escapeHtml(ctaLabel)}</button>
        </article>`;
    })
    .join("");

  grid.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("is-visible");
  });
  refreshIcons();
}

function initTournamentFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      document.querySelectorAll("#tournamentsGrid .t-card").forEach((card) => {
        card.style.display =
          filter === "all" || card.dataset.status === filter ? "flex" : "none";
      });
    });
  });
}

renderMarathonSchedule();
renderTournaments();
initTournamentFilters();

/* ---------- Copy email ---------- */
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("manager.ofd@gmail.com").then(() => {
      copyEmailBtn.textContent = "Скопировано!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Скопировать";
      }, 2000);
    });
  });
}

/* ---------- Modals ---------- */
function getOpenModal() {
  return document.querySelector(".modal-backdrop.is-open");
}

function openModal(id, options = {}) {
  const modal = document.getElementById(id);
  if (!modal) return;

  const current = getOpenModal();
  if (current && current !== modal) closeModal(current);

  modal.hidden = false;
  void modal.offsetWidth;
  modal.classList.add("is-open");
  document.body.classList.add("modal-open");
  closeMobileNav();

  if (id === "contactModal") {
    prepareContactForm(options.role || "player");
  }
}

function closeModal(modalOrId) {
  const modal =
    typeof modalOrId === "string"
      ? document.getElementById(modalOrId)
      : modalOrId;
  if (!modal) return;

  modal.classList.remove("is-open");
  document.body.classList.remove("modal-open");

  const onEnd = () => {
    modal.hidden = true;
    modal.removeEventListener("transitionend", onEnd);
  };
  modal.addEventListener("transitionend", onEnd);
  setTimeout(() => {
    if (!modal.classList.contains("is-open")) modal.hidden = true;
  }, 350);
}

function openDocModal(key) {
  const doc = DOCS[key];
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  if (!doc || !titleEl || !bodyEl) return;
  titleEl.textContent = doc.title;
  bodyEl.innerHTML = doc.html;
  openModal("docModal");
}

document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-open-doc]");
  if (!btn) return;
  openDocModal(btn.getAttribute("data-open-doc"));
});

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-open-modal");
    const role = btn.getAttribute("data-role") || undefined;
    openModal(id, { role });
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const open = getOpenModal();
    if (open) closeModal(open);
  });
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal(backdrop);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const open = getOpenModal();
    if (open) closeModal(open);
  }
});

/* ---------- Contact form ---------- */
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");
const formError = document.getElementById("formError");

function prepareContactForm(role) {
  if (!contactForm || !formSuccess) return;

  contactForm.hidden = false;
  formSuccess.hidden = true;
  if (formError) {
    formError.hidden = true;
    formError.textContent = "";
  }

  contactForm.reset();
  contactForm.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });

  const resolved =
    role === "club" || role === "general" ? role : "player";
  const radio = contactForm.querySelector(
    `input[name="role"][value="${resolved}"]`
  );
  if (radio) radio.checked = true;
}

function validateContactForm(form) {
  const name = form.name.value.trim();
  const contact = form.contact.value.trim();
  let ok = true;

  form.name.classList.toggle("is-invalid", !name);
  form.contact.classList.toggle("is-invalid", !contact);

  if (!name || !contact) {
    ok = false;
    if (formError) {
      formError.hidden = false;
      formError.textContent = "Заполните имя и контакт для связи.";
    }
  } else if (formError) {
    formError.hidden = true;
    formError.textContent = "";
  }

  return ok;
}

async function submitContact(payload) {
  if (!SITE_CONFIG.webhookUrl) {
    console.info("[ФБИ] Обращение (webhook не задан):", payload);
    console.info(
      "[ФБИ] Связь:",
      normalizeTelegram(SITE_CONFIG.telegramHandle)
    );
    return { ok: true };
  }

  const res = await fetch(SITE_CONFIG.webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(`Webhook error: ${res.status}`);
  return { ok: true };
}

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateContactForm(contactForm)) return;

    const role =
      (contactForm.querySelector('input[name="role"]:checked') || {}).value ||
      "player";

    const payload = {
      role,
      name: contactForm.name.value.trim(),
      contact: contactForm.contact.value.trim(),
      comment: contactForm.comment.value.trim(),
      telegramHandle: normalizeTelegram(SITE_CONFIG.telegramHandle),
      submittedAt: new Date().toISOString(),
      page: window.location.href,
    };

    const submitBtn = contactForm.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Отправка…";
    }

    try {
      await submitContact(payload);
      contactForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    } catch (err) {
      console.error(err);
      if (formError) {
        formError.hidden = false;
        formError.textContent =
          "Не удалось отправить. Напишите на manager.ofd@gmail.com";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Отправить";
      }
    }
  });
}

/* =========================================================
   UFC Ranking widget
   ========================================================= */
function buildAvatarHtml(player) {
  const initials = escapeHtml(getInitials(player.name));
  const inner = player.photo
    ? `<img class="rank-row__avatar" src="${escapeHtml(player.photo)}" alt="" width="80" height="80" loading="lazy" data-initials="${initials}" />`
    : `<span class="rank-row__avatar rank-row__avatar--placeholder" aria-hidden="true">${initials}</span>`;
  return `<span class="rank-row__avatar-frame">${inner}</span>`;
}

function bindAvatarFallbacks(root) {
  root.querySelectorAll("img.rank-row__avatar[data-initials]").forEach((img) => {
    img.addEventListener("error", () => {
      const placeholder = document.createElement("span");
      placeholder.className = "rank-row__avatar rank-row__avatar--placeholder";
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.textContent = img.getAttribute("data-initials") || "?";
      img.replaceWith(placeholder);
    });
  });
}

function buildRankRow({ player, placeHtml, isChampion, collapsed }) {
  const meta = [player.stage || player.title, player.club || player.city]
    .filter(Boolean)
    .join(" · ");
  const classes = [
    "rank-row",
    "mist-glow",
    isChampion ? "is-champion" : "",
    collapsed ? "is-collapsed" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const href = `player.html?id=${encodeURIComponent(player.id || "")}`;

  return `
    <a class="${classes}" href="${href}" data-rank-extra="${collapsed ? "true" : "false"}" aria-label="Карточка игрока ${escapeHtml(player.fullName || player.name)}">
      <div class="rank-row__place">${placeHtml}</div>
      ${buildAvatarHtml(player)}
      <div class="rank-row__body">
        <div class="rank-row__info">
          <div class="rank-row__name">${escapeHtml(player.name)}</div>
          <div class="rank-row__meta">${escapeHtml(meta)}</div>
        </div>
        <div class="rank-row__points">${formatPoints(player.points)}</div>
      </div>
    </a>
  `;
}

function renderRanking() {
  const list = document.getElementById("rankingList");
  const toggle = document.getElementById("rankingToggle");
  const bundle = getRankingBundle();
  if (!list || !bundle?.champion) return;

  // Название турнира в виджете рейтинга намеренно не выводим
  const expanded = list.dataset.expanded === "true";
  const compact = bundle.compactContenders;

  const championHtml = buildRankRow({
    player: bundle.champion,
    placeHtml: `<span class="champion-badge">C</span><span class="rank-row__place-label">Чемпион</span>`,
    isChampion: true,
    collapsed: false,
  });

  const contenderHtml = bundle.contenders
    .map((player, index) =>
      buildRankRow({
        player,
        placeHtml: `№&nbsp;${player.contenderRank || index + 1}`,
        isChampion: false,
        collapsed: !expanded && index >= compact,
      })
    )
    .join("");

  list.innerHTML = championHtml + contenderHtml;
  bindAvatarFallbacks(list);

  if (toggle) {
    const label = toggle.querySelector(".ranking-toggle__label");
    toggle.setAttribute("aria-expanded", String(expanded));
    if (label) {
      label.textContent = expanded ? "Свернуть" : "Весь рейтинг";
    }
    refreshIcons();
  }
}

function initRankingWidget() {
  const list = document.getElementById("rankingList");
  const toggle = document.getElementById("rankingToggle");
  if (!list || !toggle) return;

  list.dataset.expanded = "false";
  renderRanking();

  toggle.addEventListener("click", () => {
    const next = list.dataset.expanded !== "true";
    list.dataset.expanded = String(next);

    list.querySelectorAll('[data-rank-extra="true"]').forEach((row) => {
      row.classList.toggle("is-collapsed", !next);
    });

    toggle.setAttribute("aria-expanded", String(next));
    const label = toggle.querySelector(".ranking-toggle__label");
    if (label) label.textContent = next ? "Свернуть" : "Весь рейтинг";
    refreshIcons();
  });
}

initRankingWidget();

/* =========================================================
   Starfield — мерцание + редкие падающие звёзды
   ========================================================= */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let shooting = [];
  let rafId = 0;
  let running = false;
  let lastTs = 0;
  let nextShootAt = 0;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedStars();
  }

  function seedStars() {
    const density = Math.floor((width * height) / 7000);
    const count = Math.max(110, Math.min(280, density));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: rand(0.45, 1.85),
      base: rand(0.35, 0.95),
      amp: rand(0.2, 0.6),
      speed: rand(0.7, 2.4),
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function spawnShooting(now) {
    const fromLeft = Math.random() > 0.35;
    const startX = fromLeft ? rand(-40, width * 0.55) : rand(width * 0.35, width + 40);
    const startY = rand(-20, height * 0.35);
    const angle = fromLeft ? rand(0.25, 0.55) : rand(Math.PI - 0.55, Math.PI - 0.25);
    const speed = rand(420, 680);
    shooting.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: rand(0.55, 1.05),
      len: rand(55, 110),
    });
    nextShootAt = now + rand(3200, 7000);
  }

  function draw(ts) {
    if (!running) return;
    const now = ts || performance.now();
    const dt = Math.min(0.05, (now - (lastTs || now)) / 1000);
    lastTs = now;

    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
      const twinkle =
        star.base +
        Math.sin(now * 0.001 * star.speed + star.phase) * star.amp;
      const alpha = Math.max(0.12, Math.min(1, twinkle));
      ctx.beginPath();
      /* Холодновато-белые звёзды ночного неба (не «золото на сукне») */
      ctx.fillStyle = `rgba(245, 244, 238, ${alpha})`;
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();

      if (alpha > 0.75 && star.r > 1.1) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(220, 230, 255, ${alpha * 0.28})`;
        ctx.arc(star.x, star.y, star.r * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (!nextShootAt) nextShootAt = now + rand(2500, 4500);
    if (now >= nextShootAt) spawnShooting(now);

    shooting = shooting.filter((s) => s.life < s.maxLife);
    for (const s of shooting) {
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const t = s.life / s.maxLife;
      const fade = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
      const alpha = Math.max(0, fade);

      const nx = s.vx / Math.hypot(s.vx, s.vy);
      const ny = s.vy / Math.hypot(s.vx, s.vy);
      const tailX = s.x - nx * s.len;
      const tailY = s.y - ny * s.len;

      const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
      grad.addColorStop(0, "rgba(255, 248, 230, 0)");
      grad.addColorStop(0.55, `rgba(197, 160, 89, ${alpha * 0.35})`);
      grad.addColorStop(1, `rgba(255, 255, 255, ${alpha})`);

      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.25;
      ctx.lineCap = "round";
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();

      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.arc(s.x, s.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(draw);
  }

  function start() {
    if (running || prefersReduced) return;
    running = true;
    lastTs = 0;
    rafId = requestAnimationFrame(draw);
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  resize();

  if (prefersReduced) {
    // Статичный кадр без анимации
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 248, 230, ${star.base})`;
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  start();

  window.addEventListener("resize", resize, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
}

initStarfield();

function initReviewCards() {
  var cards = document.querySelectorAll(".review-card");
  if (!cards.length) return;

  Array.prototype.forEach.call(cards, function (card) {
    var toggle = card.querySelector(".review-card__toggle");
    var cue = card.querySelector(".review-card__cue");
    var extra = card.querySelector(".review-card__extra");
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      var open = card.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (cue) cue.textContent = open ? "Свернуть" : "Читать полностью";
      if (extra) extra.hidden = !open;
    });
  });
}

initReviewCards();
