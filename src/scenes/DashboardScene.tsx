/**
 * Scene 4 — Dashboard principal étudiant (10s / 300 frames)
 * Stats cards animées + graphique + alerte widget
 */
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  Img,
  staticFile,
} from "remotion";
import { COLORS, DARK } from "../utils/theme";
import { dashboardStats, studentProfile } from "../mocks/studentData";

const STAT_CARDS = [
  {
    label: "Moyenne Générale",
    value: dashboardStats.moyenne_generale,
    format: (v: number) => v.toFixed(2),
    subLabel: `Objectif: ${dashboardStats.objectif_moyenne.toFixed(2)}`,
    diff: `+${(dashboardStats.moyenne_generale - dashboardStats.objectif_moyenne).toFixed(2)}`,
    diffPositive: true,
    icon: "🏆",
    accent: COLORS.emerald[500],
    accentBg: `${COLORS.emerald[500]}15`,
  },
  {
    label: "Position Classe",
    value: 0,
    format: () => dashboardStats.position_classe,
    subLabel: "Classement général",
    icon: "🥇",
    accent: COLORS.blue[500],
    accentBg: `${COLORS.blue[500]}15`,
  },
  {
    label: "Absences",
    value: dashboardStats.absences,
    format: (v: number) => `${Math.round(v)}`,
    subLabel: "Heures manquées",
    icon: "⏱",
    accent: COLORS.purple[500],
    accentBg: `${COLORS.purple[500]}15`,
  },
  {
    label: "Crédits ECTS",
    value: dashboardStats.credits_ects,
    format: (v: number) => `${Math.round(v)}/${dashboardStats.total_credits}`,
    subLabel: "Validés",
    icon: "🎖️",
    accent: COLORS.orange[500],
    accentBg: `${COLORS.orange[500]}15`,
  },
];

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // ─── Fade out ───
  const outOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // ─── Section Title ───
  const titleProgress = spring({
    frame,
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
      {/* Sidebar Hint */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 260,
          background: DARK.card,
          borderRight: `1px solid ${DARK.border}`,
          display: "flex",
          flexDirection: "column",
          padding: "28px 24px",
        }}
      >
        <Img
          src={staticFile("logo-dark.svg")}
          style={{ height: 48, width: "auto", marginBottom: 32 }}
        />
        {/* Active dashboard indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 16px",
            borderRadius: 14,
            background: `${COLORS.emerald[500]}15`,
            color: COLORS.emerald[500],
            fontWeight: 600,
            fontSize: 15,
            position: "relative",
          }}
        >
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
          <span>⊞</span>
          <span>Dashboard</span>
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          marginLeft: 260,
          padding: "40px 50px",
          flex: 1,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 32,
            opacity: titleProgress,
            transform: `translateY(${interpolate(titleProgress, [0, 1], [15, 0])}px)`,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: DARK.text,
                margin: 0,
              }}
            >
              Dashboard
            </h1>
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: COLORS.emerald[500],
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginTop: 4,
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
            SA
          </div>
        </div>

        {/* Stats Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1fr",
            gap: 20,
            marginBottom: 28,
          }}
        >
          {STAT_CARDS.map((card, i) => {
            const cardProgress = spring({
              frame: frame - (15 + i * 10),
              fps,
              config: { damping: 200 },
              durationInFrames: 25,
            });

            // Counter animation
            const counterProgress = interpolate(
              frame,
              [25 + i * 10, 70 + i * 10],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) }
            );
            const displayValue = card.value > 0
              ? card.format(card.value * counterProgress)
              : card.format(0);

            return (
              <div
                key={i}
                style={{
                  opacity: cardProgress,
                  transform: `translateY(${interpolate(cardProgress, [0, 1], [30, 0])}px)`,
                  background: DARK.card,
                  borderRadius: 20,
                  padding: "24px 20px",
                  border: `1px solid ${DARK.border}`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Background icon */}
                <div
                  style={{
                    position: "absolute",
                    right: -8,
                    top: -8,
                    fontSize: 64,
                    opacity: 0.04,
                  }}
                >
                  {card.icon}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      color: DARK.textMuted,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    {card.label}
                  </span>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 12,
                      background: card.accentBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 14,
                    }}
                  >
                    {card.icon}
                  </div>
                </div>

                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    fontStyle: "italic",
                    color: DARK.text,
                    marginBottom: 4,
                  }}
                >
                  {displayValue}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: DARK.textMuted,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {card.subLabel}
                  </span>
                  {card.diff && (
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 900,
                        color: card.diffPositive ? COLORS.emerald[500] : COLORS.red[500],
                        background: card.diffPositive ? `${COLORS.emerald[500]}15` : `${COLORS.red[500]}15`,
                        padding: "2px 8px",
                        borderRadius: 6,
                      }}
                    >
                      {card.diff}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Chart + Alert Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 20,
          }}
        >
          {/* Chart */}
          <div
            style={{
              background: DARK.card,
              borderRadius: 24,
              padding: "28px 32px",
              border: `1px solid ${DARK.border}`,
              opacity: spring({
                frame: frame - 60,
                fps,
                config: { damping: 200 },
                durationInFrames: 20,
              }),
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 900,
                    color: DARK.text,
                    margin: 0,
                    textTransform: "uppercase",
                    fontStyle: "italic",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Évolution Mensuelle
                </h3>
                <p
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: DARK.textMuted,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    margin: "4px 0 0",
                  }}
                >
                  Performance académique globale
                </p>
              </div>
              <div
                style={{
                  background: DARK.cardAlt,
                  borderRadius: 12,
                  padding: "8px 16px",
                  fontSize: 13,
                  fontWeight: 700,
                  color: DARK.textSecondary,
                }}
              >
                Semestre 2
              </div>
            </div>

            {/* SVG Chart */}
            <svg viewBox="0 0 500 180" style={{ width: "100%", height: 180 }}>
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={i}
                  x1="40"
                  y1={20 + i * 40}
                  x2="490"
                  y2={20 + i * 40}
                  stroke={DARK.border}
                  strokeWidth="1"
                />
              ))}

              {/* Animated line path */}
              {(() => {
                const points = [
                  [80, 120],
                  [160, 80],
                  [240, 140],
                  [320, 60],
                  [400, 40],
                  [460, 70],
                ];
                const lineProgress = interpolate(
                  frame,
                  [80, 180],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) }
                );

                const visiblePoints = points.slice(
                  0,
                  Math.ceil(points.length * lineProgress)
                );

                if (visiblePoints.length < 2) return null;

                const pathD =
                  visiblePoints
                    .map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]},${p[1]}`)
                    .join(" ");

                const areaD = `${pathD} L ${visiblePoints[visiblePoints.length - 1][0]},175 L ${visiblePoints[0][0]},175 Z`;

                return (
                  <>
                    <path
                      d={areaD}
                      fill={`${COLORS.emerald[500]}15`}
                    />
                    <path
                      d={pathD}
                      fill="none"
                      stroke={COLORS.emerald[500]}
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {visiblePoints.map((p, i) => (
                      <circle
                        key={i}
                        cx={p[0]}
                        cy={p[1]}
                        r="5"
                        fill={DARK.card}
                        stroke={COLORS.emerald[500]}
                        strokeWidth="3"
                      />
                    ))}
                  </>
                );
              })()}

              {/* X labels */}
              {["Jan", "Fév", "Mar", "Avr", "Mai", "Jun"].map((m, i) => (
                <text
                  key={i}
                  x={80 + i * 80}
                  y={175}
                  fill={DARK.textMuted}
                  fontSize="11"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {m}
                </text>
              ))}
            </svg>
          </div>

          {/* Alert / Info widget */}
          <div
            style={{
              background: COLORS.slate[900],
              borderRadius: 24,
              padding: "32px 28px",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              opacity: spring({
                frame: frame - 80,
                fps,
                config: { damping: 200 },
                durationInFrames: 20,
              }),
            }}
          >
            {/* Grid pattern */}
            <svg
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                opacity: 0.06,
              }}
            >
              <defs>
                <pattern
                  id="alertGrid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#alertGrid)" />
            </svg>

            {/* Lightning bolt decoration */}
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: 120,
                opacity: 0.08,
              }}
            >
              ⚡
            </div>

            <div style={{ position: "relative", zIndex: 10 }}>
              <div
                style={{
                  background: `${COLORS.emerald[500]}20`,
                  border: `1px solid ${COLORS.emerald[500]}30`,
                  borderRadius: 20,
                  padding: "6px 14px",
                  display: "inline-block",
                  marginBottom: 20,
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    color: COLORS.emerald[400],
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  Infos
                </span>
              </div>

              <h3
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  fontStyle: "italic",
                  textTransform: "uppercase",
                  color: COLORS.white,
                  margin: "0 0 12px",
                  lineHeight: 1.2,
                }}
              >
                Tout semble
                <br />
                parfait
              </h3>

              <p
                style={{
                  fontSize: 13,
                  color: COLORS.slate[300],
                  lineHeight: 1.6,
                  marginBottom: 20,
                }}
              >
                Aucune alerte en cours. Continuez sur cette belle lancée !
              </p>

              <div
                style={{
                  background: COLORS.emerald[500],
                  color: COLORS.white,
                  fontWeight: 700,
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  padding: "12px 24px",
                  borderRadius: 14,
                  display: "inline-block",
                }}
              >
                Voir les stats détaillées
              </div>
            </div>
          </div>
        </div>

        {/* Label */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            background: `${DARK.cardAlt}ee`,
            borderRadius: 16,
            padding: "12px 32px",
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: COLORS.emerald[400],
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            📊 Dashboard Étudiant — Vue d'ensemble
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
