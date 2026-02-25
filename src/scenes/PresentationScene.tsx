/**
 * Scene 2 — Présentation du projet (15s / 450 frames)
 * Speech de présentation extrait du README
 * Cards avec les points forts de la plateforme
 */
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";
import { COLORS } from "../utils/theme";

const FEATURES = [
  {
    icon: "🎓",
    title: "Organisation Intelligente",
    desc: "Dashboard personnalisé, notes, emploi du temps, alertes prédictives.",
    color: COLORS.emerald[500],
  },
  {
    icon: "🤖",
    title: "IA Générative",
    desc: "Résumés, quiz, podcasts, exercices, Prof IA — tout alimenté par l'IA.",
    color: COLORS.blue[500],
  },
  {
    icon: "👥",
    title: "Collaboration Sociale",
    desc: "Sessions co-working, chat, whiteboard, éditeur de code collaboratif.",
    color: COLORS.purple[500],
  },
  {
    icon: "📊",
    title: "Analyse Prédictive",
    desc: "Alertes intelligentes et suivi de performance académique en temps réel.",
    color: COLORS.orange[500],
  },
];

export const PresentationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // ─── Header Text ───
  const headerProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 30,
  });

  // ─── Main Description (typewriter-like) ───
  const fullText =
    "AcademiX est une plateforme académique tout-en-un qui combine organisation intelligente, intelligence artificielle générative et collaboration sociale pour maximiser les chances de réussite académique des étudiants.";
  const charCount = interpolate(frame, [20, 140], [0, fullText.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.linear,
  });
  const displayedText = fullText.slice(0, Math.floor(charCount));

  // ─── Cursor blink ───
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;

  // ─── Feature Cards ───
  const cardStartFrame = 150;

  // ─── Fade out ───
  const outOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${COLORS.slate[950]} 0%, ${COLORS.slate[900]} 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 120px",
        opacity: outOpacity,
      }}
    >
      {/* Section Label */}
      <div
        style={{
          opacity: headerProgress,
          transform: `translateY(${interpolate(headerProgress, [0, 1], [20, 0])}px)`,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            background: `${COLORS.emerald[500]}20`,
            border: `1px solid ${COLORS.emerald[500]}30`,
            borderRadius: 30,
            padding: "8px 24px",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: COLORS.emerald[400],
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            🚀 Notre Vision
          </span>
        </div>
      </div>

      {/* Main Text Block */}
      <div
        style={{
          maxWidth: 1100,
          textAlign: "center",
          marginBottom: 60,
          minHeight: 120,
        }}
      >
        <p
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: COLORS.white,
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          {displayedText}
          {cursorVisible && frame < 150 && (
            <span
              style={{
                color: COLORS.emerald[400],
                fontWeight: 200,
              }}
            >
              |
            </span>
          )}
        </p>
      </div>

      {/* Feature Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          width: "100%",
          maxWidth: 1100,
        }}
      >
        {FEATURES.map((feature, i) => {
          const cardProgress = spring({
            frame: frame - (cardStartFrame + i * 15),
            fps,
            config: { damping: 200 },
            durationInFrames: 25,
          });
          const cardY = interpolate(cardProgress, [0, 1], [50, 0]);

          return (
            <div
              key={i}
              style={{
                opacity: cardProgress,
                transform: `translateY(${cardY}px)`,
                background: `${COLORS.slate[800]}cc`,
                border: `1px solid ${COLORS.slate[700]}`,
                borderRadius: 24,
                padding: "32px 28px",
                display: "flex",
                alignItems: "flex-start",
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: `${feature.color}15`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  flexShrink: 0,
                }}
              >
                {feature.icon}
              </div>
              <div>
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: COLORS.white,
                    margin: "0 0 8px 0",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: COLORS.slate[400],
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
