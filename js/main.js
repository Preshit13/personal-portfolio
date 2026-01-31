/**
 * main.js - Main Entry Point
 * This is the main ES6 module that imports and initializes all other modules
 */
import { initNavigation } from "./navigation.js";
import { initCardFlip } from "./cardFlip.js";

/**
 * Initialize the application when DOM is fully loaded
 */
document.addEventListener("DOMContentLoaded", () => {
  console.log("Portfolio initialized");

  // Initialize navigation module
  initNavigation();

  // Initialize card flip module
  initCardFlip();

  // Add smooth scroll behavior for all internal links
  initSmoothScroll();

  // Add scroll reveal animations
  initScrollReveal();
});

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      // Skip if it's just '#' or empty
      if (href === "#" || href === "") return;

      e.preventDefault();

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        // Close mobile menu if open
        const navMenu = document.getElementById("navMenu");
        const navToggle = document.getElementById("navToggle");

        if (navMenu && navMenu.classList.contains("active")) {
          navMenu.classList.remove("active");
          if (navToggle) {
            navToggle.classList.remove("active");
          }
        }

        // Scroll to target with offset for fixed navbar
        const navbar = document.querySelector(".navbar");
        if (navbar) {
          const navbarHeight = navbar.offsetHeight;
          const targetPosition = targetElement.offsetTop - navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }
    });
  });
}

/**
 * Initialize scroll reveal animations for sections
 */
function initScrollReveal() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe sections for reveal animations
  const sections = document.querySelectorAll(".about, .projects, .contact");

  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });

  // Add visible class styles
  if (!document.getElementById("scroll-reveal-styles")) {
    const style = document.createElement("style");
    style.id = "scroll-reveal-styles";
    style.textContent = `
      .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    `;
    document.head.appendChild(style);
  }
}

/**
 * Log performance metrics (optional, for development)
 */
if (window.performance) {
  window.addEventListener("load", () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`Page load time: ${pageLoadTime}ms`);
  });
}
