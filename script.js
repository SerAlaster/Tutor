const body = document.body;
const menu = document.querySelector(".js-mobile-menu");
const menuScrim = document.querySelector(".js-menu-scrim");
const menuToggle = document.querySelector(".js-menu-toggle");
const menuToggleIcon = menuToggle?.querySelector("img");
const modal = document.querySelector(".js-modal");
const modalClose = document.querySelector(".js-modal-close");
const modalScrim = document.querySelector(".js-modal-scrim");
const modalOpenButtons = document.querySelectorAll(".js-open-modal");
const promoForm = document.querySelector(".js-promo-form");
const promoInput = document.querySelector(".js-promo-input");
const promoError = document.querySelector(".js-promo-error");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const burgerIcon = "./assets/Burger.svg";
const closeIcon = "./assets/close.svg";
let lastScrollY = window.scrollY;
let touchStartY = 0;

const openMenu = () => {
  if (!menu || !menuToggle || !menuScrim) return;
  body.classList.add("menu-open");
  menu.classList.add("is-open");
  menu.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Закрыть меню");
  if (menuToggleIcon) menuToggleIcon.src = closeIcon;
  menuScrim.hidden = false;
};

const closeMenu = () => {
  if (!menu || !menuToggle || !menuScrim) return;
  body.classList.remove("menu-open");
  menu.classList.remove("is-open");
  menu.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
  if (menuToggleIcon) menuToggleIcon.src = burgerIcon;
  menuScrim.hidden = true;
};

const openModal = () => {
  if (!modal) return;
  body.classList.add("modal-open");
  modal.classList.add("is-open");
  modal.hidden = false;
};

const closeModal = () => {
  if (!modal) return;
  body.classList.remove("modal-open");
  modal.classList.remove("is-open");
  modal.hidden = true;
};

const setEmailError = (message = "") => {
  if (!promoInput || !promoError) return;
  promoInput.classList.toggle("is-invalid", Boolean(message));
  promoInput.setAttribute("aria-invalid", String(Boolean(message)));
  promoError.textContent = message;
};

menuToggle?.addEventListener("click", () => {
  if (body.classList.contains("menu-open")) closeMenu();
  else openMenu();
});

menuScrim?.addEventListener("click", closeMenu);
document.querySelector(".js-menu-close")?.addEventListener("click", closeMenu);
document.querySelectorAll(".mobile-menu__link").forEach((link) => link.addEventListener("click", closeMenu));

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  const isScrollingDown = currentScrollY > lastScrollY + 8;

  if (body.classList.contains("menu-open") && isScrollingDown) {
    closeMenu();
  }

  lastScrollY = currentScrollY;
});

window.addEventListener("wheel", (event) => {
  if (body.classList.contains("menu-open") && event.deltaY > 0) {
    closeMenu();
  }
});

window.addEventListener("touchstart", (event) => {
  touchStartY = event.touches[0]?.clientY ?? 0;
});

window.addEventListener("touchmove", (event) => {
  const touchY = event.touches[0]?.clientY ?? touchStartY;
  const isSwipingUp = touchStartY - touchY > 8;

  if (body.classList.contains("menu-open") && isSwipingUp) {
    closeMenu();
  }
});

modalOpenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    closeMenu();
    openModal();
  });
});
modalClose?.addEventListener("click", closeModal);
modalClose?.addEventListener("mousedown", closeModal);
modalScrim?.addEventListener("click", closeModal);

promoInput?.addEventListener("input", () => setEmailError(""));

promoForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = promoInput?.value.trim() ?? "";

  if (!value) {
    setEmailError("Введите e-mail");
    return;
  }

  if (!emailPattern.test(value)) {
    setEmailError("Проверьте формат e-mail");
    return;
  }

  setEmailError("");
  closeModal();
  promoForm.reset();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeMenu();
  closeModal();
});
