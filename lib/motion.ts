export const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export const DURATION = {
  fast: 0.3,
  base: 0.5,
  slow: 0.7,
} as const;

export const STAGGER = {
  tight: 0.05,
  base: 0.08,
  loose: 0.12,
} as const;

export function scrollRevealProps(reducedMotion: boolean | null) {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      transition: { duration: 0.35 },
      viewport: { once: true, margin: "-100px" as const },
    };
  }
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE },
    viewport: { once: true, margin: "-100px" as const },
  };
}

export function staggerContainer(reducedMotion: boolean | null) {
  if (reducedMotion) {
    return {
      hidden: {},
      show: {
        transition: { staggerChildren: 0 },
      },
    };
  }
  return {
    hidden: {},
    show: {
      transition: { staggerChildren: STAGGER.base },
    },
  };
}

export function staggerItem(reducedMotion: boolean | null) {
  if (reducedMotion) {
    return {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.35 } },
    };
  }
  return {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE },
    },
  };
}
