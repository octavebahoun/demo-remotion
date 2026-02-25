/**
 * ChefOverviewScene — Stats + Quick Actions du département (DARK MODE)
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile, Easing } from "remotion";
import { COLORS, DARK } from "../../utils/theme";
import { chefStats, chefSidebarItems, chefProfile } from "../../mocks/videoData";

const ICON_MAP: Record<string, string> = { LayoutGrid: "⊞", ListTree: "📂", FileText: "📄", Calendar: "📅" };

export const ChefOverviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const quickActions = [
    { icon: "📂", label: "Gérer les Filières", desc: "4 filières actives" },
    { icon: "📄", label: "Import Notes CSV", desc: "Importer des notes" },
    { icon: "📅", label: "Emploi du Temps", desc: "Voir la grille horaire" },
    { icon: "📥", label: "Exporter Rapport", desc: "Statistiques PDF" },
  ];

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
      {/* Sidebar */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 260, background: DARK.card, borderRight: `1px solid ${DARK.border}`, padding: "28px 24px" }}>
        <Img src={staticFile("logo-dark.svg")} style={{ height: 48, width: "auto", marginBottom: 16 }} />
        <div style={{ fontSize: 10, fontWeight: 800, color: DARK.sectionLabel, textTransform: "uppercase", letterSpacing: "0.15em", padding: "8px 16px", marginBottom: 12 }}>Département Control</div>
        {chefSidebarItems.map((item, i) => (
          <div key={item.id} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 14,
            background: i === 0 ? `${COLORS.emerald[500]}15` : "transparent", color: i === 0 ? COLORS.emerald[500] : DARK.textSecondary,
            fontWeight: 600, fontSize: 14, position: "relative", marginBottom: 4,
          }}>
            {i === 0 && <div style={{ position: "absolute", left: 0, width: 4, height: 32, borderRadius: "0 8px 8px 0", background: COLORS.emerald[500] }} />}
            <span>{ICON_MAP[item.iconName] || "•"}</span><span>{item.label}</span>
          </div>
        ))}
      </div>

      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, opacity: spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 }) }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>Management Board</h1>
            <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500], letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>Département {chefProfile.departement}</p>
          </div>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.emerald[500], color: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>{chefProfile.initials}</div>
        </div>

        {/* Stats Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 20, marginBottom: 28 }}>
          {chefStats.map((stat, i) => {
            const cardProgress = spring({ frame: frame - (15 + i * 10), fps, config: { damping: 200 }, durationInFrames: 25 });
            const counterProgress = interpolate(frame, [25 + i * 10, 80 + i * 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
            return (
              <div key={i} style={{
                opacity: cardProgress, transform: `translateY(${interpolate(cardProgress, [0, 1], [30, 0])}px)`,
                background: DARK.card, borderRadius: 24, padding: "24px 20px", border: `1px solid ${DARK.border}`,
              }}>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: `${stat.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 20 }}>{stat.icon}</div>
                <div style={{ fontSize: 36, fontWeight: 900, fontStyle: "italic", color: DARK.text, marginBottom: 6 }}>{Math.round(stat.value * counterProgress)}</div>
                <div style={{ fontSize: 10, fontWeight: 800, color: DARK.textMuted, letterSpacing: "0.15em", textTransform: "uppercase" }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div style={{ opacity: spring({ frame: frame - 60, fps, config: { damping: 200 }, durationInFrames: 20 }) }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: DARK.text, margin: "0 0 16px", textTransform: "uppercase", fontStyle: "italic" }}>Actions Rapides</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {quickActions.map((action, i) => {
              const actionProgress = spring({ frame: frame - (70 + i * 12), fps, config: { damping: 200 }, durationInFrames: 20 });
              return (
                <div key={i} style={{
                  opacity: actionProgress, transform: `translateX(${interpolate(actionProgress, [0, 1], [30, 0])}px)`,
                  background: DARK.card, borderRadius: 20, padding: "20px 24px", border: `1px solid ${DARK.border}`,
                  display: "flex", alignItems: "center", gap: 16,
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: 14, background: DARK.cardAlt, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{action.icon}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: DARK.text, marginBottom: 2 }}>{action.label}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: DARK.textMuted }}>{action.desc}</div>
                  </div>
                  <div style={{ marginLeft: "auto", fontSize: 16, color: DARK.borderSubtle }}>→</div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>📊 Management Board — Chef de Département</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
