/**
 * navigation.js - Navigation Module
 * Handles mobile menu toggle and navbar scroll effects
 */

/**
 * Initialize navigation functionality
 * @export
 */
export function initNavigation() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navbar = document.getElementById("navbar");

  if (!navToggle || !navMenu || !navbar) {
    console.warn("Navigation elements not found");
    return;
  }

  // Mobile menu toggle
  setupMobileMenu(navToggle, navMenu);

  // Navbar scroll effect
  setupNavbarScroll(navbar);

  // Close menu when clicking outside
  setupOutsideClick(navMenu, navToggle);

  // Initialize active section highlighting
  highlightActiveSection();
}

/**
 * Setup mobile hamburger menu toggle
 * @param {HTMLElement} navToggle - The hamburger button
 * @param {HTMLElement} navMenu - The navigation menu
 */
function setupMobileMenu(navToggle, navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("active");

    // Update ARIA attributes for accessibility
    const isExpanded = navMenu.classList.contains("active");
    navToggle.setAttribute("aria-expanded", isExpanded.toString());
  });

  // Close menu when clicking on nav links
  const navLinks = navMenu.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Add scroll effect to navbar (shadow on scroll)
 * @param {HTMLElement} navbar - The navigation bar element
 */
function setupNavbarScroll(navbar) {
  let ticking = false;

  const updateNavbarShadow = () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 50) {
      navbar.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.15)";
    } else {
      navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    }

    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbarShadow);
      ticking = true;
    }
  });
}

/**
 * Close mobile menu when clicking outside
 * @param {HTMLElement} navMenu - The navigation menu
 * @param {HTMLElement} navToggle - The hamburger button
 */
function setupOutsideClick(navMenu, navToggle) {
  document.addEventListener("click", (e) => {
    const isClickInsideMenu = navMenu.contains(e.target);
    const isClickOnToggle = navToggle.contains(e.target);

    if (
      !isClickInsideMenu &&
      !isClickOnToggle &&
      navMenu.classList.contains("active")
    ) {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Highlight active navigation link based on scroll position
 */
export function highlightActiveSection() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!sections.length || !navLinks.length) {
    console.warn("No sections or nav links found for highlighting");
    return;
  }

  let ticking = false;

  const updateActiveLink = () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (window.pageYOffset >= sectionTop - 100) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });

    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActiveLink);
      ticking = true;
    }
  });
}
