const hamburger = document.getElementById("hamburgerIcon");
const menu = document.getElementById("mainDropdown");

hamburger.addEventListener("click", function (e) {
  e.stopPropagation();
  menu.classList.toggle("show");

  // Toggle icon class
  this.classList.toggle("fa-bars");
  this.classList.toggle("fa-times");
});

document.addEventListener("click", function (e) {
  if (!menu.contains(e.target) && e.target !== hamburger) {
    menu.classList.remove("show");
  }
});

const navbar = document.querySelector("nav");
const navLogo = document.getElementById("navLogo");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
    navLogo.src = "Assets/logo/Foodieland.svg";
    navLogo.style.width = "6rem";
    navLogo.style.marginBottom = "1rem";
  } else {
    navbar.classList.remove("scrolled");
    navLogo.src = "Assets/logo/Foodieland.svg";
    navLogo.style.width = "7rem";
    navLogo.style.marginTop = "2rem";
    navLogo.style.marginBottom = "";
  }
});

const dropdownArrows = document.querySelectorAll(".dropdown-arrow");

dropdownArrows.forEach((arrow) => {
  arrow.addEventListener("click", function (e) {
    // Only allow click behavior on screens smaller than 992px (bootstrap LG breakpoint)
    if (window.innerWidth >= 992) return;

    e.stopPropagation(); // prevent it from triggering other clicks

    const parentLi = this.closest(".drop-arrows");
    const dropdown = parentLi.querySelector(".dropdown-content");

    dropdown.classList.toggle("show");
    this.classList.toggle("rotated");
  });
});

// Close dropdowns when clicking outside
document.addEventListener("click", function () {
  // Only close dropdowns on mobile
  if (window.innerWidth < 992) {
    document.querySelectorAll(".dropdown-content").forEach((drop) => {
      drop.classList.remove("show");
    });
    document.querySelectorAll(".dropdown-arrow").forEach((arrow) => {
      arrow.classList.remove("rotated");
    });
  }
});
