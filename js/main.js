(function ($) {
  "use strict";

  // Navbar on scrolling
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      $(".navbar").fadeIn("slow").css("display", "flex");
    } else {
      $(".navbar").fadeOut("slow").css("display", "none");
    }
  });

  // Smooth scrolling on the navbar links
  $(".navbar-nav a").on("click", function (event) {
    if (this.hash !== "") {
      event.preventDefault();

      $("html, body").animate(
        {
          scrollTop: $(this.hash).offset().top - 45,
        },
        1500,
        "easeInOutExpo"
      );

      if ($(this).parents(".navbar-nav").length) {
        $(".navbar-nav .active").removeClass("active");
        $(this).closest("a").addClass("active");
      }
    }
  });

  // Typed Initiate
  if ($(".typed-text-output").length == 1) {
    var typed_strings = $(".typed-text").text();
    var typed = new Typed(".typed-text-output", {
      strings: typed_strings.split(", "),
      typeSpeed: 100,
      backSpeed: 20,
      smartBackspace: false,
      loop: true,
    });
  }

  // Scroll to Bottom
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) {
      $(".scroll-to-bottom").fadeOut("slow");
    } else {
      $(".scroll-to-bottom").fadeIn("slow");
    }
  });

  // Skills
  $(".skill").waypoint(
    function () {
      $(".progress .progress-bar").each(function () {
        $(this).css("width", $(this).attr("aria-valuenow") + "%");
      });
    },
    { offset: "80%" }
  );

  // Portfolio isotope and filter
  var portfolioIsotope = $(".portfolio-container").isotope({
    itemSelector: ".portfolio-item",
    layoutMode: "fitRows",
  });
  $("#portfolio-flters li").on("click", function () {
    $("#portfolio-flters li").removeClass("active");
    $(this).addClass("active");

    portfolioIsotope.isotope({ filter: $(this).data("filter") });
  });

  // Back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 1500, "easeInOutExpo");
    return false;
  });

  // Testimonials carousel
  $(".testimonial-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1500,
    dots: true,
    loop: true,
    items: 1,
  });
})(jQuery);

// swiper js functionality
var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  grabCursor: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// popup functionality here

const popupPreview = document.querySelector(".modal_preview_container");
const popupBox = document.querySelectorAll(".popup-modal");

document
  .querySelectorAll(".portfolio-container .portfolio-item")
  .forEach((project) => {
    project.onclick = () => {
      let name = project.getAttribute("data-name");
      popupBox.forEach((popup) => {
        let target = popup.getAttribute("data-target");
        if (name == target) {
          popup.classList.add("active");
          document.documentElement.style.overflow = "hidden";
        }
      });
    };
  });

// Apps section: filter chips
document.querySelectorAll("#app-chips .app-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.getAttribute("data-filter");
    document
      .querySelectorAll("#app-chips .app-chip")
      .forEach((c) => c.classList.toggle("active", c === chip));
    document.querySelectorAll("#app-grid .app-item").forEach((item) => {
      item.classList.toggle(
        "is-hidden",
        filter !== "all" && item.getAttribute("data-cat") !== filter
      );
    });
  });
});

popupBox.forEach((close) => {
  close.querySelector(".popup-modal__close").onclick = () => {
    close.classList.remove("active");
    document.documentElement.style.overflow = "auto";
  };
});

popupBox.forEach((close) => {
  close.querySelector(".popup-modal__backdrop").onclick = () => {
    close.classList.remove("active");
    document.documentElement.style.overflow = "auto";
  };
});

// Navbar Collapsed on link click
const navLinks = document.querySelectorAll(".nav-item");
const menuToggle = document.getElementById("navbarCollapse");
const bsCollapse = new bootstrap.Collapse(menuToggle, {
  toggle: false,
});

navLinks.forEach((l) => {
  l.addEventListener("click", () => {
    bsCollapse.hide();
  });
});
