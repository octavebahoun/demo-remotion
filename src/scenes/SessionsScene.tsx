/**
 * Scene 7 — Sessions Co-Working (10s / 300 frames)
 * Cartes de sessions avec info participants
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
import { coworkingSessions } from "../mocks/studentData";

export const SessionsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
      {/* Sidebar */}
      <div
        style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 260,
          background: DARK.card, borderRight: `1px solid ${DARK.border}`, padding: "28px 24px",
        }}
      >
        <Img src={staticFile("logo-dark.svg")} style={{ height: 48, width: "auto", marginBottom: 32 }} />
        <div style={{ padding: "14px 16px", borderRadius: 14, color: DARK.textSecondary, fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
          ⊞ Dashboard
        </div>
        <div
          style={{
            display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
            borderRadius: 14, background: `${COLORS.emerald[500]}15`, color: COLORS.emerald[500],
            fontWeight: 600, fontSize: 15, position: "relative",
          }}
        >
          <div style={{ position: "absolute", left: 0, width: 4, height: 32, borderRadius: "0 8px 8px 0", background: COLORS.emerald[500] }} />
          <span>🎓</span><span>Sessions</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, opacity: titleProgress }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>Sessions d'étude</h1>
            <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500], letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>
              Collaboration en temps réel
            </p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {/* Create button */}
            <div style={{
              background: COLORS.emerald[500], color: COLORS.white, fontWeight: 700,
              fontSize: 13, padding: "12px 24px", borderRadius: 14, display: "flex", alignItems: "center", gap: 8,
            }}>
              <span>+</span><span>Créer une session</span>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.emerald[500], color: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>
              SA
            </div>
          </div>
        </div>

        {/* Session Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          {coworkingSessions.map((session, i) => {
            const cardProgress = spring({
              frame: frame - (25 + i * 20),
              fps,
              config: { damping: 200 },
              durationInFrames: 25,
            });

            const formatColors: Record<string, { bg: string; text: string; icon: string }> = {
              video: { bg: `${COLORS.blue[500]}15`, text: COLORS.blue[500], icon: "📹" },
              chat: { bg: `${COLORS.purple[500]}15`, text: COLORS.purple[500], icon: "💬" },
            };
            const fmtStyle = formatColors[session.format] || formatColors["video"];

            // Progress bar animation
            const progressWidth = interpolate(
              frame,
              [40 + i * 20, 100 + i * 20],
              [0, (session.participants_actuels / session.max_participants) * 100],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <div
                key={session.id}
                style={{
                  opacity: cardProgress,
                  transform: `translateY(${interpolate(cardProgress, [0, 1], [40, 0])}px)`,
                   background: DARK.card,
                  borderRadius: 24,
                  padding: "28px 24px",
                  border: `1px solid ${DARK.border}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                {/* Header row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{
                    background: fmtStyle.bg, color: fmtStyle.text,
                    padding: "6px 14px", borderRadius: 10, fontSize: 11, fontWeight: 800,
                    textTransform: "uppercase", letterSpacing: "0.1em",
                    display: "flex", alignItems: "center", gap: 6,
                  }}>
                    <span>{fmtStyle.icon}</span>
                    <span>{session.format === "video" ? "Vidéo" : "Chat"}</span>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: DARK.textMuted }}>
                    {session.duree} min
                  </span>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: 18, fontWeight: 800, color: DARK.text, margin: 0, lineHeight: 1.3 }}>
                  {session.titre}
                </h3>

                {/* Description */}
                <p style={{ fontSize: 13, color: DARK.textMuted, lineHeight: 1.5, margin: 0 }}>
                  {session.description}
                </p>

                {/* Creator */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${COLORS.emerald[400]}, ${COLORS.blue[500]})`,
                    color: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: 11,
                  }}>
                    {session.createur.prenom[0]}{session.createur.nom[0]}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: DARK.textSecondary }}>
                    {session.createur.prenom} {session.createur.nom}
                  </span>
                </div>

                {/* Participants progress */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      Participants
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 800, color: DARK.text }}>
                      {session.participants_actuels}/{session.max_participants}
                    </span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: DARK.muted, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", borderRadius: 3,
                      background: `linear-gradient(90deg, ${COLORS.emerald[400]}, ${COLORS.emerald[500]})`,
                      width: `${progressWidth}%`,
                    }} />
                  </div>
                </div>

                {/* Join Button */}
                <div style={{
                  background: DARK.cardAlt, color: DARK.textSecondary, fontWeight: 700,
                  fontSize: 13, padding: "12px 20px", borderRadius: 14, textAlign: "center",
                  marginTop: "auto",
                }}>
                  Rejoindre la session →
                </div>
              </div>
            );
          })}
        </div>

        {/* Label */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>
            🎓 Sessions de co-working collaboratif
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
