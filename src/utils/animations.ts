/**
 * Utilitaires d'animation pour la vidéo AcademiX.
 *
 * Toutes les animations sont contrôlées par frame + interpolation.
 * Aucune animation CSS n'est utilisée (interdit par Remotion).
 */
import { interpolate, spring, Easing } from "remotion";

/** FPS standard du projet */
export const FPS = 30;

/** Durée totale en frames (2 minutes = 120s) */
export const TOTAL_DURATION = 120 * FPS; // 3600 frames

/** Durées des scènes en secondes */
export const SCENE_DURATIONS = {
  intro: 5,
  presentation: 15,
  navigation: 10,
  dashboard: 10,
  notes: 10,
  emploiTemps: 10,
  sessions: 10,
  aiRevision: 12,
  profil: 8,
  outro: 10,
} as const;

/** Convertir une durée en secondes en frames */
export const secondsToFrames = (seconds: number): number =>
  Math.round(seconds * FPS);

/** Fade in: opacity de 0 à 1 sur `durationFrames` */
export const fadeIn = (
  frame: number,
  startFrame: number = 0,
  durationFrames: number = 20,
): number =>
  interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

/** Fade out: opacity de 1 à 0 sur `durationFrames` */
export const fadeOut = (
  frame: number,
  startFrame: number,
  durationFrames: number = 15,
): number =>
  interpolate(frame, [startFrame, startFrame + durationFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

/** Slide depuis une direction */
export const slideIn = (
  frame: number,
  fps: number,
  direction: "left" | "right" | "up" | "down" = "up",
  delay: number = 0,
): number => {
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 },
    durationInFrames: 25,
  });

  const offset = 60;
  const directionMap = {
    left: -offset,
    right: offset,
    up: offset,
    down: -offset,
  };

  return interpolate(progress, [0, 1], [directionMap[direction], 0]);
};

/** Scale avec spring (zoom entry) */
export const scaleSpring = (
  frame: number,
  fps: number,
  delay: number = 0,
): number =>
  spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

/** Counter animation: anime un nombre de 0 à target */
export const animateCounter = (
  frame: number,
  targetValue: number,
  startFrame: number = 0,
  durationFrames: number = 45,
): number => {
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );
  return progress * targetValue;
};

/** Typewriter effect: retourne le texte tronqué char par char */
export const typewriter = (
  text: string,
  frame: number,
  charsPerFrame: number = 0.8,
  delay: number = 0,
): string => {
  const adjustedFrame = Math.max(0, frame - delay);
  const charCount = Math.min(
    text.length,
    Math.floor(adjustedFrame * charsPerFrame),
  );
  return text.slice(0, charCount);
};

/** Highlight effect: simule un highlighter animé */
export const highlightWidth = (
  frame: number,
  startFrame: number,
  durationFrames: number = 20,
): string => {
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );
  return `${progress}%`;
};

/** Stagger delay: calcul du délai pour un élément dans une liste */
export const staggerDelay = (index: number, delayPerItem: number = 5): number =>
  index * delayPerItem;
