const openMenu = (x) => {
  x.classList.toggle("change");

  const mobileMenu = document.querySelector(".mobileMenu");
  mobileMenu.classList.toggle("showMobileMenu");
};

const init = () => {
  const menuIcon = document.querySelector(".menu-icon");
  menuIcon.addEventListener("click", () => openMenu(menuIcon));

  const menuItem = document.querySelectorAll(".menu-item");
  menuItem.forEach((item) => {
    item.addEventListener("click", () => openMenu(menuIcon));
  });
};

init();
