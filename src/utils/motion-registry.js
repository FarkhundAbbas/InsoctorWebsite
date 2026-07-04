// Global Motion Registry for InSoctor AI Website
// Centralizes all framer-motion variants, easings, and timings to ensure unified enterprise-grade feel.

// ----------------------------------------------------
// GLOBAL SETTINGS
// ----------------------------------------------------
export const EASING = "easeOut"; // Use easeOut globally

export const TIMINGS = {
  small: 0.3,
  status: 0.4,
  card: 0.5,
  hero: 0.6,
  section: 0.8,
  slow: 1.2
};

// ----------------------------------------------------
// ENTRY & REVEAL VARIANTS
// ----------------------------------------------------

// Fade In Up: Used for standard text, titles, paragraphs, and common blocks.
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: TIMINGS.hero, ease: EASING }
};

// Fade In Up (Slight): Used for secondary text or smaller components.
export const fadeInUpSlight = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: TIMINGS.card, ease: EASING }
};

// Simple Fade In: Used for backgrounds, subtle dividers, or containers where motion is unnecessary.
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: TIMINGS.card, ease: EASING }
};

// Scale In: Used for cards or panels that need a slight emphasis upon entry.
// Removed overly aggressive scaling (e.g., from 0.8 to 1). Now 0.95 to 1.
export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: TIMINGS.card, ease: EASING }
};

// Horizontal Slide: Used for side panels or list items entering from left/right.
export const slideInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: TIMINGS.card, ease: EASING }
};

export const slideInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: TIMINGS.card, ease: EASING }
};

// ----------------------------------------------------
// LIST & STAGGER VARIANTS
// ----------------------------------------------------

export const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

export const staggerContainerSlow = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2
    }
  }
};

export const staggerItem = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { duration: TIMINGS.small, ease: EASING } }
};

export const staggerItemScale = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: TIMINGS.small, ease: EASING } }
};

// ----------------------------------------------------
// SUCCESS & STATUS VARIANTS
// ----------------------------------------------------

// Standardized success pop (e.g. Governance Approved, Playbook Built, Threat Contained)
export const successReveal = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: TIMINGS.card, ease: EASING, type: "spring", stiffness: 200, damping: 20 }
};

// Standardized status/pill transition
export const statusTransition = {
  initial: { opacity: 0, y: 5 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -5 },
  transition: { duration: TIMINGS.status, ease: EASING }
};

// Dashboard Content Transitions (when views change like locked -> active)
export const dashboardTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: TIMINGS.hero, ease: EASING }
};

// ----------------------------------------------------
// INTERACTION / HOVER VARIANTS
// ----------------------------------------------------

export const buttonHover = {
  rest: { scale: 1 },
  hover: { scale: 1.02, transition: { duration: 0.2, ease: EASING } },
  tap: { scale: 0.98, transition: { duration: 0.1, ease: EASING } }
};

// Returns a transition generator for custom inline uses but enforcing timing/easing
export const getStandardTransition = (durationKey = 'card', delay = 0) => ({
  duration: TIMINGS[durationKey] || TIMINGS.card,
  ease: EASING,
  delay
});
