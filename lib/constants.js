export const colors = {
  primary: "#16A34A",
  secondary: "#6B7280",
  darkGreen: "#059889",
  accentGold: "#F59E0B",
  text: "#111827",
  backgroundColor: "#F3F4F6",
};

/**
 * ============================================================
 * SPACING
 * ============================================================
 *
 * Use these for:
 * - padding
 * - margin
 * - gap
 * - top / bottom / left / right spacing
 *
 * Based roughly on a 4px spacing system.
 */
export const SPACING = {
  none: 0,

  xxxs: 2,
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
  huge: 48,
  massive: 64,
};

/**
 * ============================================================
 * BORDER RADIUS
 * ============================================================
 */
export const RADIUS = {
  none: 0,

  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,

  pill: 999,
  round: 9999,
};

/**
 * ============================================================
 * BORDER WIDTH
 * ============================================================
 */
export const BORDER_WIDTH = {
  none: 0,
  thin: 1,
  medium: 1.5,
  thick: 2,
  heavy: 4,
};

/**
 * ============================================================
 * SEMANTIC colors
 * ============================================================
 *
 * This is what your UI components should normally consume.
 *
 * Because of this, changing the entire application theme
 * becomes very easy.
 */

/**
 * ============================================================
 * FONT FAMILY
 * ============================================================
 *
 * Replace these with your actual app fonts.
 */
export const FONT_FAMILY = {
  regular: "System",
  medium: "System",
  semibold: "System",
  bold: "System",
};

/**
 * ============================================================
 * FONT SIZE
 * ============================================================
 */
export const FONT_SIZE = {
  xxs: 10,
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 30,
  displaySm: 36,
  displayMd: 44,
  displayLg: 52,
};

/**
 * ============================================================
 * FONT WEIGHT
 * ============================================================
 */
export const FONT_WEIGHT = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extraBold: "800",
};

/**
 * ============================================================
 * LINE HEIGHT
 * ============================================================
 */
export const LINE_HEIGHT = {
  xxs: 14,
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 30,
  xxl: 32,
  xxxl: 38,
  displaySm: 44,
  displayMd: 52,
  displayLg: 60,
};

/**
 * ============================================================
 * LETTER SPACING
 * ============================================================
 */
export const LETTER_SPACING = {
  tighter: -1,
  tight: -0.5,
  normal: 0,
  wide: 0.25,
  wider: 0.5,
  widest: 1,
};

/**
 * ============================================================
 * TYPOGRAPHY
 * ============================================================
 *
 * Instead of doing:
 *
 * fontSize: 16
 * fontWeight: '600'
 * lineHeight: 24
 *
 * use:
 *
 * ...TYPOGRAPHY.bodyMedium
 */
