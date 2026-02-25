/**
 * AdminChefsScene — Gestion des chefs de département (DARK MODE)
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile } from "remotion";
import { COLORS, DARK } from "../../utils/theme";
import { adminChefs, adminSidebarItems } from "../../mocks/videoData";

const ICON_MAP: Record<string, string> = { LayoutGrid: "⊞", Building2: "🏛️", UserCog: "👤" };

export const AdminChefsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 260, background: DARK.card, borderRight: `1px solid ${DARK.border}`, padding: "28px 24px" }}>
        <Img src={staticFile("logo-dark.svg")} style={{ height: 48, width: "auto", marginBottom: 16 }} />
        <div style={{ fontSize: 10, fontWeight: 800, color: DARK.sectionLabel, textTransform: "uppercase", letterSpacing: "0.15em", padding: "8px 16px", marginBottom: 12 }}>Admin Control</div>
        {adminSidebarItems.map((item, i) => (
          <div key={item.id} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 14,
            background: i === 2 ? `${COLORS.emerald[500]}15` : "transparent", color: i === 2 ? COLORS.emerald[500] : DARK.textSecondary,
            fontWeight: 600, fontSize: 14, position: "relative", marginBottom: 4,
          }}>
            {i === 2 && <div style={{ position: "absolute", left: 0, width: 4, height: 32, borderRadius: "0 8px 8px 0", background: COLORS.emerald[500] }} />}
            <span>{ICON_MAP[item.iconName] || "•"}</span><span>{item.label}</span>
          </div>
        ))}
      </div>

      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, opacity: spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 }) }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>Chefs de Département</h1>
            <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500], letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>Gestion & Assignment</p>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ background: COLORS.emerald[500], color: COLORS.white, fontWeight: 700, fontSize: 12, padding: "12px 24px", borderRadius: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <span>+</span><span>Assigner un chef</span>
            </div>
          </div>
        </div>

        {/* Chefs Table Card */}
        <div style={{ background: DARK.card, borderRadius: 24, padding: "28px 32px", border: `1px solid ${DARK.border}`, opacity: spring({ frame: frame - 15, fps, config: { damping: 200 }, durationInFrames: 20 }) }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1.5fr 0.8fr", gap: 16, paddingBottom: 16, borderBottom: `1px solid ${DARK.border}`, marginBottom: 4 }}>
            {["Chef", "Email", "Département", "Statut"].map(h => (
              <span key={h} style={{ fontSize: 10, fontWeight: 900, color: DARK.textMuted, letterSpacing: "0.15em", textTransform: "uppercase", textAlign: h === "Statut" ? "center" : "left" }}>{h}</span>
            ))}
          </div>
          {adminChefs.map((chef, i) => {
            const rowProgress = spring({ frame: frame - (30 + i * 15), fps, config: { damping: 200 }, durationInFrames: 20 });
            return (
              <div key={chef.id} style={{
                display: "grid", gridTemplateColumns: "2fr 2fr 1.5fr 0.8fr", gap: 16, padding: "16px 0",
                borderBottom: i < adminChefs.length - 1 ? `1px solid ${DARK.cardAlt}` : "none",
                opacity: rowProgress, transform: `translateX(${interpolate(rowProgress, [0, 1], [30, 0])}px)`, alignItems: "center",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 14, background: `${chef.color}20`, color: chef.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900 }}>{chef.initials}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: DARK.text }}>{chef.prenom} {chef.nom}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: DARK.textMuted }}>Chef de Département</div>
                  </div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.blue[400] }}>{chef.email}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: DARK.textSecondary }}>{chef.departement}</span>
                <div style={{ textAlign: "center" }}>
                  <span style={{ fontSize: 10, fontWeight: 900, color: COLORS.emerald[500], background: `${COLORS.emerald[500]}15`, padding: "4px 12px", borderRadius: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>{chef.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>👥 Gestion des chefs de département</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
