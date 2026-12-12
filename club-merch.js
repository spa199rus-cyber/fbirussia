/**
 * Фирменный мерч клуба — одна логика витрины и заявки
 * на страницах Sivakov Brothers и VADA.
 */
(function () {
  var CATALOG = {
    bomber: {
      title: "Бомбер",
      price: "12\u00a0500\u00a0₽",
      sizes: ["S", "M", "L", "XL", "XXL"],
      one: false,
    },
    cap: {
      title: "Бейсболка",
      price: "3\u00a0200\u00a0₽",
      sizes: ["Универсальный (регулируемый)"],
      one: true,
    },
    polo: {
      title: "Футболка поло",
      price: "4\u00a0800\u00a0₽",
      sizes: ["S", "M", "L", "XL", "XXL"],
      one: false,
    },
  };

  function init() {
    var root = document.getElementById("merch");
    var modal = document.getElementById("clubMerchModal");
    if (!root || !modal || root.getAttribute("data-merch-ready") === "1") return;
    root.setAttribute("data-merch-ready", "1");

    var dialog = modal.querySelector(".club-merch-modal__dialog");
    var form = document.getElementById("clubMerchForm");
    var clubEl = document.getElementById("clubMerchModalClub");
    var titleEl = document.getElementById("clubMerchModalTitle");
    var textEl = document.getElementById("clubMerchModalText");
    var priceEl = document.getElementById("clubMerchModalPrice");
    var sizesEl = document.getElementById("clubMerchModalSizes");
    var modalImg = document.getElementById("clubMerchModalImg");
    var errorEl = document.getElementById("clubMerchError");
    var successEl = document.getElementById("clubMerchSuccess");
    if (!form || !titleEl || !sizesEl || !modalImg || !successEl) return;

    var clubName = root.getAttribute("data-club-name") || "";
    var selectedSize = "";
    var currentTitle = "";
    var lastFocus = null;

    function clearInvalid() {
      Array.prototype.forEach.call(form.querySelectorAll(".is-invalid"), function (field) {
        field.classList.remove("is-invalid");
      });
      if (errorEl) errorEl.hidden = true;
    }

    function renderSizes(item) {
      sizesEl.innerHTML = "";
      selectedSize = item.one ? item.sizes[0] : "M";
      item.sizes.forEach(function (size) {
        var button = document.createElement("button");
        var on = size === selectedSize;
        button.type = "button";
        button.className = "club-merch-modal__size" + (item.one ? " club-merch-modal__size--one" : "") + (on ? " is-active" : "");
        button.textContent = size;
        button.setAttribute("aria-pressed", on ? "true" : "false");
        button.addEventListener("click", function () {
          selectedSize = size;
          Array.prototype.forEach.call(sizesEl.querySelectorAll(".club-merch-modal__size"), function (node) {
            var active = node === button;
            node.classList.toggle("is-active", active);
            node.setAttribute("aria-pressed", active ? "true" : "false");
          });
        });
        sizesEl.appendChild(button);
      });
    }

    function showForm() {
      form.hidden = false;
      successEl.hidden = true;
      clearInvalid();
    }

    function openFrom(button) {
      var id = button.getAttribute("data-merch-id");
      var item = CATALOG[id];
      if (!item) return;
      var img = button.querySelector("img");
      var text = button.querySelector(".club-merch__text");
      lastFocus = button;
      currentTitle = item.title;
      modalImg.src = img ? img.getAttribute("src") || "" : "";
      modalImg.alt = img && img.alt ? img.alt : item.title;
      if (clubEl) clubEl.textContent = clubName;
      titleEl.textContent = item.title;
      if (textEl) textEl.textContent = text ? text.textContent.trim() : "";
      if (priceEl) priceEl.textContent = "Ориентировочная цена: " + item.price;
      renderSizes(item);
      showForm();
      modal.hidden = false;
      document.body.classList.add("modal-open");
      window.requestAnimationFrame(function () {
        var nameInput = form.elements.name;
        if (nameInput) nameInput.focus();
      });
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      modalImg.removeAttribute("src");
      var contact = document.getElementById("contactModal");
      if (!contact || contact.hidden || !contact.classList.contains("is-open")) {
        document.body.classList.remove("modal-open");
      }
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function focusable() {
      return Array.prototype.filter.call(
        dialog.querySelectorAll("button, input, [href], [tabindex]"),
        function (el) {
          if (el.disabled || el.getAttribute("tabindex") === "-1") return false;
          return el.offsetParent !== null;
        }
      );
    }

    root.addEventListener("click", function (event) {
      var button = event.target.closest(".club-merch__open");
      if (!button || !root.contains(button)) return;
      openFrom(button);
    });

    modal.addEventListener("click", function (event) {
      if (event.target.closest("[data-merch-close]")) close();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = form.name.value.trim();
      var contact = form.contact.value.trim();
      form.name.classList.toggle("is-invalid", !name);
      form.contact.classList.toggle("is-invalid", !contact);
      if (!name || !contact || !selectedSize) {
        if (errorEl) {
          errorEl.textContent = "Заполните имя и контакт для связи.";
          errorEl.hidden = false;
        }
        return;
      }
      clearInvalid();

      var submitBtn = form.querySelector('[type="submit"]');
      var payload = {
        role: "merch",
        club: clubName,
        item: currentTitle,
        size: selectedSize,
        name: name,
        contact: contact,
        page: window.location.href,
        submittedAt: new Date().toISOString(),
      };

      function done() {
        successEl.textContent =
          "Заявка отправлена. " +
          clubName +
          " свяжется с вами по поводу «" +
          currentTitle +
          "», размер " +
          selectedSize +
          ".";
        form.hidden = true;
        successEl.hidden = false;
        var closeBtn = modal.querySelector(".club-merch-modal__close");
        if (closeBtn) closeBtn.focus();
      }

      if (submitBtn) submitBtn.disabled = true;
      var send = typeof submitContact === "function" ? submitContact(payload) : Promise.resolve();
      Promise.resolve(send)
        .then(done)
        .catch(function () {
          if (errorEl) {
            errorEl.hidden = false;
            errorEl.textContent = "Не удалось отправить. Напишите на manager.ofd@gmail.com";
          }
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });

    document.addEventListener(
      "keydown",
      function (event) {
        if (modal.hidden) return;
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopImmediatePropagation();
          close();
          return;
        }
        if (event.key !== "Tab" || !dialog) return;
        var list = focusable();
        if (!list.length) return;
        var first = list[0];
        var last = list[list.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      },
      true
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
