/**
 * AdminOverviewScene — Stats + Journal de bord (DARK MODE)
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile, Easing } from "remotion";
import { COLORS, DARK } from "../../utils/theme";
import { adminStats, adminAuditLogs, adminSidebarItems } from "../../mocks/videoData";

const ICON_MAP: Record<string, string> = { LayoutGrid: "⊞", Building2: "🏛️", UserCog: "👤" };

export const AdminOverviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const titleProgress = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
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
            background: i === 0 ? `${COLORS.emerald[500]}15` : "transparent",
            color: i === 0 ? COLORS.emerald[500] : DARK.textSecondary,
            fontWeight: 600, fontSize: 14, position: "relative", marginBottom: 4,
          }}>
            {i === 0 && <div style={{ position: "absolute", left: 0, width: 4, height: 32, borderRadius: "0 8px 8px 0", background: COLORS.emerald[500] }} />}
            <span>{ICON_MAP[item.iconName] || "•"}</span><span>{item.label}</span>
          </div>
        ))}
      </div>

      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, opacity: titleProgress }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>Super Admin</h1>
            <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500], letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>Academix Global Management</p>
          </div>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.emerald[500], color: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>SA</div>
        </div>

        {/* Stats Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 20, marginBottom: 28 }}>
          {adminStats.map((stat, i) => {
            const cardProgress = spring({ frame: frame - (15 + i * 10), fps, config: { damping: 200 }, durationInFrames: 25 });
            const counterProgress = interpolate(frame, [25 + i * 10, 80 + i * 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
            return (
              <div key={i} style={{
                opacity: cardProgress, transform: `translateY(${interpolate(cardProgress, [0, 1], [30, 0])}px)`,
                background: DARK.card, borderRadius: 24, padding: "24px 20px", border: `1px solid ${DARK.border}`,
              }}>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: `${stat.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 20 }}>{stat.icon}</div>
                <div style={{ fontSize: 36, fontWeight: 900, fontStyle: "italic", color: DARK.text, marginBottom: 6 }}>
                  {Math.round(stat.value * counterProgress)}
                </div>
                <div style={{ fontSize: 10, fontWeight: 800, color: DARK.textMuted, letterSpacing: "0.15em", textTransform: "uppercase" }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Audit Log */}
        <div style={{
          background: DARK.card, borderRadius: 24, padding: "28px 32px", border: `1px solid ${DARK.border}`,
          opacity: spring({ frame: frame - 60, fps, config: { damping: 200 }, durationInFrames: 20 }),
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, paddingBottom: 20, borderBottom: `1px solid ${DARK.border}` }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", color: DARK.text, margin: 0, letterSpacing: "-0.02em" }}>Journal de Bord</h2>
              <p style={{ fontSize: 10, fontWeight: 700, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 4 }}>Activités globales de la plateforme</p>
            </div>
            <div style={{ background: COLORS.white, color: DARK.card, fontWeight: 800, fontSize: 10, padding: "10px 20px", borderRadius: 14, textTransform: "uppercase", letterSpacing: "0.15em" }}>Exporter PDF</div>
          </div>
          {/* Table Header */}
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1.2fr 1.2fr 1.5fr 0.8fr", gap: 12, paddingBottom: 12, borderBottom: `1px solid ${DARK.border}`, marginBottom: 4 }}>
            {["Administrateur", "Action", "Cible", "Date", "Statut"].map(h => (
              <span key={h} style={{ fontSize: 10, fontWeight: 900, color: DARK.textMuted, letterSpacing: "0.15em", textTransform: "uppercase", textAlign: h === "Statut" ? "right" : "left" }}>{h}</span>
            ))}
          </div>
          {adminAuditLogs.map((log, i) => {
            const rowProgress = spring({ frame: frame - (75 + i * 12), fps, config: { damping: 200 }, durationInFrames: 20 });
            return (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "1.5fr 1.2fr 1.2fr 1.5fr 0.8fr", gap: 12, padding: "14px 0",
                borderBottom: i < adminAuditLogs.length - 1 ? `1px solid ${DARK.cardAlt}` : "none",
                opacity: rowProgress, transform: `translateX(${interpolate(rowProgress, [0, 1], [30, 0])}px)`, alignItems: "center",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: `${log.statusColor}20`, color: log.statusColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900 }}>{log.initials}</div>
                  <span style={{ fontSize: 13, fontWeight: 800, color: DARK.text }}>{log.admin}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, fontStyle: "italic", color: DARK.textSecondary }}>{log.action}</span>
                <span style={{ fontSize: 10, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.1em" }}>{log.target}</span>
                <span style={{ fontSize: 10, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.1em" }}>{log.date}</span>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: 10, fontWeight: 900, color: log.statusColor, background: `${log.statusColor}15`, padding: "4px 12px", borderRadius: 10, textTransform: "uppercase", letterSpacing: "0.12em" }}>{log.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>🏛️ Vue d'ensemble — Administration globale</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
