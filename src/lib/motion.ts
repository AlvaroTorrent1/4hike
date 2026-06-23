export const motionTokens = {
  duration: {
    fast: 0.15,
    base: 0.3,
    slow: 0.5,
  },
  easing: {
    smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
  stagger: 0.08,
  maxInitialViewportMs: 800,
} as const;

export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
