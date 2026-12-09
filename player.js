/**
 * Карточка игрока: ?id=alekseev
 */

function qs(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatPoints(points) {
  return new Intl.NumberFormat("ru-RU").format(points ?? 0);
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

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

/* ---------- Starfield (lightweight copy for player page) ---------- */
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

  const rand = (min, max) => min + Math.random() * (max - min);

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
        star.base + Math.sin(now * 0.001 * star.speed + star.phase) * star.amp;
      const alpha = Math.max(0.12, Math.min(1, twinkle));
      ctx.beginPath();
      ctx.fillStyle = `rgba(245, 244, 238, ${alpha})`;
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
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
      const hyp = Math.hypot(s.vx, s.vy) || 1;
      const nx = s.vx / hyp;
      const ny = s.vy / hyp;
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
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(245, 244, 238, ${star.base})`;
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

function renderNotFound(root, id) {
  root.innerHTML = `
    <section class="player-card glass-card mist-glow">
      <h1>Игрок не найден</h1>
      <p class="player-sub">Нет карточки с id «${escapeHtml(id || "")}».</p>
      <a class="btn btn-gold mist-glow" href="index.html#ranking">Вернуться к рейтингу</a>
    </section>
  `;
  refreshIcons();
}

function renderPlayer(root, data, player) {
  const tournament = data.tournament || {};
  const isChampion = player.role === "champion" || player.place === 1;
  const rankLabel = isChampion
    ? "Чемпион"
    : `№ ${player.contenderRank ?? player.place - 1}`;
  const initials = escapeHtml(getInitials(player.name));
  const photo = player.photo
    ? `<img class="player-photo" src="${escapeHtml(player.photo)}" alt="${escapeHtml(player.fullName)}" width="720" height="960" />`
    : `<div class="player-photo player-photo--placeholder" aria-hidden="true">${initials}</div>`;

  const matches = (player.matches || [])
    .map((m) => {
      const resultClass = m.result === "W" ? "is-win" : "is-loss";
      const resultText = m.result === "W" ? "Победа" : "Поражение";
      const frames = (m.frames || []).length
        ? `<span class="match-frames">Партии: ${escapeHtml(m.frames.join(" · "))}</span>`
        : "";
      // score из Excel часто от лица «игрока 1» — показываем только текстовую пометку плей-офф
      const note =
        m.score && !/^\d+\s*:\s*\d+$/.test(String(m.score).trim())
          ? ` · ${escapeHtml(m.score)}`
          : "";
      return `
        <li class="match-row ${resultClass}">
          <div class="match-row__stage">${escapeHtml(m.stage)} <span>${escapeHtml(m.code || "")}</span></div>
          <div class="match-row__opp">vs ${escapeHtml(m.opponent)}</div>
          <div class="match-row__result">${resultText}${note}</div>
          ${frames}
        </li>
      `;
    })
    .join("");

  document.title = `${player.fullName} — рейтинг ФБИ`;

  root.innerHTML = `
    <nav class="player-breadcrumb">
      <a href="index.html#ranking"><i data-lucide="arrow-left"></i> Рейтинг</a>
      <span>/</span>
      <span>${escapeHtml(player.name)}</span>
    </nav>

    <section class="player-layout">
      <figure class="player-media mist-glow">
        ${photo}
      </figure>

      <div class="player-info">
        <div class="player-badges">
          <span class="player-badge ${isChampion ? "is-champ" : ""}">${escapeHtml(rankLabel)}</span>
          <span class="player-badge">${escapeHtml(player.stage || "")}</span>
        </div>
        <h1>${escapeHtml(player.fullName)}</h1>
        <p class="player-sub">${escapeHtml(player.club || "")} · ${escapeHtml(player.discipline || tournament.discipline || "")}</p>

        <div class="player-stats-grid">
          <article class="player-stat mist-glow">
            <div class="player-stat__value">${formatPoints(player.points)}</div>
            <div class="player-stat__label">Очки рейтинга</div>
          </article>
          <article class="player-stat mist-glow">
            <div class="player-stat__value">${player.wins ?? 0}:${player.losses ?? 0}</div>
            <div class="player-stat__label">Победы / поражения</div>
          </article>
          <article class="player-stat mist-glow">
            <div class="player-stat__value">${player.framesWon ?? 0}</div>
            <div class="player-stat__label">Выиграно партий</div>
          </article>
          <article class="player-stat mist-glow">
            <div class="player-stat__value">${player.balls ?? 0}</div>
            <div class="player-stat__label">Забито шаров</div>
          </article>
          <article class="player-stat mist-glow">
            <div class="player-stat__value">${player.ballDiff > 0 ? "+" : ""}${player.ballDiff ?? 0}</div>
            <div class="player-stat__label">Разница шаров</div>
          </article>
          <article class="player-stat mist-glow">
            <div class="player-stat__value">${player.basePoints ?? 0}+${player.bonusPoints ?? 0}</div>
            <div class="player-stat__label">База + бонус</div>
          </article>
        </div>

        <section class="player-tournament glass-card">
          <div class="section-kicker">Турнир</div>
          <h2>${escapeHtml(tournament.title || "Турнир ФБИ")}</h2>
          <p>${escapeHtml(tournament.venue || "")}</p>
          <ul class="player-tournament-meta">
            <li><span>Группа</span><span>${escapeHtml(player.group || "—")}</span></li>
            <li><span>Итог</span><span>${escapeHtml(player.stage || "—")}</span></li>
            <li><span>Место в таблице</span><span>${player.place ?? "—"}</span></li>
            <li><span>Матчей</span><span>${player.matchesPlayed ?? 0}</span></li>
          </ul>
        </section>

        <section class="player-matches">
          <div class="section-kicker">Протокол матчей</div>
          <h2>Результаты</h2>
          <ul class="match-list">
            ${matches || "<li class='match-row'>Матчи не найдены</li>"}
          </ul>
        </section>

        <section class="player-summary glass-card">
          <div class="section-kicker">Сводка</div>
          <h2>По всем турнирам ФБИ</h2>
          <p>
            На текущий момент в базе один завершённый турнир —
            «${escapeHtml(tournament.title || "Осенний марафон 2026")}».
            Итоговый рейтинг игрока: <strong>${formatPoints(player.points)}</strong> очков
            (${escapeHtml(rankLabel)}).
          </p>
        </section>
      </div>
    </section>
  `;

  refreshIcons();
}

function initPlayerPage() {
  const root = document.getElementById("playerRoot");
  const data = window.FBI_RANKING;
  if (!root) return;

  if (!data || !data.players) {
    root.innerHTML = `<p class="player-loading">Не загружены данные рейтинга (data/ranking-data.js).</p>`;
    return;
  }

  const id = (qs("id") || "").trim().toLowerCase();
  const player = data.players[id];
  if (!player) {
    renderNotFound(root, id);
    return;
  }

  renderPlayer(root, data, player);
}

const siteHeader = document.getElementById("siteHeader");
function updateHeaderState() {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}
updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

const burgerBtn = document.getElementById("burgerBtn");
const mobileNav = document.getElementById("mobileNav");

function closeMobileNav() {
  if (!mobileNav || !burgerBtn) return;
  mobileNav.hidden = true;
  burgerBtn.setAttribute("aria-expanded", "false");
}

if (burgerBtn && mobileNav) {
  burgerBtn.addEventListener("click", () => {
    const willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    burgerBtn.setAttribute("aria-expanded", String(willOpen));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });
}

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
}

document.addEventListener("DOMContentLoaded", () => {
  refreshIcons();
  initPlayerPage();
  initStarfield();
});
