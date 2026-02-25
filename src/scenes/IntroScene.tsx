/**
 * Scene 1 — Intro (5s / 150 frames)
 * Logo AcademiX + nom du projet + tagline
 * Animations: logo scale spring, title fade + slide, particles
 */
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
  interpolate,
  spring,
} from "remotion";
import { COLORS, GRADIENTS } from "../utils/theme";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // ─── Logo Animation ───
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
    durationInFrames: 40,
  });

  const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ─── Title Animation ───
  const titleProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 },
    durationInFrames: 30,
  });
  const titleY = interpolate(titleProgress, [0, 1], [40, 0]);
  const titleOpacity = titleProgress;

  // ─── Tagline Animation ───
  const taglineProgress = spring({
    frame: frame - 40,
    fps,
    config: { damping: 200 },
    durationInFrames: 25,
  });
  const taglineY = interpolate(taglineProgress, [0, 1], [30, 0]);
  const taglineOpacity = taglineProgress;

  // ─── Badge Animation ───
  const badgeProgress = spring({
    frame: frame - 60,
    fps,
    config: { damping: 200 },
    durationInFrames: 20,
  });

  // ─── Background Glow Animation ───
  const glowScale = interpolate(frame, [0, durationInFrames], [0.8, 1.2], {
    extrapolateRight: "clamp",
  });
  const glowOpacity = interpolate(frame, [0, 30], [0, 0.4], {
    extrapolateRight: "clamp",
  });

  // ─── Fade out at end ───
  const outOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // ─── Floating particles ───
  const particles = Array.from({ length: 20 }, (_, i) => {
    const x = (i * 137.5) % 100;
    const baseY = (i * 97.3) % 100;
    const y = baseY - (frame * (0.3 + (i % 5) * 0.1)) % 120;
    const size = 2 + (i % 4) * 2;
    const particleOpacity = interpolate(
      frame,
      [i * 3, i * 3 + 30],
      [0, 0.3 + (i % 3) * 0.1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    return { x, y, size, opacity: particleOpacity };
  });

  return (
    <AbsoluteFill
      style={{
        background: GRADIENTS.hero,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: outOpacity,
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.emerald[500]}33 0%, transparent 70%)`,
          transform: `scale(${glowScale})`,
          opacity: glowOpacity,
        }}
      />

      {/* Floating Particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: COLORS.emerald[400],
            opacity: p.opacity,
          }}
        />
      ))}

      {/* Center Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <div
          style={{
            transform: `scale(${logoScale})`,
            opacity: logoOpacity,
          }}
        >
          <Img
            src={staticFile("logo-dark.svg")}
            style={{ width: 280, height: "auto" }}
          />
        </div>

        {/* Title */}
        <div
          style={{
            transform: `translateY(${titleY}px)`,
            opacity: titleOpacity,
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: COLORS.slate[400],
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            Plateforme Académique Intelligente
          </h1>
        </div>

        {/* Tagline */}
        <div
          style={{
            transform: `translateY(${taglineY}px)`,
            opacity: taglineOpacity,
            textAlign: "center",
            maxWidth: 700,
          }}
        >
          <p
            style={{
              fontSize: 20,
              color: COLORS.slate[500],
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            IA Générative · Collaboration Sociale · Analyse Prédictive
          </p>
        </div>

        {/* Hackathon Badge */}
        <div
          style={{
            opacity: badgeProgress,
            transform: `scale(${badgeProgress})`,
            marginTop: 16,
          }}
        >
          <div
            style={{
              background: `${COLORS.emerald[500]}20`,
              border: `1px solid ${COLORS.emerald[500]}40`,
              borderRadius: 40,
              padding: "10px 28px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: COLORS.emerald[500],
              }}
            />
            <span
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: COLORS.emerald[400],
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              HackByIFRI 2026 — Team D'Excellence
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
