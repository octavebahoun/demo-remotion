/**
 * Scene 9 — Profil Étudiant (8s / 240 frames)
 * Reproduit fidèlement le design de StudentProfil.jsx:
 *   - Header gradient bleu→violet avec avatar + nom
 *   - General Info card à gauche (1/3)
 *   - Current Enrollment table à droite (2/3)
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
  Easing,
} from "remotion";
import { COLORS, DARK } from "../utils/theme";
import { studentProfile, dashboardStats } from "../mocks/studentData";

const GENERAL_INFO = [
  { icon: "🏛️", label: "University", value: studentProfile.departement },
  { icon: "🎓", label: "Major / Filière", value: studentProfile.filiere },
  { icon: "#️⃣", label: "Student ID", value: studentProfile.matricule },
  { icon: "📧", label: "Email", value: studentProfile.email, isLink: true },
  { icon: "📍", label: "Campus", value: "Campus Principal" },
];

const ENROLLMENT_DATA = [
  { initial: "A", nom: "Algorithmique Avancée", id: "MAT-301", moyenne: 16.5, coefficient: 4 },
  { initial: "B", nom: "Base de Données", id: "INF-205", moyenne: 14.75, coefficient: 3 },
  { initial: "R", nom: "Réseaux Informatiques", id: "INF-302", moyenne: 17.0, coefficient: 2 },
  { initial: "A", nom: "Analyse Mathématique", id: "MAT-201", moyenne: 15.25, coefficient: 4 },
  { initial: "A", nom: "Anglais Technique", id: "LNG-101", moyenne: 18.0, coefficient: 2 },
];

export const ProfilScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // ─── Header card entrance ───
  const headerProgress = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 25 });

  // ─── Avatar scale (bouncy) ───
  const avatarScale = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 80 }, durationInFrames: 35 });

  // ─── General info card ───
  const infoCardProgress = spring({ frame: frame - 20, fps, config: { damping: 200 }, durationInFrames: 20 });

  // ─── Enrollment card ───
  const enrollmentProgress = spring({ frame: frame - 30, fps, config: { damping: 200 }, durationInFrames: 20 });

  // ─── Academic Standing bar animation ───
  const barWidth = interpolate(frame, [80, 140], [0, (dashboardStats.moyenne_generale / 20) * 100], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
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
        {["⊞ Dashboard", "🎓 Sessions", "📄 Notes", "📅 Emploi du temps", "🧠 AI Revision"].map((label, i) => (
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
          <span>👤</span><span>Profil</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1, maxWidth: 1200 }}>

        {/* ═══ Header Profile Card (gradient) ═══ */}
        <div
          style={{
            opacity: headerProgress,
            transform: `translateY(${interpolate(headerProgress, [0, 1], [25, 0])}px)`,
            background: "linear-gradient(135deg, #3b82f6, #a855f7, #6366f1)",
            borderRadius: 24,
            padding: "36px 40px",
            color: COLORS.white,
            position: "relative",
            overflow: "hidden",
            marginBottom: 28,
          }}
        >
          {/* Decorative graduation cap */}
          <div style={{ position: "absolute", top: -10, right: 20, fontSize: 100, opacity: 0.15 }}>
            🎓
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              {/* Avatar */}
              <div
                style={{
                  width: 88, height: 88, borderRadius: "50%",
                  background: "rgba(255,255,255,0.2)",
                  border: "4px solid rgba(255,255,255,0.8)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 34, fontWeight: 900, fontStyle: "italic",
                  transform: `scale(${avatarScale})`,
                  position: "relative",
                }}
              >
                {studentProfile.avatar_initials}
                {/* Green dot */}
                <div style={{
                  position: "absolute", bottom: 4, right: 4,
                  width: 18, height: 18, borderRadius: "50%",
                  background: COLORS.emerald[500], border: "3px solid white",
                }} />
              </div>

              <div>
                <h1 style={{ fontSize: 30, fontWeight: 900, margin: "0 0 6px", letterSpacing: "-0.02em" }}>
                  {studentProfile.prenom} {studentProfile.nom}
                </h1>
                <p style={{ fontSize: 13, fontWeight: 700, opacity: 0.85, textTransform: "uppercase", letterSpacing: "0.12em", margin: 0 }}>
                  {studentProfile.filiere} • Class of 2029
                </p>
              </div>
            </div>

            {/* Edit Profile Button */}
            <div style={{
              background: "rgba(255,255,255,0.2)",
              borderRadius: 14, padding: "12px 24px",
              display: "flex", alignItems: "center", gap: 8,
              fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em",
            }}>
              <span>✏️</span>
              <span>Edit Profile</span>
            </div>
          </div>
        </div>

        {/* ═══ Two-column layout ═══ */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 24 }}>

          {/* ── General Info Card (left) ── */}
          <div
            style={{
              opacity: infoCardProgress,
              transform: `translateY(${interpolate(infoCardProgress, [0, 1], [20, 0])}px)`,
              background: DARK.card,
              borderRadius: 24,
              padding: "32px 28px",
              border: `1px solid ${DARK.border}`,
            }}
          >
            {/* Section header */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `${COLORS.blue[500]}15`, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 900, fontStyle: "italic", color: COLORS.blue[500],
              }}>
                i
              </div>
              <span style={{ fontSize: 11, fontWeight: 900, color: DARK.text, textTransform: "uppercase", letterSpacing: "0.12em" }}>
                General Info
              </span>
            </div>

            {/* Info Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {GENERAL_INFO.map((item, i) => {
                const itemProgress = spring({
                  frame: frame - (35 + i * 10),
                  fps, config: { damping: 200 }, durationInFrames: 18,
                });
                return (
                  <div
                    key={i}
                    style={{
                      display: "flex", gap: 14,
                      opacity: itemProgress,
                      transform: `translateX(${interpolate(itemProgress, [0, 1], [20, 0])}px)`,
                    }}
                  >
                    <span style={{ fontSize: 16, marginTop: 2, opacity: 0.6 }}>{item.icon}</span>
                    <div>
                      <div style={{
                        fontSize: 10, fontWeight: 900, color: DARK.textMuted,
                        textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 4,
                      }}>
                        {item.label}
                      </div>
                      <div style={{
                        fontSize: 14, fontWeight: 700,
                        color: item.isLink ? COLORS.blue[400] : DARK.text,
                        lineHeight: 1.3,
                      }}>
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Academic Standing section */}
            <div style={{
              marginTop: 28, paddingTop: 24,
              borderTop: `1px solid ${DARK.border}`,
            }}>
              <div style={{
                fontSize: 10, fontWeight: 900, color: DARK.textMuted,
                textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10,
              }}>
                Academic Standing
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 10 }}>
                <span style={{ fontSize: 18, fontWeight: 900, fontStyle: "italic", color: DARK.text }}>
                  AVG: {dashboardStats.moyenne_generale.toFixed(2)}
                </span>
                <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500] }}>
                  {dashboardStats.moyenne_generale >= 15 ? "Excellent" : "Bien"}
                </span>
              </div>
              <div style={{
                width: "100%", height: 8, borderRadius: 4,
                background: DARK.border, overflow: "hidden",
              }}>
                <div style={{
                  height: "100%", borderRadius: 4,
                  background: dashboardStats.moyenne_generale >= 14 ? COLORS.emerald[500] : COLORS.orange[500],
                  width: `${barWidth}%`,
                }} />
              </div>
            </div>
          </div>

          {/* ── Current Enrollment Table (right) ── */}
          <div
            style={{
              opacity: enrollmentProgress,
              transform: `translateY(${interpolate(enrollmentProgress, [0, 1], [20, 0])}px)`,
              background: DARK.card,
              borderRadius: 24,
              padding: "32px 28px",
              border: `1px solid ${DARK.border}`,
            }}
          >
            {/* Section header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: `${COLORS.purple[500]}15`, color: COLORS.purple[400],
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                }}>
                  📘
                </div>
                <span style={{ fontSize: 11, fontWeight: 900, color: DARK.text, textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  Current Enrollment
                </span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.blue[500] }}>
                View All →
              </span>
            </div>

            {/* Table Header */}
            <div style={{
              display: "grid", gridTemplateColumns: "auto 2fr 1fr 1fr",
              gap: 16, paddingBottom: 16,
              borderBottom: `1px solid ${DARK.border}`,
              marginBottom: 4,
            }}>
              {["Matière", "Cours", "Moyenne", "Coeff."].map((h) => (
                <span key={h} style={{
                  fontSize: 10, fontWeight: 900, color: DARK.textMuted,
                  letterSpacing: "0.15em", textTransform: "uppercase",
                  textAlign: h === "Moyenne" || h === "Coeff." ? "center" : "left",
                }}>
                  {h}
                </span>
              ))}
            </div>

            {/* Table Rows */}
            {ENROLLMENT_DATA.map((matiere, i) => {
              const rowProgress = spring({
                frame: frame - (50 + i * 15),
                fps, config: { damping: 200 }, durationInFrames: 20,
              });

              return (
                <div
                  key={i}
                  style={{
                    display: "grid", gridTemplateColumns: "auto 2fr 1fr 1fr",
                    gap: 16, padding: "14px 0",
                    borderBottom: i < ENROLLMENT_DATA.length - 1 ? `1px solid ${DARK.cardAlt}` : "none",
                    opacity: rowProgress,
                    transform: `translateX(${interpolate(rowProgress, [0, 1], [30, 0])}px)`,
                    alignItems: "center",
                  }}
                >
                  {/* Initial circle */}
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: `${COLORS.blue[500]}15`, color: COLORS.blue[400],
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 900,
                  }}>
                    {matiere.initial}
                  </div>

                  {/* Course name + ID */}
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: DARK.text, marginBottom: 2 }}>
                      {matiere.nom}
                    </div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: DARK.textMuted }}>
                      ID: {matiere.id}
                    </div>
                  </div>

                  {/* Moyenne */}
                  <div style={{ textAlign: "center" }}>
                    <span style={{ fontSize: 16, fontWeight: 900, fontStyle: "italic", color: DARK.text }}>
                      {matiere.moyenne.toFixed(2)}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: DARK.textMuted, marginLeft: 2 }}>
                      /20
                    </span>
                  </div>

                  {/* Coefficient */}
                  <div style={{ textAlign: "center", fontSize: 16, fontWeight: 900, fontStyle: "italic", color: DARK.text }}>
                    {matiere.coefficient}
                  </div>
                </div>
              );
            })}

            {/* Footer */}
            <div style={{
              marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: DARK.textMuted }}>
                Showing {ENROLLMENT_DATA.length} courses
              </span>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{
                  padding: "6px 14px", borderRadius: 10,
                  border: `1px solid ${DARK.border}`,
                  fontSize: 12, fontWeight: 700, color: DARK.textSecondary,
                }}>
                  Previous
                </div>
                <div style={{
                  padding: "6px 16px", borderRadius: 10,
                  background: COLORS.blue[600], color: COLORS.white,
                  fontSize: 12, fontWeight: 700,
                }}>
                  Next
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Label */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>
            👤 Profil étudiant — Informations & Parcours
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
