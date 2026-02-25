/**
 * Scene 10 — Outro (10s / 300 frames)
 * Message final + équipe + contact
 */
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
} from "remotion";
import { COLORS, GRADIENTS } from "../utils/theme";

const TEAM_MEMBERS = [
  { name: "Hanna BIAOU", role: "Frontend & Designer", emoji: "🎨" },
  { name: "Mourchid FOLARIN", role: "Backend Laravel", emoji: "⚙️" },
  { name: "Octave BAHOUN", role: "Fullstack · Node.js + Python IA", emoji: "🚀" },
];

const TECH_STACK = [
  { name: "React", icon: "⚛️" },
  { name: "Laravel", icon: "🔴" },
  { name: "Node.js", icon: "🟢" },
  { name: "FastAPI", icon: "🐍" },
  { name: "Socket.io", icon: "🔌" },
  { name: "MySQL", icon: "🗄️" },
];

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // ─── Logo ───
  const logoProgress = spring({ frame, fps, config: { damping: 12, stiffness: 80 }, durationInFrames: 35 });

  // ─── Title ───
  const titleProgress = spring({ frame: frame - 20, fps, config: { damping: 200 }, durationInFrames: 25 });

  // ─── Team cards ───
  const teamStartFrame = 50;

  // ─── Tech stack ───
  const techStartFrame = 120;

  // ─── CTA ───
  const ctaProgress = spring({ frame: frame - 180, fps, config: { damping: 200 }, durationInFrames: 25 });

  // ─── Particles ───
  const particles = Array.from({ length: 15 }, (_, i) => {
    const x = (i * 137.5) % 100;
    const baseY = (i * 97.3) % 100;
    const y = baseY - ((frame * (0.2 + (i % 5) * 0.08)) % 120);
    const size = 2 + (i % 3) * 2;
    const particleOpacity = interpolate(frame, [i * 4, i * 4 + 20], [0, 0.2], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    return { x, y, size, opacity: particleOpacity };
  });

  // ─── Background glow pulse ───
  const glowScale = interpolate(frame, [0, durationInFrames], [0.9, 1.3], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: GRADIENTS.hero,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 100px",
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          width: 500, height: 500, borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.emerald[500]}25 0%, transparent 70%)`,
          transform: `scale(${glowScale})`, opacity: 0.5,
        }}
      />

      {/* Particles */}
      {particles.map((p, i) => (
        <div key={i} style={{
          position: "absolute", left: `${p.x}%`, top: `${p.y}%`,
          width: p.size, height: p.size, borderRadius: "50%",
          backgroundColor: COLORS.emerald[400], opacity: p.opacity,
        }} />
      ))}

      {/* Logo */}
      <div style={{ opacity: logoProgress, transform: `scale(${logoProgress})`, marginBottom: 20, zIndex: 10 }}>
        <Img src={staticFile("logo-dark.svg")} style={{ width: 200, height: "auto" }} />
      </div>

      {/* Thank You Title */}
      <div style={{
        opacity: titleProgress,
        transform: `translateY(${interpolate(titleProgress, [0, 1], [30, 0])}px)`,
        textAlign: "center", zIndex: 10, marginBottom: 40,
      }}>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: COLORS.white, margin: "0 0 12px", letterSpacing: "-0.02em" }}>
          Merci pour votre attention
        </h1>
        <p style={{ fontSize: 18, color: COLORS.slate[400], margin: 0, fontWeight: 500 }}>
          Hackathon IFRI 2026 — Team D'Excellence
        </p>
      </div>

      {/* Team Members */}
      <div style={{ display: "flex", gap: 24, marginBottom: 36, zIndex: 10 }}>
        {TEAM_MEMBERS.map((member, i) => {
          const memberProgress = spring({
            frame: frame - (teamStartFrame + i * 15),
            fps,
            config: { damping: 200 },
            durationInFrames: 25,
          });
          return (
            <div
              key={i}
              style={{
                opacity: memberProgress,
                transform: `translateY(${interpolate(memberProgress, [0, 1], [25, 0])}px)`,
                background: `${COLORS.slate[800]}cc`,
                border: `1px solid ${COLORS.slate[700]}`,
                borderRadius: 20,
                padding: "20px 28px",
                display: "flex", alignItems: "center", gap: 14,
                minWidth: 260,
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 14,
                background: `${COLORS.emerald[500]}20`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22,
              }}>
                {member.emoji}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: COLORS.white, marginBottom: 2 }}>
                  {member.name}
                </div>
                <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.slate[400] }}>
                  {member.role}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tech Stack */}
      <div style={{ display: "flex", gap: 14, marginBottom: 36, zIndex: 10 }}>
        {TECH_STACK.map((tech, i) => {
          const techProgress = spring({
            frame: frame - (techStartFrame + i * 8),
            fps,
            config: { damping: 200 },
            durationInFrames: 20,
          });
          return (
            <div
              key={i}
              style={{
                opacity: techProgress,
                transform: `scale(${techProgress})`,
                background: `${COLORS.slate[800]}99`,
                border: `1px solid ${COLORS.slate[700]}`,
                borderRadius: 14,
                padding: "10px 18px",
                display: "flex", alignItems: "center", gap: 8,
              }}
            >
              <span style={{ fontSize: 16 }}>{tech.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.slate[300] }}>{tech.name}</span>
            </div>
          );
        })}
      </div>

      {/* CTA / URL */}
      <div style={{
        opacity: ctaProgress,
        transform: `translateY(${interpolate(ctaProgress, [0, 1], [20, 0])}px)`,
        zIndex: 10, textAlign: "center",
      }}>
        <div style={{
          background: COLORS.emerald[500],
          color: COLORS.white,
          fontWeight: 800,
          fontSize: 15,
          padding: "16px 40px",
          borderRadius: 18,
          marginBottom: 16,
          letterSpacing: "0.05em",
        }}>
          team-d-excellence-hackbyifri-2026.vercel.app
        </div>
        <p style={{ fontSize: 13, color: COLORS.slate[500], fontWeight: 600 }}>
          MVP validé le 24 Février 2026
        </p>
      </div>
    </AbsoluteFill>
  );
};
