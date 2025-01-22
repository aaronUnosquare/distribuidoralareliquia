const openMenu = (x) => {
  x.classList.toggle("change");

  const mobileMenu = document.querySelector(".mobileMenu");
  mobileMenu.classList.toggle("showMobileMenu");
};
