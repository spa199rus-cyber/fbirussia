/**
 * ФБИ — интерактив лендинга
 * Все редактируемые параметры турнира и заявок — в SITE_CONFIG ниже.
 */

const SITE_CONFIG = {
  // Ник организатора для прямой связи (без @ или с @ — оба варианта ок)
  telegramHandle: "@fbi_organizer",

  // Опционально: URL Google Apps Script / Telegram-бота для приёма заявок.
  // Оставьте пустой строкой, если webhook ещё не подключён — форма покажет успех локально.
  webhookUrl: "",

  // Параметры ближайшего турнира (для подписей в заявках и логов)
  tournament: {
    label: "Кубок скорости ФБИ — 20 число",
    venue: "БК «Sivakov Brothers», Малаховка",
    discipline: "Свободная пирамида на время",
    // TODO: уточнить старт у организатора
    startHint: "20 числа • 19:00",
  },
};

/* ---------- Helpers ---------- */
function normalizeTelegram(handle) {
  if (!handle) return "";
  return handle.startsWith("@") ? handle : `@${handle}`;
}

/* ---------- Header scroll state ---------- */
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

if (burgerBtn) {
  burgerBtn.addEventListener("click", toggleMobileNav);
}

if (mobileNav) {
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });
}

/* ---------- Smooth anchor scroll (native + header offset via CSS) ---------- */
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

/* ---------- Reveal on scroll ---------- */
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

/* ---------- Modals ---------- */
const backdropNodes = document.querySelectorAll(".modal-backdrop");

function getOpenModal() {
  return document.querySelector(".modal-backdrop.is-open");
}

function openModal(id, options = {}) {
  const modal = document.getElementById(id);
  if (!modal) return;

  // Close any other open modal first
  const current = getOpenModal();
  if (current && current !== modal) closeModal(current);

  modal.hidden = false;
  // Force reflow so transition runs
  void modal.offsetWidth;
  modal.classList.add("is-open");
  document.body.classList.add("modal-open");
  closeMobileNav();

  if (id === "registerModal") {
    prepareRegisterForm(options.role || "player");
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
  // Fallback if transitionend doesn't fire
  setTimeout(() => {
    if (!modal.classList.contains("is-open")) modal.hidden = true;
  }, 350);
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-open-modal");
    const role = btn.getAttribute("data-role") || undefined;
    // If button also closes current modal (e.g. CTA inside rules)
    if (btn.hasAttribute("data-close-modal")) {
      const open = getOpenModal();
      if (open) closeModal(open);
      // Slight delay so close/open don't fight
      setTimeout(() => openModal(id, { role }), 120);
      return;
    }
    openModal(id, { role });
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  if (btn.hasAttribute("data-open-modal")) return; // handled above
  btn.addEventListener("click", () => {
    const open = getOpenModal();
    if (open) closeModal(open);
  });
});

backdropNodes.forEach((backdrop) => {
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

/* ---------- Register form ---------- */
const registerForm = document.getElementById("registerForm");
const formSuccess = document.getElementById("formSuccess");
const formError = document.getElementById("formError");
const waitlistOption = document.getElementById("waitlistOption");

function prepareRegisterForm(role) {
  if (!registerForm || !formSuccess) return;

  registerForm.hidden = false;
  formSuccess.hidden = true;
  if (formError) {
    formError.hidden = true;
    formError.textContent = "";
  }

  registerForm.reset();
  registerForm.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });

  const resolved = role === "club" || role === "waitlist" ? role : "player";

  if (waitlistOption) {
    waitlistOption.classList.toggle("is-shown", resolved === "waitlist");
  }

  const radio = registerForm.querySelector(`input[name="role"][value="${resolved}"]`);
  if (radio) radio.checked = true;
}

function validateRegisterForm(form) {
  const name = form.name.value.trim();
  const contact = form.contact.value.trim();
  let ok = true;

  form.name.classList.toggle("is-invalid", !name);
  form.contact.classList.toggle("is-invalid", !contact);

  if (!name || !contact) {
    ok = false;
    if (formError) {
      formError.hidden = false;
      formError.textContent = "Заполните имя и контакт — так организатор сможет подтвердить место.";
    }
  } else if (formError) {
    formError.hidden = true;
    formError.textContent = "";
  }

  return ok;
}

async function submitRegistration(payload) {
  if (!SITE_CONFIG.webhookUrl) {
    // Локальный режим: заявка «принята», данные в консоли для отладки
    console.info("[ФБИ] Заявка (webhook не задан):", payload);
    console.info(
      "[ФБИ] Связь с организатором:",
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

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateRegisterForm(registerForm)) return;

    const role =
      (registerForm.querySelector('input[name="role"]:checked') || {}).value ||
      "player";

    const payload = {
      role,
      name: registerForm.name.value.trim(),
      contact: registerForm.contact.value.trim(),
      comment: registerForm.comment.value.trim(),
      tournament: SITE_CONFIG.tournament,
      telegramHandle: normalizeTelegram(SITE_CONFIG.telegramHandle),
      submittedAt: new Date().toISOString(),
      page: window.location.href,
    };

    const submitBtn = registerForm.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Отправка…";
    }

    try {
      await submitRegistration(payload);
      registerForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    } catch (err) {
      console.error(err);
      if (formError) {
        formError.hidden = false;
        formError.textContent =
          "Не удалось отправить заявку. Напишите организатору напрямую в Telegram: " +
          normalizeTelegram(SITE_CONFIG.telegramHandle);
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Отправить заявку";
      }
    }
  });
}