export const TYPOGRAPHY = {
  displayLarge: {
    fontSize: FONT_SIZE.displayLg,
    lineHeight: LINE_HEIGHT.displayLg,
    fontWeight: FONT_WEIGHT.bold,
    letterSpacing: LETTER_SPACING.tighter,
  },

  displayMedium: {
    fontSize: FONT_SIZE.displayMd,
    lineHeight: LINE_HEIGHT.displayMd,
    fontWeight: FONT_WEIGHT.bold,
    letterSpacing: LETTER_SPACING.tight,
  },

  displaySmall: {
    fontSize: FONT_SIZE.displaySm,
    lineHeight: LINE_HEIGHT.displaySm,
    fontWeight: FONT_WEIGHT.bold,
  },

  heading1: {
    fontSize: FONT_SIZE.xxxl,
    lineHeight: LINE_HEIGHT.xxxl,
    fontWeight: FONT_WEIGHT.bold,
  },

  heading2: {
    fontSize: FONT_SIZE.xxl,
    lineHeight: LINE_HEIGHT.xxl,
    fontWeight: FONT_WEIGHT.bold,
  },

  heading3: {
    fontSize: FONT_SIZE.xl,
    lineHeight: LINE_HEIGHT.xl,
    fontWeight: FONT_WEIGHT.semibold,
  },

  heading4: {
    fontSize: FONT_SIZE.lg,
    lineHeight: LINE_HEIGHT.lg,
    fontWeight: FONT_WEIGHT.semibold,
  },

  bodyLarge: {
    fontSize: FONT_SIZE.lg,
    lineHeight: LINE_HEIGHT.lg,
    fontWeight: FONT_WEIGHT.regular,
  },

  body: {
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.md,
    fontWeight: FONT_WEIGHT.regular,
  },

  bodyMedium: {
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.md,
    fontWeight: FONT_WEIGHT.medium,
  },

  bodySemibold: {
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.md,
    fontWeight: FONT_WEIGHT.semibold,
  },

  bodySmall: {
    fontSize: FONT_SIZE.sm,
    lineHeight: LINE_HEIGHT.sm,
    fontWeight: FONT_WEIGHT.regular,
  },

  bodySmallMedium: {
    fontSize: FONT_SIZE.sm,
    lineHeight: LINE_HEIGHT.sm,
    fontWeight: FONT_WEIGHT.medium,
  },

  caption: {
    fontSize: FONT_SIZE.xs,
    lineHeight: LINE_HEIGHT.xs,
    fontWeight: FONT_WEIGHT.regular,
  },

  captionMedium: {
    fontSize: FONT_SIZE.xs,
    lineHeight: LINE_HEIGHT.xs,
    fontWeight: FONT_WEIGHT.medium,
  },

  button: {
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
};

/**
 * ============================================================
 * COMPONENT SIZES
 * ============================================================
 */
export const SIZE = {
  // Icons
  iconXs: 12,
  iconSm: 16,
  iconMd: 20,
  iconLg: 24,
  iconXl: 32,
  iconXxl: 40,

  // Buttons
  buttonSm: 36,
  buttonMd: 44,
  buttonLg: 52,

  // Inputs
  inputSm: 40,
  inputMd: 48,
  inputLg: 56,

  // Avatar
  avatarXs: 24,
  avatarSm: 32,
  avatarMd: 40,
  avatarLg: 48,
  avatarXl: 64,
  avatarXxl: 96,

  // Touch targets
  minimumTouchTarget: 44,

  // Header
  headerHeight: 56,

  // Bottom navigation
  bottomTabHeight: 64,
};

/**
 * ============================================================
 * OPACITY
 * ============================================================
 */
export const OPACITY = {
  transparent: 0,
  disabled: 0.4,
  muted: 0.6,
  secondary: 0.7,
  strong: 0.9,
  opaque: 1,
};

/**
 * ============================================================
 * SHADOWS
 * ============================================================
 *
 * Handles Android and iOS.
 */

/**
 * ============================================================
 * Z-INDEX
 * ============================================================
 */
export const Z_INDEX = {
  base: 0,
  raised: 10,
  dropdown: 100,
  sticky: 200,
  overlay: 500,
  modal: 1000,
  toast: 2000,
  tooltip: 3000,
};

/**
 * ============================================================
 * COMMON LAYOUT VALUES
 * ============================================================
 */
export const LAYOUT = {
  screenPaddingHorizontal: SPACING.md,
  screenPaddingVertical: SPACING.md,

  sectionGap: SPACING.xxl,
  contentGap: SPACING.md,

  cardPadding: SPACING.md,
  cardRadius: RADIUS.lg,

  inputRadius: RADIUS.md,
  buttonRadius: RADIUS.md,

  maxContentWidth: 1200,
};

/**
 * ============================================================
 * HIT SLOP
 * ============================================================
 *
 * Useful for making small icons easier to press.
 */
export const HIT_SLOP = {
  sm: {
    top: 4,
    right: 4,
    bottom: 4,
    left: 4,
  },

  md: {
    top: 8,
    right: 8,
    bottom: 8,
    left: 8,
  },

  lg: {
    top: 12,
    right: 12,
    bottom: 12,
    left: 12,
  },
};
