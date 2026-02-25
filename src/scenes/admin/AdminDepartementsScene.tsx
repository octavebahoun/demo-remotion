/**
 * AdminDepartementsScene — Gestion des départements (DARK MODE)
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile } from "remotion";
import { COLORS, DARK } from "../../utils/theme";
import { adminDepartements, adminSidebarItems } from "../../mocks/videoData";

const ICON_MAP: Record<string, string> = { LayoutGrid: "⊞", Building2: "🏛️", UserCog: "👤" };

export const AdminDepartementsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
      {/* Sidebar */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 260, background: DARK.card, borderRight: `1px solid ${DARK.border}`, padding: "28px 24px" }}>
        <Img src={staticFile("logo-dark.svg")} style={{ height: 48, width: "auto", marginBottom: 16 }} />
        <div style={{ fontSize: 10, fontWeight: 800, color: DARK.sectionLabel, textTransform: "uppercase", letterSpacing: "0.15em", padding: "8px 16px", marginBottom: 12 }}>Admin Control</div>
        {adminSidebarItems.map((item, i) => (
          <div key={item.id} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 14,
            background: i === 1 ? `${COLORS.emerald[500]}15` : "transparent",
            color: i === 1 ? COLORS.emerald[500] : DARK.textSecondary,
            fontWeight: 600, fontSize: 14, position: "relative", marginBottom: 4,
          }}>
            {i === 1 && <div style={{ position: "absolute", left: 0, width: 4, height: 32, borderRadius: "0 8px 8px 0", background: COLORS.emerald[500] }} />}
            <span>{ICON_MAP[item.iconName] || "•"}</span><span>{item.label}</span>
          </div>
        ))}
      </div>

      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, opacity: spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 }) }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>Gestion des Départements</h1>
            <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500], letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>6 Départements Enregistrés</p>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ background: COLORS.emerald[500], color: COLORS.white, fontWeight: 700, fontSize: 12, padding: "12px 24px", borderRadius: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <span>+</span><span>Ajouter un département</span>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.emerald[500], color: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>SA</div>
          </div>
        </div>

        {/* Department Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {adminDepartements.map((dept, i) => {
            const cardProgress = spring({ frame: frame - (20 + i * 12), fps, config: { damping: 200 }, durationInFrames: 25 });
            return (
              <div key={dept.id} style={{
                opacity: cardProgress, transform: `translateY(${interpolate(cardProgress, [0, 1], [30, 0])}px)`,
                background: DARK.card, borderRadius: 24, padding: "28px 24px", border: `1px solid ${DARK.border}`,
                position: "relative", overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: dept.color }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 16, background: `${dept.color}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🏛️</div>
                  <span style={{ fontSize: 10, fontWeight: 900, color: dept.color, background: `${dept.color}15`, padding: "4px 12px", borderRadius: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>{dept.code}</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 900, color: DARK.text, margin: "0 0 6px", textTransform: "uppercase", fontStyle: "italic", letterSpacing: "-0.02em" }}>{dept.nom}</h3>
                <p style={{ fontSize: 12, fontWeight: 600, color: DARK.textSecondary, margin: "0 0 20px" }}>Chef: {dept.chef}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ background: DARK.cardAlt, borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ fontSize: 20, fontWeight: 900, fontStyle: "italic", color: DARK.text }}>{dept.filieres}</div>
                    <div style={{ fontSize: 9, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.12em" }}>Filières</div>
                  </div>
                  <div style={{ background: DARK.cardAlt, borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ fontSize: 20, fontWeight: 900, fontStyle: "italic", color: DARK.text }}>{dept.etudiants}</div>
                    <div style={{ fontSize: 9, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.12em" }}>Étudiants</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                  <div style={{ flex: 1, background: DARK.cardAlt, color: DARK.textSecondary, fontWeight: 700, fontSize: 11, padding: "10px", borderRadius: 12, textAlign: "center" }}>👁 Voir</div>
                  <div style={{ flex: 1, background: DARK.cardAlt, color: DARK.textSecondary, fontWeight: 700, fontSize: 11, padding: "10px", borderRadius: 12, textAlign: "center" }}>✏️ Éditer</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>🏛️ Gestion des 6 départements de l'université</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
