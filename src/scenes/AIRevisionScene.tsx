/**
 * Scene 8 — AI Revision (12s / 360 frames)
 * Grille d'outils IA avec animations progressives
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
import { aiTools } from "../mocks/studentData";

const ICON_EMOJIS: Record<string, string> = {
  FileText: "📝",
  ClipboardCheck: "✅",
  Headphones: "🎧",
  Dumbbell: "💪",
  Image: "🖼️",
  Bot: "🤖",
};

export const AIRevisionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // ─── Simulated AI interaction (second half of scene) ───
  const aiDemoStart = 180; // 6s in
  const aiDemoProgress = spring({
    frame: frame - aiDemoStart,
    fps,
    config: { damping: 200 },
    durationInFrames: 30,
  });

  // ─── Simulated AI response text ───
  const aiQuestion = "Comment fonctionne l'algorithme de Dijkstra ?";
  const aiAnswer = "L'algorithme de Dijkstra est un algorithme de recherche de plus court chemin dans un graphe pondéré positif. Il procède itérativement en sélectionnant le sommet non visité avec la plus petite distance…";

  const questionChars = interpolate(frame, [aiDemoStart + 20, aiDemoStart + 60], [0, aiQuestion.length], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const answerChars = interpolate(frame, [aiDemoStart + 80, aiDemoStart + 150], [0, aiAnswer.length], {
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
        {["⊞ Dashboard", "🎓 Sessions", "📄 Notes", "📅 Emploi du temps"].map((label, i) => (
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
          <span>🧠</span><span>AI Revision</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ marginLeft: 260, padding: "40px 50px", flex: 1 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, opacity: titleProgress }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: DARK.text, margin: 0 }}>AI Revision</h1>
            <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.emerald[500], letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 }}>
              Intelligence Artificielle Pédagogique
            </p>
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            background: `${COLORS.indigo[500]}10`, padding: "8px 16px", borderRadius: 12,
          }}>
            <span style={{ fontSize: 14 }}>✨</span>
            <span style={{ fontSize: 10, fontWeight: 800, color: COLORS.indigo[500], textTransform: "uppercase", letterSpacing: "0.15em" }}>
              IA Activée
            </span>
          </div>
        </div>

        {/* Intro text */}
        <div style={{
          opacity: spring({ frame: frame - 10, fps, config: { damping: 200 }, durationInFrames: 15 }),
          marginBottom: 28,
        }}>
          <p style={{
            fontSize: 14, color: DARK.textSecondary, fontWeight: 500, maxWidth: 500,
            borderLeft: `2px solid ${COLORS.indigo[500]}`, paddingLeft: 16, lineHeight: 1.5,
          }}>
            Optimisez chaque minute avec nos puissants moteurs d'intelligence artificielle pédagogique.
          </p>
        </div>

        {/* AI Tools Grid (first half) */}
        {frame < aiDemoStart + 30 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, opacity: interpolate(frame, [aiDemoStart, aiDemoStart + 30], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            {aiTools.map((tool, i) => {
              const cardProgress = spring({
                frame: frame - (20 + i * 12),
                fps,
                config: { damping: 200 },
                durationInFrames: 25,
              });

              return (
                <div
                  key={tool.id}
                  style={{
                    opacity: cardProgress,
                    transform: `translateY(${interpolate(cardProgress, [0, 1], [30, 0])}px)`,
                    background: DARK.card,
                    borderRadius: 28,
                    padding: "28px 24px",
                    border: `1px solid ${DARK.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  <div style={{
                    width: 52, height: 52, borderRadius: 16,
                    background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 26,
                    backgroundImage: `linear-gradient(135deg, ${tool.color.includes("blue") ? COLORS.blue[500] : tool.color.includes("emerald") ? COLORS.emerald[500] : tool.color.includes("rose") ? "#f43f5e" : tool.color.includes("purple") ? COLORS.purple[500] : tool.color.includes("amber") ? COLORS.orange[500] : COLORS.indigo[600]}, ${tool.color.includes("indigo") ? COLORS.indigo[600] : COLORS.purple[600]})`,
                    color: COLORS.white,
                  }}>
                    {ICON_EMOJIS[tool.iconName] || "🔧"}
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 800, color: DARK.text, textTransform: "uppercase", fontStyle: "italic", letterSpacing: "-0.02em", margin: 0 }}>
                    {tool.title}
                  </h3>
                  <p style={{ fontSize: 13, color: DARK.textMuted, lineHeight: 1.5, margin: 0 }}>
                    {tool.description}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                    <span style={{ fontSize: 10, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.15em" }}>
                      Explorer l'outil
                    </span>
                    <div style={{ width: 28, height: 28, borderRadius: 10, background: DARK.cardAlt, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: DARK.textSecondary }}>
                      →
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* AI Chat Demo (second half) */}
        {frame >= aiDemoStart && (
          <div
            style={{
              opacity: aiDemoProgress,
              transform: `translateY(${interpolate(aiDemoProgress, [0, 1], [30, 0])}px)`,
              background: DARK.card,
              borderRadius: 24,
              padding: "28px 32px",
              border: `1px solid ${DARK.border}`,
              minHeight: 350,
            }}
          >
            {/* Chat header */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24, paddingBottom: 16, borderBottom: `1px solid ${DARK.border}` }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14,
                background: `linear-gradient(135deg, ${COLORS.indigo[600]}, ${COLORS.purple[600]})`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: COLORS.white,
              }}>
                🤖
              </div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 900, color: DARK.text, margin: 0, textTransform: "uppercase", fontStyle: "italic" }}>Prof IA</h3>
                <span style={{ fontSize: 11, color: DARK.textMuted, fontWeight: 500 }}>Votre tuteur personnel intelligent</span>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, background: `${COLORS.emerald[500]}10`, padding: "6px 14px", borderRadius: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.emerald[500] }} />
                <span style={{ fontSize: 10, fontWeight: 700, color: COLORS.emerald[500], textTransform: "uppercase" }}>En ligne</span>
              </div>
            </div>

            {/* User message */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
              <div style={{
                background: COLORS.emerald[500], color: COLORS.white,
                borderRadius: "18px 18px 4px 18px", padding: "14px 20px",
                maxWidth: 500, fontSize: 15, fontWeight: 500, lineHeight: 1.5,
              }}>
                {aiQuestion.slice(0, Math.floor(questionChars))}
                {Math.floor(questionChars) < aiQuestion.length && Math.floor(frame / 10) % 2 === 0 && (
                  <span style={{ opacity: 0.6 }}>|</span>
                )}
              </div>
            </div>

            {/* AI response */}
            {frame > aiDemoStart + 70 && (
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 12, flexShrink: 0,
                  background: `linear-gradient(135deg, ${COLORS.indigo[500]}, ${COLORS.purple[600]})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, color: COLORS.white,
                }}>
                  🤖
                </div>
                <div style={{
                  background: DARK.cardAlt, borderRadius: "18px 18px 18px 4px",
                  padding: "14px 20px", maxWidth: 600, fontSize: 15,
                  color: DARK.textSecondary, lineHeight: 1.6, fontWeight: 500,
                }}>
                  {aiAnswer.slice(0, Math.floor(answerChars))}
                  {Math.floor(answerChars) < aiAnswer.length && Math.floor(frame / 10) % 2 === 0 && (
                    <span style={{ color: COLORS.indigo[500], fontWeight: 200 }}>|</span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Label */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>
            🧠 6 outils IA pour réviser intelligemment
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
