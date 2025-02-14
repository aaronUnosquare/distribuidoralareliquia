$(document).ready(function () {
  AOS.init();

  $(".products-list").slick({
    autoplay: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    mobileFirst: true,
    centerMode: true,
    adaptiveHeight: true,
    centerPadding: "24px",
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          adaptiveHeight: true,
          mobileFirst: true,
          centerMode: true,
          centerPadding: "60px",
        },
      },
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          adaptiveHeight: true,
          centerMode: true,
          mobileFirst: true,
          centerPadding: "0px",
        },
      },
    ],
  });
});
