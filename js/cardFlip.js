/**
 * cardFlip.js - Card Flip Module
 * Handles 3D card flip interactions for project cards
 * Supports both hover (desktop) and click/tap (mobile)
 */

/**
 * Initialize card flip functionality
 * @export
 */
export function initCardFlip() {
  const projectCards = document.querySelectorAll(".project-card");

  if (!projectCards.length) {
    console.error("No project cards found");
    return;
  }

  // Detect if device is touch-enabled
  const isTouchDevice = detectTouchDevice();

  projectCards.forEach((card, index) => {
    if (isTouchDevice) {
      setupTouchFlip(card);
    } else {
      setupHoverFlip(card);
    }

    // Add keyboard accessibility
    setupKeyboardFlip(card);

    // Add analytics tracking (optional)
    trackCardInteraction(card, index);
  });

  console.log(`Initialized ${projectCards.length} project cards`);
}

/**
 * Detect if the device supports touch
 * @returns {boolean} True if touch device
 */
function detectTouchDevice() {
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0
  );
}

/**
 * Setup hover-based card flip for desktop
 * @param {HTMLElement} card - The project card element
 */
function setupHoverFlip(card) {
  const cardInner = card.querySelector(".card-inner");

  if (!cardInner) return;

  card.addEventListener("mouseenter", () => {
    cardInner.style.transform = "rotateY(180deg)";
  });

  card.addEventListener("mouseleave", () => {
    cardInner.style.transform = "rotateY(0deg)";
  });
}

/**
 * Setup click/tap-based card flip for mobile
 * @param {HTMLElement} card - The project card element
 */
function setupTouchFlip(card) {
  const cardInner = card.querySelector(".card-inner");
  let isFlipped = false;

  if (!cardInner) return;

  card.addEventListener("click", (e) => {
    // Prevent link clicks when card is not flipped
    const isLinkClick = e.target.tagName === "A" || e.target.closest("a");

    if (!isFlipped && !isLinkClick) {
      e.preventDefault();
    }

    // Toggle flip state
    isFlipped = !isFlipped;
    cardInner.style.transform = isFlipped ? "rotateY(180deg)" : "rotateY(0deg)";

    // Update ARIA attribute for accessibility
    card.setAttribute("aria-expanded", isFlipped);
  });

  // Close card when clicking outside
  document.addEventListener("click", (e) => {
    if (!card.contains(e.target) && isFlipped) {
      isFlipped = false;
      cardInner.style.transform = "rotateY(0deg)";
      card.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Setup keyboard navigation for card flip (accessibility)
 * @param {HTMLElement} card - The project card element
 */
function setupKeyboardFlip(card) {
  const cardInner = card.querySelector(".card-inner");
  let isFlipped = false;

  if (!cardInner) return;

  // Make card focusable
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute(
    "aria-label",
    "Project card - Press Enter or Space to flip",
  );

  card.addEventListener("keydown", (e) => {
    // Flip on Enter or Space key
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      isFlipped = !isFlipped;
      cardInner.style.transform = isFlipped
        ? "rotateY(180deg)"
        : "rotateY(0deg)";
      card.setAttribute("aria-expanded", isFlipped);
    }

    // Reset on Escape key
    if (e.key === "Escape" && isFlipped) {
      isFlipped = false;
      cardInner.style.transform = "rotateY(0deg)";
      card.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Track card interactions (for analytics - optional)
 * @param {HTMLElement} card - The project card element
 * @param {number} index - The card index
 */
function trackCardInteraction(card, index) {
  const projectTitle =
    card.querySelector(".project-title")?.textContent || `Project ${index + 1}`;

  card.addEventListener("click", () => {
    console.log(`Card interaction: ${projectTitle}`);

    // You can integrate with analytics services here
    // Example: gtag('event', 'card_flip', { project_name: projectTitle });
  });
}

/**
 * Add animation timing control
 * Allows customization of flip speed
 * @param {string} speed - Animation speed ('slow', 'normal', 'fast')
 * @export
 */
export function setFlipSpeed(speed = "normal") {
  const speeds = {
    slow: "0.8s",
    normal: "0.6s",
    fast: "0.4s",
  };

  const duration = speeds[speed] || speeds.normal;

  document.querySelectorAll(".card-inner").forEach((cardInner) => {
    cardInner.style.transition = `transform ${duration}`;
  });
}

/**
 * Reset all cards to front face
 * Useful for mobile orientation changes
 * @export
 */
export function resetAllCards() {
  const cardInners = document.querySelectorAll(".card-inner");
  cardInners.forEach((cardInner) => {
    cardInner.style.transform = "rotateY(0deg)";
  });

  const cards = document.querySelectorAll(".project-card");
  cards.forEach((card) => {
    card.setAttribute("aria-expanded", "false");
  });
}

// Reset cards on orientation change (mobile)
window.addEventListener("orientationchange", () => {
  setTimeout(resetAllCards, 100);
});
