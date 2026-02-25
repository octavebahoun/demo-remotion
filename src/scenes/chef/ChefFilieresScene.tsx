/**
 * ChefFilieresScene — Gestion des filières + Import notes (DARK MODE)
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile } from "remotion";
import { COLORS, DARK } from "../../utils/theme";
import { chefFilieres, chefImportHistory, chefSidebarItems, chefProfile } from "../../mocks/videoData";

const ICON_MAP: Record<string, string> = { LayoutGrid: "⊞", ListTree: "📂", FileText: "📄", Calendar: "📅" };
const CYCLE_COLORS: Record<string, { bg: string; text: string }> = {
  Licence: { bg: "#10b98120", text: "#10b981" },
  Master: { bg: "#3b82f620", text: "#3b82f6" },
};

export const ChefFilieresScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const isImportPhase = frame >= 180;
  const phaseProgress = spring({ frame: isImportPhase ? frame - 180 : frame, fps, config: { damping: 200 }, durationInFrames: 20 });

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
      {/* Sidebar */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 260, background: DARK.card, borderRight: `1px solid ${DARK.border}`, padding: "28px 24px" }}>
        <Img src={staticFile("logo-dark.svg")} style={{ height: 48, width: "auto", marginBottom: 16 }} />
        <div style={{ fontSize: 10, fontWeight: 800, color: DARK.sectionLabel, textTransform: "uppercase", letterSpacing: "0.15em", padding: "8px 16px", marginBottom: 12 }}>Département Control</div>
        {chefSidebarItems.map((item, i) => {
          const activeIndex = isImportPhase ? 2 : 1;
          return (
            <div key={item.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 14,
              background: i === activeIndex ? `${COLORS.emerald[500]}15` : "transparent",
              color: i === activeIndex ? COLORS.emerald[500] : DARK.textSecondary,
              fontWeight: 600, fontSize: 14, position: "relative", marginBottom: 4,
            }}>
              {i === activeIndex && <div style={{ position: "absolute", left: 0, width: 4, height: 32, borderRadius: "0 8px 8px 0", background: COLORS.emerald[500] }} />}
              <span>{ICON_MAP[item.iconName] || "•"}</span><span>{item.label}</span>
            </div>
          );
        })}
      </div>

      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, opacity: phaseProgress }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>
              {isImportPhase ? "Import CSV — Notes" : "Gestion des Filières"}
            </h1>
            <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500], letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>Département {chefProfile.departement}</p>
          </div>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.emerald[500], color: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>{chefProfile.initials}</div>
        </div>

        {!isImportPhase ? (
          /* ═══ FILIÈRES CARDS ═══ */
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {chefFilieres.map((filiere, i) => {
              const cardProgress = spring({ frame: frame - (20 + i * 15), fps, config: { damping: 200 }, durationInFrames: 25 });
              const cycleTheme = CYCLE_COLORS[filiere.cycle] || CYCLE_COLORS.Licence;
              return (
                <div key={filiere.id} style={{
                  opacity: cardProgress, transform: `translateY(${interpolate(cardProgress, [0, 1], [30, 0])}px)`,
                  background: DARK.card, borderRadius: 24, padding: "28px 24px", border: `1px solid ${DARK.border}`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 14, background: cycleTheme.bg, color: cycleTheme.text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900 }}>{filiere.code}</div>
                      <div>
                        <h3 style={{ fontSize: 16, fontWeight: 900, color: DARK.text, margin: 0, fontStyle: "italic" }}>{filiere.nom}</h3>
                        <span style={{ fontSize: 10, fontWeight: 800, color: cycleTheme.text, background: cycleTheme.bg, padding: "2px 10px", borderRadius: 8 }}>{filiere.cycle}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: 16, color: DARK.borderSubtle }}>⋯</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
                    <div style={{ background: DARK.cardAlt, borderRadius: 14, padding: "14px" }}>
                      <div style={{ fontSize: 22, fontWeight: 900, fontStyle: "italic", color: DARK.text }}>{filiere.etudiants}</div>
                      <div style={{ fontSize: 9, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.12em" }}>Étudiants</div>
                    </div>
                    <div style={{ background: DARK.cardAlt, borderRadius: 14, padding: "14px" }}>
                      <div style={{ fontSize: 22, fontWeight: 900, fontStyle: "italic", color: DARK.text }}>{filiere.matieres}</div>
                      <div style={{ fontSize: 9, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.12em" }}>Matières</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                    <div style={{ flex: 1, background: COLORS.white, color: DARK.card, fontWeight: 700, fontSize: 11, padding: "10px", borderRadius: 12, textAlign: "center", textTransform: "uppercase", letterSpacing: "0.08em" }}>📤 Import Étudiants</div>
                    <div style={{ flex: 1, background: DARK.cardAlt, color: DARK.textSecondary, fontWeight: 700, fontSize: 11, padding: "10px", borderRadius: 12, textAlign: "center" }}>📅 Emploi du temps</div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* ═══ IMPORT NOTES ═══ */
          <div>
            <div style={{
              background: DARK.card, borderRadius: 24, padding: "40px 32px", border: `1px solid ${DARK.border}`, marginBottom: 24,
              opacity: spring({ frame: frame - 185, fps, config: { damping: 200 }, durationInFrames: 20 }),
            }}>
              <div style={{ border: `2px dashed ${DARK.borderSubtle}`, borderRadius: 20, padding: "40px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <div style={{ fontSize: 36 }}>📤</div>
                <p style={{ fontSize: 15, fontWeight: 700, color: DARK.text, margin: 0 }}>Glissez votre fichier CSV ici</p>
                <p style={{ fontSize: 12, color: DARK.textMuted, margin: 0 }}>Supporté : CSV — Max 10MB</p>
              </div>
              {frame > 210 && (
                <div style={{ marginTop: 16, opacity: spring({ frame: frame - 210, fps, config: { damping: 200 }, durationInFrames: 15 }), display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                  <span style={{ fontSize: 18 }}>✅</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[500] }}>notes_GL_S2_2026.csv — 85 lignes détectées</span>
                </div>
              )}
            </div>

            <div style={{
              background: DARK.card, borderRadius: 24, padding: "28px 32px", border: `1px solid ${DARK.border}`,
              opacity: spring({ frame: frame - 230, fps, config: { damping: 200 }, durationInFrames: 20 }),
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <span style={{ fontSize: 16 }}>📋</span>
                <h3 style={{ fontSize: 14, fontWeight: 900, color: DARK.text, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>Historique d'importation</h3>
              </div>
              {chefImportHistory.map((imp, i) => {
                const rowProgress = spring({ frame: frame - (245 + i * 15), fps, config: { damping: 200 }, durationInFrames: 18 });
                return (
                  <div key={imp.id} style={{
                    display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 0.5fr 0.8fr", gap: 12, padding: "14px 0",
                    borderBottom: i < chefImportHistory.length - 1 ? `1px solid ${DARK.cardAlt}` : "none",
                    opacity: rowProgress, transform: `translateX(${interpolate(rowProgress, [0, 1], [30, 0])}px)`, alignItems: "center",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 16 }}>📄</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: DARK.text }}>{imp.filename}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: DARK.textSecondary }}>{imp.filiere}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: DARK.textMuted }}>{imp.date}</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: DARK.text }}>{imp.rows}</span>
                    <span style={{ fontSize: 10, fontWeight: 900, color: imp.statusColor, background: `${imp.statusColor}15`, padding: "4px 10px", borderRadius: 8, textAlign: "center" }}>{imp.status}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {isImportPhase ? "📄 Import CSV — Notes des étudiants" : "📂 Gestion des filières du département"}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
