/**
 * Scene 6 — Emploi du Temps (10s / 300 frames)
 * Grille semaine avec cours colorés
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
import { weekSchedule, studentProfile } from "../mocks/studentData";

const TYPE_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  CM: {
    bg: `${COLORS.blue[500]}15`,
    border: COLORS.blue[500],
    text: COLORS.blue[400],
  },
  TD: {
    bg: `${COLORS.emerald[500]}15`,
    border: COLORS.emerald[500],
    text: COLORS.emerald[400],
  },
  TP: {
    bg: `${COLORS.purple[500]}15`,
    border: COLORS.purple[500],
    text: COLORS.purple[400],
  },
};

const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];

export const EmploiTempsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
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
          padding: "28px 24px",
        }}
      >
        <Img src={staticFile("logo-dark.svg")} style={{ height: 48, width: "auto", marginBottom: 32 }} />
        {["⊞ Dashboard", "🎓 Sessions", "📄 Notes"].map((label, i) => (
          <div key={i} style={{ padding: "14px 16px", borderRadius: 14, color: DARK.textSecondary, fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
            {label}
          </div>
        ))}
        <div
          style={{
            display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
            borderRadius: 14, background: `${COLORS.emerald[500]}15`, color: COLORS.emerald[500],
            fontWeight: 600, fontSize: 15, position: "relative",
          }}
        >
          <div style={{ position: "absolute", left: 0, width: 4, height: 32, borderRadius: "0 8px 8px 0", background: COLORS.emerald[500] }} />
          <span>📅</span>
          <span>Emploi du temps</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        {/* Header */}
        <div
          style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: 32, opacity: titleProgress,
          }}
        >
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>
              Emploi du Temps
            </h1>
            <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500], letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>
              {studentProfile.filiere} · {studentProfile.semestre}
            </p>
          </div>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.emerald[500], color: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>
            SA
          </div>
        </div>

        {/* Schedule Grid Card */}
        <div
          style={{
            background: DARK.card, borderRadius: 24, padding: "24px 28px",
            border: `1px solid ${DARK.border}`,
            opacity: spring({ frame: frame - 15, fps, config: { damping: 200 }, durationInFrames: 20 }),
          }}
        >
          {/* Day Headers */}
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${DAYS.length}, 1fr)`, gap: 16, marginBottom: 24 }}>
            {DAYS.map((day) => (
              <div key={day} style={{ textAlign: "center", paddingBottom: 12, borderBottom: `1px solid ${DARK.border}` }}>
                <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: DARK.textMuted }}>
                  {day}
                </span>
              </div>
            ))}
          </div>

          {/* Day Columns */}
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${DAYS.length}, 1fr)`, gap: 16, minHeight: 400 }}>
            {DAYS.map((day, di) => {
              const dayCourses = weekSchedule.filter((c) => c.day === day);
              return (
                <div key={day} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {dayCourses.map((course, ci) => {
                    const courseProgress = spring({
                      frame: frame - (30 + di * 10 + ci * 8),
                      fps,
                      config: { damping: 200 },
                      durationInFrames: 20,
                    });
                    const colors = TYPE_COLORS[course.type] || TYPE_COLORS["CM"];

                    return (
                      <div
                        key={course.id}
                        style={{
                          opacity: courseProgress,
                          transform: `translateY(${interpolate(courseProgress, [0, 1], [20, 0])}px)`,
                          background: colors.bg,
                          borderLeft: `4px solid ${colors.border}`,
                          borderRadius: 14,
                          padding: "14px 12px",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 800, opacity: 0.7, marginBottom: 6 }}>
                          <span>{course.startTime} - {course.endTime}</span>
                          <span>{course.type}</span>
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.01em", lineHeight: 1.3, marginBottom: 8, color: colors.text }}>
                          {course.title}
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 700, opacity: 0.5 }}>
                          <span>{course.location}</span>
                          <span>{course.prof}</span>
                        </div>
                      </div>
                    );
                  })}
                  {dayCourses.length === 0 && (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
                      <span style={{ fontSize: 10, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.15em" }}>
                        Libre
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div style={{ display: "flex", gap: 24, marginTop: 24, paddingTop: 16, borderTop: `1px solid ${DARK.border}` }}>
            {Object.entries(TYPE_COLORS).map(([type, colors]) => (
              <div key={type} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: 4, background: colors.border }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: DARK.textMuted }}>
                  {type === "CM" ? "Cours Magistral" : type === "TD" ? "Travaux Dirigés" : "Travaux Pratiques"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Label */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>
            📅 Emploi du temps hebdomadaire
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
