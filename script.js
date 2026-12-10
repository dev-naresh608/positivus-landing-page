const header = document.querySelector("header");
const menuBtn = document.querySelector(".nr-two-hidden");
const menuPath = menuBtn.querySelector("path");
const navLinks = document.querySelectorAll(".nav-left a");

const ICON_MENU =
  "M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z";
const ICON_CLOSE =
  "m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z";

menuBtn.setAttribute("role", "button");
menuBtn.setAttribute("tabindex", "0");
menuBtn.setAttribute("aria-label", "Toggle menu");
menuBtn.setAttribute("aria-expanded", "false");

function setMenu(open) {
  header.classList.toggle("menu-open", open);
  menuPath.setAttribute("d", open ? ICON_CLOSE : ICON_MENU);
  menuBtn.setAttribute("aria-expanded", open);
}

menuBtn.addEventListener("click", () => {
  setMenu(!header.classList.contains("menu-open"));
});
menuBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    setMenu(!header.classList.contains("menu-open"));
  }
});
navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) setMenu(false);
});

const ICON_PLUS = "M5 12h14M12 5v14";
const ICON_MINUS = "M5 12h14";
const processes = document.querySelectorAll(".process");

function setProcess(process, open) {
  process.classList.toggle("active", open);
  process
    .querySelector(".plus-minus-btn-div path")
    .setAttribute("d", open ? ICON_MINUS : ICON_PLUS);
}

processes.forEach((process) => {
  setProcess(process, process.classList.contains("active"));
  process.querySelector(".wpc-one").addEventListener("click", () => {
    setProcess(process, !process.classList.contains("active"));
  });
});

const teamContainer = document.querySelector(".team-section-container");
const teamBtn = document.querySelector(".see-all-team-btn");

teamBtn.addEventListener("click", () => {
  const collapsed = teamContainer.classList.toggle("collapsed");
  teamBtn.textContent = collapsed ? "view all" : "view less";
});

const contactForm = document.querySelector(".contact-form-div form");
const sendBtn = document.querySelector(".contact-form-send-msg-btn");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  contactForm.reset();
  sendBtn.textContent = "Message Sent";
  setTimeout(() => {
    sendBtn.textContent = "Send Message";
  }, 2500);
});
