/**
 * Scene 5 — Notes & Évaluations (10s / 300 frames)
 * Tableau de notes avec animation ligne par ligne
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
import { studentNotes, studentProfile } from "../mocks/studentData";

export const NotesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 20,
  });

  const outOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
      {/* Sidebar hint */}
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
        {/* Inactive items */}
        {["⊞ Dashboard", "🎓 Sessions"].map((label, i) => (
          <div
            key={i}
            style={{
              padding: "14px 16px",
              borderRadius: 14,
              color: DARK.textSecondary,
              fontWeight: 600,
              fontSize: 14,
              marginBottom: 4,
            }}
          >
            {label}
          </div>
        ))}
        {/* Active */}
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
          <span>📄</span>
          <span>Notes</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 32,
            opacity: titleProgress,
          }}
        >
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>
              Notes & Évaluations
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

        {/* Notes Table Card */}
        <div
          style={{
            background: DARK.card,
            borderRadius: 24,
            padding: "32px",
            border: `1px solid ${DARK.border}`,
            opacity: spring({
              frame: frame - 15,
              fps,
              config: { damping: 200 },
              durationInFrames: 20,
            }),
          }}
        >
          {/* Table Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1.5fr 1fr 0.8fr 1fr",
              gap: 16,
              paddingBottom: 16,
              borderBottom: `1px solid ${DARK.border}`,
              marginBottom: 8,
            }}
          >
            {["Module", "Type d'Évaluation", "Date", "Coeff.", "Note"].map((h) => (
              <span
                key={h}
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  color: DARK.textMuted,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  textAlign: h === "Note" ? "right" : "left",
                }}
              >
                {h}
              </span>
            ))}
          </div>

          {/* Table Rows */}
          {studentNotes.map((note, i) => {
            const rowProgress = spring({
              frame: frame - (40 + i * 20),
              fps,
              config: { damping: 200 },
              durationInFrames: 20,
            });

            const isGood = note.note >= note.note_max / 2;

            return (
              <div
                key={note.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1.5fr 1fr 0.8fr 1fr",
                  gap: 16,
                  padding: "18px 0",
                  borderBottom:
                    i < studentNotes.length - 1
                      ? `1px solid ${DARK.cardAlt}`
                      : "none",
                  opacity: rowProgress,
                  transform: `translateX(${interpolate(rowProgress, [0, 1], [40, 0])}px)`,
                }}
              >
                {/* Module */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: `${COLORS.blue[500]}20`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                      flexShrink: 0,
                    }}
                  >
                    📘
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: DARK.text,
                    }}
                  >
                    {note.matiere}
                  </span>
                </div>

                {/* Type */}
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: DARK.textSecondary,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {note.type_evaluation}
                </span>

                {/* Date */}
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: DARK.textMuted,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {new Date(note.date).toLocaleDateString("fr-FR")}
                </span>

                {/* Coeff */}
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 900,
                    color: DARK.text,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {note.coefficient}
                </span>

                {/* Note */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                  }}
                >
                  <span
                    style={{
                      fontSize: 18,
                      fontWeight: 900,
                      fontStyle: "italic",
                      color: isGood ? COLORS.emerald[500] : COLORS.red[500],
                    }}
                  >
                    {note.note.toFixed(2)}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: DARK.textMuted,
                      marginLeft: 4,
                    }}
                  >
                    /{note.note_max}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Label */}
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
            📄 Suivi détaillé des notes par module
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
