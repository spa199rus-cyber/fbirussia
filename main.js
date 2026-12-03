/**
 * ФБИ — официальный портал
 */

const SITE_CONFIG = {
  telegramHandle: "@fbi_organizer",
  webhookUrl: "",
  vkGroupUrl: "https://vk.com",
};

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
  autumn2026: {
    title: "Положение о турнире «Осенний марафон 2026»",
    html: `
      <p><strong>Организаторы:</strong> Единая Лига & Федерация Бильярдного Искусства (ФБИ)<br/>
      <strong>Место проведения:</strong> Клуб «ВАДА» (г. Москва)</p>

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
    title: "Положение: «Зимний марафон 2027» (Анонс)",
    html: `
      <p><strong>Организатор:</strong> Федерация Бильярдного Искусства (ФБИ)<br/>
      <strong>Сроки:</strong> Зима 2027 г.</p>
      <p>Продолжение рейтинговой серии любительских марафонов ФБИ. Формат: групповой этап с гибким графиком встреч и финальный этап плей-офф на равных. Подробное Приложение будет опубликовано за 14 дней до старта регистрации.</p>
    `,
  },
  summer2026: {
    title: "Архив: «Летний кубок открытия 2026»",
    html: `
      <p><strong>Статус:</strong> Турнир завершён<br/>
      <strong>Место проведения:</strong> Клуб «ВАДА», г. Москва</p>
      <p>Турнир проведён на 12-футовых столах по дисциплине «Московская пирамида» с солидарным судейством. Победители и призёры награждены кубками и грамотами Федерации Бильярдного Искусства.</p>
    `,
  },
};

function normalizeTelegram(handle) {
  if (!handle) return "";
  return handle.startsWith("@") ? handle : `@${handle}`;
}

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

/* ---------- Tournament filters ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
const tCards = document.querySelectorAll(".t-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    tCards.forEach((card) => {
      card.style.display =
        filter === "all" || card.dataset.status === filter ? "flex" : "none";
    });
  });
});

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

document.querySelectorAll("[data-open-doc]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openDocModal(btn.getAttribute("data-open-doc"));
  });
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
