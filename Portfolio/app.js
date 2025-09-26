// TOGGLE BUTTON FUNCTIONALITY
document.addEventListener("DOMContentLoaded", function () {
  // variable define
  const toggleBtn = document.getElementById("toggleBtn");
  const navLinks = document.querySelector(".nav-links");
  const menuIcon = document.getElementById("menu-icon");

  // toggle functionality
  toggleBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    // logic for icon change
    if (navLinks.classList.contains("active")) {
      menuIcon.classList.remove("fa-bars");
      menuIcon.classList.add("fa-times"); // show x when menu is open
    } else {
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars"); //show icon when menu is closed
    }
  });

  // click on nav links
  const navLinksItems = document.querySelectorAll(".nav-link");
  navLinksItems.forEach((link) => {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 768) {
        navLinks.classList.remove("active");
        menuIcon.classList.add("fa-bars");
        menuIcon.classList.remove("fa-times");
      }
    });
  });

  // close menu when clicking outside
  document.addEventListener("click", function (event) {
    if (window.innerWidth <= 768) {
      const isClickInsideNav = navLinks.contains(event.target);
      const isClickOnToggle = toggleBtn.contains(event.target);

      if (
        !isClickInsideNav &&
        !isClickOnToggle &&
        navLinks.classList.contains("active")
      ) {
        navLinks.classList.remove("active");
        menuIcon.classList.add("fa-bars");
        menuIcon.classList.remove("fa-times");
      }
    }
  });

  // add scroll functionality
  window.addEventListener("scroll", function () {
    if (window.innerWidth <= 768 && navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
      menuIcon.classList.add("fa-bars");
      menuIcon.classList.remove("fa-times");
    }
  });

  // Disable 'Source Code' link in Projects section
  const sourceCodeLinks = document.querySelectorAll(
    ".project-links .link-holographic"
  );
  sourceCodeLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      alert("Source code is not available yet .");
    });
  });

  // AMAZON PROJECT TILT EFFECT
  const amazonProjectBox = document.querySelector(".project-preview");

  if (amazonProjectBox) {
    amazonProjectBox.addEventListener("mousemove", function (e) {
      const rect = this.getBoundingClientRect(); //us element ka size aur position milta hai (top, left, width and height)

      /* mouse pointer ka position nikal rahe hai element ke andar ka exact X and Y position */
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Calculate center of the boc (both horizontally and vertically)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // check kar rahe hai ki mouse box ke left, right, top, ya bottom side main haia ya nahi
      const isLeft = x < centerX;
      const isRight = x > centerX;
      const isTop = y < centerY;
      const isBottom = y > centerY;

      //Default rotation aur zoom values set kar rahe hai all normail in starting
      let tiltX = 0;
      let tiltY = 0;
      let scale = 1;

      // mouse left side mein hai to box left tilt karega (-20 deg) aur thoda zoom karega
      if (isLeft) {
        tiltY = -10; // Left tilt - 20 degrees
        scale = 1.1; // Zoom in

        // mouse left + top side mein hai to box upper tilt karega and left + bottom ho to niche
        if (isTop) {
          tiltX = -20; // Up tilt
        } else if (isBottom) {
          tiltX = 20; // Down tilt
        }

        // mouse right side mein hai to right tilt karega
      } else if (isRight) {
        tiltY = 10; // Right tilt - 20 degrees
        scale = 1; // Zoom in

        //right+top hai to upper tilt karega , and right + bottom hai to niche tilt karega
        if (isTop) {
          tiltX = -10; // Up tilt
        } else if (isBottom) {
          tiltX = 10; // Down tilt
        }
      }

      // final transformation apply kr rahe hai
      this.style.transform = `perspective(1000px)  rotateY(${tiltY}deg) scale(${scale})`;
    });

    // Reset transform when mouse leaves
    amazonProjectBox.addEventListener("mouseleave", function () {
      this.style.transform = "perspective(1000px)  rotateY(0deg) scale(1)";
    });
  }
});
