/**
 * Scene 3 — Navigation simulée (10s / 300 frames)
 * Montre la sidebar + transition vers le dashboard
 * Simule un clic sur les menus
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
import { COLORS, DARK } from "../utils/theme";
import { sidebarItems, studentProfile } from "../mocks/studentData";

const ICON_MAP: Record<string, string> = {
  LayoutGrid: "⊞",
  GraduationCap: "🎓",
  FileText: "📄",
  Calendar: "📅",
  BrainCircuit: "🧠",
  User: "👤",
};

export const NavigationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // ─── Sidebar slide in ───
  const sidebarProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 25,
  });
  const sidebarX = interpolate(sidebarProgress, [0, 1], [-260, 0]);

  // ─── Active item cycling (simulated navigation) ───
  const activeIndex = Math.min(
    5,
    Math.floor(
      interpolate(frame, [40, durationInFrames - 30], [0, 5.99], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );

  // ─── Content area ───
  const contentProgress = spring({
    frame: frame - 15,
    fps,
    config: { damping: 200 },
    durationInFrames: 20,
  });

  // ─── Cursor animation (simulated mouse) ───
  const cursorY = interpolate(
    frame,
    [30, 60, 100, 140, 180, 220],
    [200, 265, 330, 395, 460, 525],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorOpacity = interpolate(frame, [25, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ─── Fade out ───
  const outOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // ─── Page name display ───
  const pageNames = [
    "Dashboard",
    "Sessions d'étude",
    "Notes & Évaluations",
    "Emploi du temps",
    "AI Revision",
    "Mon Profil",
  ];

  // ─── Page name animation ───
  const pageNameProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 },
    durationInFrames: 20,
  });

  return (
    <AbsoluteFill
      style={{
        background: DARK.page,
        opacity: outOpacity,
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 260,
          background: DARK.card,
          borderRight: `1px solid ${DARK.border}`,
          transform: `translateX(${sidebarX}px)`,
          display: "flex",
          flexDirection: "column",
          zIndex: 20,
        }}
      >
        {/* Logo */}
        <div style={{ padding: "28px 24px 16px" }}>
          <Img
            src={staticFile("logo-dark.svg")}
            style={{ height: 48, width: "auto" }}
          />
        </div>

        {/* Nav Items */}
        <nav
          style={{
            flex: 1,
            padding: "8px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {sidebarItems.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 16px",
                  borderRadius: 14,
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                  position: "relative",
                  background: isActive ? `${COLORS.emerald[500]}15` : "transparent",
                  color: isActive ? COLORS.emerald[500] : DARK.textSecondary,
                  transition: "none",
                }}
              >
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      width: 4,
                      height: 32,
                      borderRadius: "0 8px 8px 0",
                      background: COLORS.emerald[500],
                    }}
                  />
                )}
                <span style={{ fontSize: 18 }}>
                  {ICON_MAP[item.iconName] || "•"}
                </span>
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>

        {/* Logout */}
        <div
          style={{
            padding: 16,
            borderTop: `1px solid ${DARK.border}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "14px 16px",
              borderRadius: 14,
              color: COLORS.red[500],
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            <span>🚪</span>
            <span>Déconnexion</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div
        style={{
          marginLeft: 260,
          flex: 1,
          padding: "40px 60px",
          opacity: contentProgress,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 40,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 36,
                fontWeight: 900,
                color: DARK.text,
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              {pageNames[activeIndex]}
            </h1>
            <p
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: COLORS.emerald[500],
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: 6,
              }}
            >
              {studentProfile.filiere} · {studentProfile.semestre}
            </p>
          </div>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: COLORS.emerald[500],
              color: COLORS.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            {studentProfile.avatar_initials}
          </div>
        </div>

        {/* Mock content placeholder */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1fr",
            gap: 20,
          }}
        >
          {[0, 1, 2, 3].map((i) => {
            const cardProgress = spring({
              frame: frame - (30 + i * 8),
              fps,
              config: { damping: 200 },
              durationInFrames: 20,
            });
            return (
              <div
                key={i}
                style={{
                  opacity: cardProgress,
                  transform: `translateY(${interpolate(cardProgress, [0, 1], [30, 0])}px)`,
                  background: DARK.card,
                  borderRadius: 20,
                  padding: 24,
                  height: 120,
                  border: `1px solid ${DARK.border}`,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 8,
                    borderRadius: 4,
                    background: DARK.borderSubtle,
                    marginBottom: 16,
                  }}
                />
                <div
                  style={{
                    width: 80,
                    height: 28,
                    borderRadius: 4,
                    background: DARK.muted,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Large content blocks */}
        <div
          style={{
            marginTop: 24,
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 20,
          }}
        >
          {[0, 1].map((i) => {
            const blockProgress = spring({
              frame: frame - (60 + i * 12),
              fps,
              config: { damping: 200 },
              durationInFrames: 20,
            });
            return (
              <div
                key={i}
                style={{
                  opacity: blockProgress,
                  background: DARK.card,
                  borderRadius: 24,
                  padding: 32,
                  height: 300,
                  border: `1px solid ${DARK.border}`,
                }}
              >
                <div
                  style={{
                    width: 120,
                    height: 8,
                    borderRadius: 4,
                    background: DARK.borderSubtle,
                    marginBottom: 12,
                  }}
                />
                <div
                  style={{
                    width: 80,
                    height: 6,
                    borderRadius: 4,
                    background: DARK.muted,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Animated Cursor */}
      <div
        style={{
          position: "absolute",
          left: 130,
          top: cursorY,
          zIndex: 50,
          opacity: cursorOpacity,
          transform: "translate(-50%, -50%)",
        }}
      >
        {/* Cursor */}
        <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
          <path
            d="M5 1L5 20L10 15.5L15 22L18 20L13 13.5L19 12L5 1Z"
            fill={DARK.text}
            stroke={DARK.card}
            strokeWidth="2"
          />
        </svg>
        {/* Click ripple */}
        {frame % 50 < 10 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 30,
              height: 30,
              borderRadius: "50%",
              border: `2px solid ${COLORS.emerald[500]}`,
              opacity: interpolate(frame % 50, [0, 10], [0.6, 0]),
              transform: `scale(${interpolate(frame % 50, [0, 10], [0.5, 2])})`,
            }}
          />
        )}
      </div>

      {/* Label overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: `translateX(-50%) translateY(${interpolate(pageNameProgress, [0, 1], [20, 0])}px)`,
          opacity: pageNameProgress,
          background: `${COLORS.slate[900]}ee`,
          borderRadius: 16,
          padding: "12px 32px",
          zIndex: 30,
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: COLORS.emerald[400],
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Navigation intuitive entre les modules
        </span>
      </div>
    </AbsoluteFill>
  );
};
