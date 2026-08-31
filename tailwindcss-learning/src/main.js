import './style.css'

const sidebar = document.querySelector('.js-sidebar');
const sidebarOpenButton = document.querySelector('.js-open-menu');
const sidebarCloseButton = document.querySelector('.js-close-menu');

sidebarOpenButton.addEventListener("click", () => {
  sidebar.classList.remove("hidden");
  sidebar.classList.add("flex");
});

sidebarCloseButton.addEventListener("click", () => {
  sidebar.classList.remove("flex");
  sidebar.classList.add("hidden");
});