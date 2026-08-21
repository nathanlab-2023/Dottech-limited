export const motionTokens = {
  fast: 0.18,
  medium: 0.26,
  slow: 0.42,
  spring: { type: "spring", stiffness: 320, damping: 28, mass: 0.8 },
} as const;

export const revealUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: motionTokens.medium, ease: "easeOut" } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export const cardHover = {
  y: -10,
  scale: 1.02,
  transition: motionTokens.spring,
};

export const buttonHover = {
  scale: 1.03,
  y: -2,
  transition: { duration: motionTokens.fast },
};

export const buttonTap = { scale: 0.98 };

export const fadeScale = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: motionTokens.medium, ease: 'easeOut' } },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: motionTokens.medium, ease: 'easeOut' } },
};
