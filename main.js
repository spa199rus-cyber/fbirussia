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

const DOCS = {
  reglament: {
    title: "Единый спортивный регламент ФБИ (Версия 1.4)",
    html: `
      <h4>1. Общие положения и цели</h4>
      <p><strong>1.1.</strong> Настоящий Единый спортивный регламент устанавливает базовые правила, порядок судейства, дисциплинарные нормы и принципы формирования рейтингов на всех любительских турнирах, проводимых под эгидой Федерации Бильярдного Искусства (ФБИ) при информационном и трансляционном сопровождении профильного спортивного канала «1 стол».</p>
      <p><strong>1.2.</strong> Конкретные параметры каждого отдельного соревнования (название, место проведения, сроки, размер оргвзноса, призовой фонд, дисциплина, система проведения и дистанция встреч) утверждаются Оргкомитетом в отдельном Положении о турнире (Приложении).</p>
      <p><strong>1.3.</strong> Цели деятельности ФБИ: развитие и популяризация русского бильярда, повышение спортивного мастерства любителей, формирование прозрачной рейтинговой системы и пропаганда здорового образа жизни.</p>

      <h4>2. Участники, допуск и регистрация</h4>
      <p><strong>2.1.</strong> К участию в турнирах ФБИ допускаются любители русского бильярда без возрастных ограничений, подтвердившие заявку в официальном Telegram-канале/чате ФБИ или клуба-партнёра и своевременно оплатившие организационный взнос.</p>
      <p><strong>2.2.</strong> Профессиональные спортсмены (МС, МСМК, ЗМС) допускаются к участию только по специальному решению Оргкомитета с установкой индивидуального гандикапа (форы) или в отдельных категориях.</p>
      <p><strong>2.3.</strong> Оплата организационного взноса является полным и безоговорочным акцептом условий настоящего Регламента и Положения о конкретном турнире. При отказе игрока после утверждения сетки и жеребьёвки взнос не возвращается.</p>
      <p><strong>2.4. Медиаправа:</strong> Принимая участие в турнирах ФБИ, игрок даёт безусловное согласие на фото- и видеосъёмку матчей со своим участием, проведение прямых трансляций, публикацию видеоматериалов и использование своего изображения на ресурсах ФБИ и канала «1 стол».</p>
      <p><strong>2.5. Внешний вид:</strong> Одежда участников должна быть чистой и опрятной. На финальных матчах Оргкомитет вправе установить особый дресс-код, о чём сообщается в Положении о турнире.</p>

      <h4>3. Оборудование, правила игр и форматы</h4>
      <p><strong>3.1.</strong> Игры проводятся на 12-футовых столах для русского бильярда в соответствии с официальными правилами ФБСР, если иное не установлено Положением о конкретном турнире.</p>
      <p><strong>3.2.</strong> Турниры ФБИ могут проводиться по различным дисциплинам (Свободная, Московская, Сибирская пирамида, «Колхоз» и др.) и по любым спортивным системам. Конкретная схема и дистанция фиксируются в Положении о турнире.</p>

      <h4>4. Судейство, фиксация счёта и дисциплина</h4>
      <p><strong>4.1.</strong> Применяется принцип солидарного судейства либо судейство назначенными арбитрами ФБИ. Итоговый счёт направляется организаторам сразу после окончания матча.</p>
      <p><strong>4.2. Опоздания и неявки:</strong> допустимое время ожидания — 20 минут. При опоздании свыше 20 минут без предупреждения минимум за 3 часа засчитывается техническое поражение. При систематических срывах Оргкомитет вправе дисквалифицировать игрока без возврата взноса.</p>

      <h4>5. Финансовые условия</h4>
      <p><strong>5.1.</strong> Порядок оплаты игрового времени и скидка клуба фиксируются в Положении о турнире.</p>
      <p><strong>5.2. Целевое назначение взносов:</strong> средства направляются на формирование призового фонда соревнований, изготовление наградной атрибутики (кубки, медали, грамоты), судейское и техническое обеспечение матчей, а также на развитие и популяризацию русского бильярда под эгидой ФБИ.</p>
    `,
  },
  championsLeague: {
    title: "«Лига чемпионов» — закрытый формат (Малаховка)",
    html: `
      <p><strong>Статус:</strong> закрытое клубное мероприятие только для игроков клуба «Sivakov Brothers».<br/>
      <strong>Площадка:</strong> Быковское ш., 48/4, п.г.т. Малаховка, 2 этаж<br/>
      <strong>Дата:</strong> 20 декабря 2026 г.</p>
      <h4>Как попасть в состав</h4>
      <p>Открытая внешняя регистрация не проводится. Если вы активный клиент клуба «Sivakov Brothers», обратитесь к управляющему клуба — она поможет с регистрацией и добавит вас в закрытый состав турнира. Состав формируется в отдельной Telegram-группе: проверенных участников добавляет только администратор.</p>
      <h4>Параметры турнира</h4>
      <ul>
        <li><strong>Дисциплина:</strong> Свободная пирамида</li>
        <li><strong>Формат:</strong> 75 / 90 мин, лимит 60 секунд на удар</li>
        <li><strong>Оргвзнос:</strong> 5 000 ₽</li>
        <li><strong>Призовой фонд (топ-3):</strong> 10 000 / 7 000 / 5 000 ₽</li>
      </ul>
      <p>Медиасопровождение — проект «1 стол».</p>
    `,
  },
  autumn2026: {
    title: "Положение о турнире «Осенний марафон 2026»",
    html: `
      <p><strong>Организаторы:</strong> Единая Лига & Федерация Бильярдного Искусства (ФБИ)<br/>
      <strong>Место проведения:</strong> Клуб «ВАДА», Коммунарка, Москва<br/>
      <strong>Статус:</strong> Турнир полностью завершён (финал — 28 ноября 2026 г.)</p>

      <h4>1. Сроки и этапы проведения</h4>
      <ul>
        <li>Регистрация и публикация Положения: до 26 октября 2026 г.</li>
        <li>Оплата турнирного взноса (4 000 ₽) и фиксация состава: до 30 октября 2026 г.</li>
        <li>Турнирные матчи по договорённости в клубе «ВАДА»: с 30 октября по 25 ноября 2026 г.</li>
        <li>Финальный шоу-день и церемония награждения: 28 ноября 2026 г. (суббота).</li>
      </ul>

      <h4>2. Условия участия и оплата столов</h4>
      <p>Оплата организационного взноса означает полное и безоговорочное согласие участника со всеми условиями Положения (реквизиты для оплаты публикуются в официальной Telegram-группе клуба «ВАДА»). Аренду стола оплачивает проигравший в матче; клуб «ВАДА» предоставляет участникам скидку 20% на аренду столов и на час разминки перед встречей.</p>
      <p>Принимая участие в турнире, игрок даёт согласие на фото- и видеосъёмку матчей и публикацию материалов на ресурсах организаторов, клуба «ВАДА» и медиапроекта «1 стол».</p>

      <h4>3. Система проведения и сквозной рейтинг (1–8)</h4>
      <ul>
        <li><strong>Дисциплины:</strong> первая партия — Московская пирамида; далее по договорённости (Московская или Свободная пирамида), при разногласиях — жребий.</li>
        <li><strong>Гандикап (фора):</strong> действует только на групповом этапе; в плей-офф матчи играются на равных.</li>
        <li><strong>Очки:</strong> за каждую выигранную партию начисляется 1 очко (2:0 → 2 и 0; 2:1 → 2 и 1).</li>
        <li><strong>Дистанция:</strong> группы, 1/4 и 1/2 финала — до 2-х побед; финальные матчи — до 3-х побед.</li>
        <li><strong>Посев в плей-офф (ТОП-8):</strong> место в группе не даёт автоматического преимущества. Все 8 вышедших игроков ранжируются в единой сквозной таблице (пары 1–8, 2–7, 3–6, 4–5) по: 1) очкам, 2) разнице встреч, 3) разнице партий, 4) разнице шаров, 5) личной встрече.</li>
      </ul>

      <h4>4. Призовой фонд и награждение</h4>
      <ul>
        <li><strong>1 место:</strong> 8 000 ₽ + стеклянная награда-статуэтка и грамота.</li>
        <li><strong>2 место:</strong> 5 000 ₽ + стеклянная награда-статуэтка и грамота.</li>
        <li><strong>3 место:</strong> 4 000 ₽ + стеклянная награда-статуэтка и грамота.</li>
        <li><strong>Гарантия призов:</strong> все участники получают памятные медали и официальные грамоты Федерации.</li>
      </ul>
    `,
  },
  oneday: {
    title: "Положение: «Кубок одного дня» (Анонс • Блиц)",
    html: `
      <p><strong>Организатор:</strong> Федерация Бильярдного Искусства (ФБИ)<br/>
      <strong>Статус:</strong> Формирование списка участников (лимит — 16 игроков)</p>
      <h4>Основные параметры</h4>
      <ul>
        <li><strong>Дисциплина:</strong> Свободная пирамида 75 мин.</li>
        <li><strong>Система проведения:</strong> олимпийская сетка до 2-х поражений.</li>
        <li><strong>Оборудование:</strong> 12-футовые столы, базовые правила ФБСР и Единый спортивный регламент ФБИ (v1.4).</li>
        <li><strong>Медиасопровождение:</strong> прямой эфир и видеообзор от проекта «1 стол».</li>
      </ul>
      <p>Точная дата, площадка и размер оргвзноса публикуются в официальном Telegram-чате при закрытии набора.</p>
    `,
  },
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
  root.innerHTML = `
    <div class="marathon-schedule__head">
      <div>
        <div class="section-kicker">Домашняя серия</div>
        <h3>Марафоны клуба «ВАДА»</h3>
        <p>${escapeHtml(venue?.full || "Коммунарка, Москва")} — сезонный график (кроме ближайшего зимнего цикла: февраль 2027)</p>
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
  if (!doc) return;
  document.getElementById("modalTitle").textContent = doc.title;
  document.getElementById("modalBody").innerHTML = doc.html;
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
  if (player.photo) {
    return `<img class="rank-row__avatar" src="${escapeHtml(player.photo)}" alt="" width="40" height="40" loading="lazy" data-initials="${initials}" />`;
  }
  return `<div class="rank-row__avatar rank-row__avatar--placeholder" aria-hidden="true">${initials}</div>`;
}

function bindAvatarFallbacks(root) {
  root.querySelectorAll("img.rank-row__avatar[data-initials]").forEach((img) => {
    img.addEventListener("error", () => {
      const placeholder = document.createElement("div");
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
      <div class="rank-row__info">
        <div class="rank-row__name">${escapeHtml(player.name)}</div>
        <div class="rank-row__meta">${escapeHtml(meta)}</div>
      </div>
      <div class="rank-row__points">${formatPoints(player.points)}</div>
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
