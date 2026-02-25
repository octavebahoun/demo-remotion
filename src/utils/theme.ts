/**
 * Design tokens et couleurs pour la vidéo AcademiX
 */

export const COLORS = {
  // Primary
  emerald: {
    50: "#ecfdf5",
    100: "#d1fae5",
    400: "#34d399",
    500: "#10b981",
    600: "#059669",
  },
  // Secondary
  blue: {
    50: "#eff6ff",
    400: "#60a5fa",
    500: "#3b82f6",
    600: "#2563eb",
  },
  purple: {
    50: "#faf5ff",
    400: "#c084fc",
    500: "#a855f7",
    600: "#9333ea",
  },
  orange: {
    50: "#fff7ed",
    500: "#f97316",
  },
  red: {
    50: "#fef2f2",
    500: "#ef4444",
  },
  indigo: {
    50: "#eef2ff",
    500: "#6366f1",
    600: "#4f46e5",
  },
  // Neutrals
  slate: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617",
  },
  white: "#ffffff",
  black: "#000000",
} as const;

/** Gradients standard */
export const GRADIENTS = {
  primary: "linear-gradient(135deg, #10b981, #059669)",
  hero: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
  card: "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)",
  glow: "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.15) 0%, transparent 70%)",
} as const;

/** Body font stack */
export const FONTS = {
  display: "'Inter', 'SF Pro Display', -apple-system, sans-serif",
  body: "'Inter', -apple-system, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', monospace",
} as const;

/**
 * Dark theme semantic tokens — matches the website's dark mode
 * Usage: replace COLORS.white → DARK.card, COLORS.slate[100] → DARK.page, etc.
 */
export const DARK = {
  /** Page background */
  page: "#020617", // slate-950
  /** Cards, sidebar, modals */
  card: "#0f172a", // slate-900
  /** Slightly elevated surfaces */
  cardAlt: "#1e293b", // slate-800
  /** Borders */
  border: "#1e293b", // slate-800
  /** Subtle borders / dividers */
  borderSubtle: "#334155", // slate-700
  /** Muted backgrounds (tags, badges) */
  muted: "#334155", // slate-700
  /** Input backgrounds */
  input: "#1e293b", // slate-800
  /** Primary text */
  text: "#f1f5f9", // slate-100
  /** Secondary text */
  textSecondary: "#94a3b8", // slate-400
  /** Muted text (labels) */
  textMuted: "#64748b", // slate-500
  /** Hover state */
  hover: "#334155", // slate-700
  /** Sidebar section label */
  sectionLabel: "#64748b", // slate-500
} as const;
