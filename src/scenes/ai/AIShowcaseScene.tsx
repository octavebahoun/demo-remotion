/**
 * AI Showcase — Simule chaque outil IA en action (DARK MODE)
 * Upload → Loading → Résultat pour chacun
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { COLORS, DARK } from "../../utils/theme";
import { aiMockSummaryResult, aiMockQuiz, aiMockPodcast, aiMockExercises, aiMockImage, aiMockChat } from "../../mocks/videoData";

const TOOLS = [
  { id: "summary", title: "Résumé Intelligent", icon: "📝", color: "#6366f1", startFrame: 0 },
  { id: "quiz", title: "Quiz Personnalisé", icon: "✅", color: "#10b981", startFrame: 300 },
  { id: "podcast", title: "Podcast IA", icon: "🎧", color: "#f43f5e", startFrame: 600 },
  { id: "exercises", title: "Exercices Adaptatifs", icon: "💪", color: "#a855f7", startFrame: 900 },
  { id: "image", title: "Génération d'Images", icon: "🖼️", color: "#f97316", startFrame: 1200 },
  { id: "prof", title: "Prof IA", icon: "🤖", color: "#3b82f6", startFrame: 1500 },
];

const TOOL_DURATION = 300;

export const AIShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const currentToolIndex = Math.min(5, Math.floor(frame / TOOL_DURATION));
  const toolLocalFrame = frame - currentToolIndex * TOOL_DURATION;
  const tool = TOOLS[currentToolIndex];

  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const uploadPhase = toolLocalFrame < 60;
  const loadingPhase = toolLocalFrame >= 60 && toolLocalFrame < 120;
  const resultPhase = toolLocalFrame >= 120;

  const uploadProgress = spring({ frame: toolLocalFrame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const loadingProgress = spring({ frame: toolLocalFrame - 60, fps, config: { damping: 200 }, durationInFrames: 20 });
  const resultProgress = spring({ frame: toolLocalFrame - 120, fps, config: { damping: 200 }, durationInFrames: 25 });

  const spinnerAngle = interpolate(toolLocalFrame, [60, 120], [0, 720], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const progressBarWidth = interpolate(toolLocalFrame, [60, 115], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
      {/* Header bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 72, background: DARK.card, borderBottom: `1px solid ${DARK.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", zIndex: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: tool.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: COLORS.white }}>{tool.icon}</div>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 900, color: DARK.text, margin: 0, textTransform: "uppercase", fontStyle: "italic", letterSpacing: "-0.02em" }}>{tool.title}</h1>
            <p style={{ fontSize: 10, fontWeight: 700, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.12em", margin: 0 }}>AI Revision • Outil {currentToolIndex + 1}/6</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {TOOLS.map((t, i) => (
            <div key={t.id} style={{
              width: i === currentToolIndex ? 32 : 10, height: 10, borderRadius: 5,
              background: i <= currentToolIndex ? tool.color : DARK.muted,
            }} />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ marginTop: 72, display: "flex", alignItems: "center", justifyContent: "center", height: "calc(100% - 72px)", padding: "40px 80px" }}>
        <div style={{ width: "100%", maxWidth: 1000 }}>
          {/* Upload Phase */}
          {uploadPhase && (
            <div style={{ opacity: uploadProgress, transform: `translateY(${interpolate(uploadProgress, [0, 1], [30, 0])}px)`, textAlign: "center" }}>
              <div style={{
                border: `3px dashed ${DARK.borderSubtle}`, borderRadius: 32, padding: "60px 40px",
                background: DARK.card, display: "flex", flexDirection: "column", alignItems: "center", gap: 20,
              }}>
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: `${tool.color}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>📄</div>
                <div>
                  <p style={{ fontSize: 16, fontWeight: 700, color: DARK.text, margin: "0 0 6px" }}>Glissez votre cours (PDF, TXT)</p>
                  <p style={{ fontSize: 12, color: DARK.textMuted, margin: 0 }}>Supporté : PDF, TXT, MD — Max 20MB</p>
                </div>
              </div>
              {toolLocalFrame > 25 && (
                <div style={{
                  marginTop: 20, opacity: spring({ frame: toolLocalFrame - 25, fps, config: { damping: 200 }, durationInFrames: 15 }),
                  background: `${tool.color}15`, border: `2px solid ${tool.color}40`, borderRadius: 20, padding: "16px 24px",
                  display: "inline-flex", alignItems: "center", gap: 12,
                }}>
                  <span style={{ fontSize: 20 }}>✅</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: tool.color }}>cours_algorithmes_tri.pdf (2.4 MB)</span>
                </div>
              )}
              {toolLocalFrame > 40 && (
                <div style={{
                  marginTop: 16, opacity: spring({ frame: toolLocalFrame - 40, fps, config: { damping: 200 }, durationInFrames: 15 }),
                  background: COLORS.white, color: DARK.card, fontWeight: 800, fontSize: 12,
                  padding: "16px 40px", borderRadius: 18, display: "inline-block",
                  textTransform: "uppercase", letterSpacing: "0.15em",
                }}>
                  {tool.icon} Générer
                </div>
              )}
            </div>
          )}

          {/* Loading Phase */}
          {loadingPhase && (
            <div style={{ opacity: loadingProgress, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
              <div style={{
                width: 80, height: 80, borderRadius: "50%", border: `4px solid ${DARK.muted}`,
                borderTopColor: tool.color, transform: `rotate(${spinnerAngle}deg)`,
              }} />
              <p style={{ fontSize: 16, fontWeight: 700, color: DARK.textSecondary }}>Analyse en cours...</p>
              <div style={{ width: 400, height: 8, borderRadius: 4, background: DARK.muted, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 4, background: tool.color, width: `${progressBarWidth}%` }} />
              </div>
              <p style={{ fontSize: 12, color: DARK.textMuted, fontWeight: 600 }}>L'IA analyse votre document...</p>
            </div>
          )}

          {/* Result Phase */}
          {resultPhase && (
            <div style={{ opacity: resultProgress, transform: `translateY(${interpolate(resultProgress, [0, 1], [30, 0])}px)` }}>
              {/* SUMMARY */}
              {tool.id === "summary" && (
                <div style={{ background: DARK.card, borderRadius: 28, padding: "36px 40px", border: `1px solid ${DARK.border}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 900, color: DARK.text, textTransform: "uppercase", fontStyle: "italic", margin: 0 }}>{aiMockSummaryResult.title}</h3>
                    <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.indigo[500] }}>📥 Exporter PDF</span>
                  </div>
                  <div style={{ fontSize: 14, color: DARK.textSecondary, lineHeight: 1.8, whiteSpace: "pre-line" }}>
                    <p style={{ fontWeight: 700, marginBottom: 12, color: DARK.text }}>## Points Clés</p>
                    {["Tri par insertion : O(n²) — efficace pour petites listes", "Tri fusion : O(n log n) — diviser pour régner", "Tri rapide : O(n log n) moyen — pivot aléatoire recommandé", "Tri par tas : O(n log n) — utilise un tas binaire"].map((line, i) => {
                      const lineProgress = spring({ frame: toolLocalFrame - (125 + i * 8), fps, config: { damping: 200 }, durationInFrames: 15 });
                      return <p key={i} style={{ opacity: lineProgress, transform: `translateX(${interpolate(lineProgress, [0, 1], [20, 0])}px)`, margin: "8px 0", paddingLeft: 16, borderLeft: `3px solid ${tool.color}` }}>• {line}</p>;
                    })}
                  </div>
                </div>
              )}

              {/* QUIZ */}
              {tool.id === "quiz" && (
                <div style={{ background: DARK.card, borderRadius: 28, padding: "36px 40px", border: `1px solid ${DARK.border}` }}>
                  {aiMockQuiz.questions.map((q, qi) => {
                    const qProgress = spring({ frame: toolLocalFrame - (125 + qi * 30), fps, config: { damping: 200 }, durationInFrames: 20 });
                    const showAnswer = toolLocalFrame > 180 + qi * 30;
                    return (
                      <div key={qi} style={{ opacity: qProgress, marginBottom: 28, transform: `translateY(${interpolate(qProgress, [0, 1], [20, 0])}px)` }}>
                        <p style={{ fontSize: 15, fontWeight: 800, color: DARK.text, marginBottom: 12 }}>Q{qi + 1}. {q.question}</p>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                          {q.options.map((opt, oi) => (
                            <div key={oi} style={{
                              padding: "12px 16px", borderRadius: 14, fontSize: 13, fontWeight: 600,
                              background: showAnswer && oi === q.correct ? `${COLORS.emerald[500]}20` : DARK.cardAlt,
                              border: showAnswer && oi === q.correct ? `2px solid ${COLORS.emerald[500]}` : `1px solid ${DARK.border}`,
                              color: showAnswer && oi === q.correct ? COLORS.emerald[400] : DARK.textSecondary,
                            }}>
                              {showAnswer && oi === q.correct && "✅ "}{opt}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                  {toolLocalFrame > 270 && (
                    <div style={{ opacity: spring({ frame: toolLocalFrame - 270, fps, config: { damping: 200 }, durationInFrames: 15 }), textAlign: "center", padding: 20, background: `${COLORS.emerald[500]}15`, borderRadius: 20 }}>
                      <div style={{ fontSize: 36, marginBottom: 8 }}>🏆</div>
                      <div style={{ fontSize: 24, fontWeight: 900, color: COLORS.emerald[400] }}>Score : {aiMockQuiz.score}</div>
                    </div>
                  )}
                </div>
              )}

              {/* PODCAST */}
              {tool.id === "podcast" && (
                <div style={{ background: DARK.card, borderRadius: 28, padding: "40px", color: DARK.text, border: `1px solid ${DARK.border}` }}>
                  <h3 style={{ fontSize: 20, fontWeight: 900, textTransform: "uppercase", fontStyle: "italic", margin: "0 0 24px" }}>{aiMockPodcast.title}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 3, height: 60, marginBottom: 24 }}>
                    {aiMockPodcast.waveform.map((v, i) => {
                      const barProgress = spring({ frame: toolLocalFrame - (125 + i * 3), fps, config: { damping: 200 }, durationInFrames: 15 });
                      const isPlaying = toolLocalFrame > 160;
                      const barHeight = v * 60 * (isPlaying ? (0.5 + Math.sin((toolLocalFrame + i * 10) * 0.2) * 0.5) : 1);
                      return <div key={i} style={{ width: 8, height: barHeight * barProgress, borderRadius: 4, background: `linear-gradient(180deg, #f43f5e, #a855f7)` }} />;
                    })}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#f43f5e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: COLORS.white }}>▶</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ height: 4, borderRadius: 2, background: DARK.muted, overflow: "hidden" }}>
                        <div style={{ height: "100%", background: "#f43f5e", width: `${interpolate(toolLocalFrame, [160, 290], [0, 65], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`, borderRadius: 2 }} />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, fontWeight: 700, color: DARK.textMuted }}>
                        <span>1:24</span><span>{aiMockPodcast.duration}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 20 }}>🔊</div>
                    <div style={{ background: DARK.cardAlt, padding: "8px 16px", borderRadius: 12, fontSize: 11, fontWeight: 700, color: DARK.textSecondary }}>📥 Télécharger</div>
                  </div>
                </div>
              )}

              {/* EXERCISES */}
              {tool.id === "exercises" && (
                <div style={{ background: DARK.card, borderRadius: 28, padding: "36px 40px", border: `1px solid ${DARK.border}` }}>
                  <h3 style={{ fontSize: 20, fontWeight: 900, color: DARK.text, textTransform: "uppercase", fontStyle: "italic", margin: "0 0 24px" }}>{aiMockExercises.title}</h3>
                  {aiMockExercises.exercises.map((ex, i) => {
                    const exProgress = spring({ frame: toolLocalFrame - (125 + i * 20), fps, config: { damping: 200 }, durationInFrames: 20 });
                    const diffColors: Record<string, string> = { Facile: COLORS.emerald[400], Moyen: COLORS.orange[500], Difficile: "#ef4444" };
                    return (
                      <div key={ex.id} style={{ opacity: exProgress, transform: `translateX(${interpolate(exProgress, [0, 1], [30, 0])}px)`, padding: "20px 24px", background: DARK.cardAlt, borderRadius: 20, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                          <div style={{ width: 40, height: 40, borderRadius: 14, background: `${COLORS.purple[500]}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>💪</div>
                          <div>
                            <p style={{ fontSize: 14, fontWeight: 700, color: DARK.text, margin: "0 0 4px" }}>{ex.question}</p>
                            <span style={{ fontSize: 10, fontWeight: 800, color: DARK.textMuted, textTransform: "uppercase", letterSpacing: "0.1em" }}>{ex.type}</span>
                          </div>
                        </div>
                        <span style={{ fontSize: 10, fontWeight: 900, color: diffColors[ex.difficulty], background: `${diffColors[ex.difficulty]}15`, padding: "4px 12px", borderRadius: 10 }}>{ex.difficulty}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* IMAGE */}
              {tool.id === "image" && (
                <div style={{ textAlign: "center" }}>
                  <div style={{ background: DARK.card, borderRadius: 28, padding: "32px", border: `1px solid ${DARK.border}`, marginBottom: 24 }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <div style={{ flex: 1, background: DARK.cardAlt, borderRadius: 18, padding: "16px 24px", textAlign: "left", fontSize: 14, color: DARK.textSecondary, fontWeight: 500 }}>
                        "{aiMockImage.prompt}"
                      </div>
                      <div style={{ background: "#f97316", color: COLORS.white, padding: "16px 24px", borderRadius: 18, fontWeight: 800, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>✨ Générer</div>
                    </div>
                  </div>
                  <div style={{ background: DARK.card, borderRadius: 28, padding: "32px", overflow: "hidden", border: `1px solid ${DARK.border}` }}>
                    <h3 style={{ fontSize: 18, fontWeight: 900, color: DARK.text, textTransform: "uppercase", fontStyle: "italic", marginBottom: 16 }}>Résultat de la génération</h3>
                    <div style={{ width: "100%", aspectRatio: "16/9", background: `linear-gradient(135deg, ${DARK.cardAlt}, ${DARK.muted})`, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${DARK.border}` }}>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 64, marginBottom: 12 }}>🖼️</div>
                        <p style={{ fontSize: 13, color: DARK.textMuted, fontWeight: 700 }}>Image IA générée</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PROF IA CHAT */}
              {tool.id === "prof" && (
                <div style={{ background: DARK.card, borderRadius: 28, border: `1px solid ${DARK.border}`, overflow: "hidden" }}>
                  <div style={{ padding: "20px 28px", borderBottom: `1px solid ${DARK.border}`, display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 14, background: `linear-gradient(135deg, #6366f1, #a855f7)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: COLORS.white }}>🤖</div>
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 900, color: DARK.text, margin: 0, textTransform: "uppercase", fontStyle: "italic" }}>Professeur AcademiX</h3>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.emerald[500] }} />
                        <span style={{ fontSize: 10, fontWeight: 700, color: DARK.textMuted, textTransform: "uppercase" }}>En ligne</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: "24px 28px", minHeight: 300, background: DARK.page }}>
                    {aiMockChat.map((msg, i) => {
                      const msgProgress = spring({ frame: toolLocalFrame - (125 + i * 30), fps, config: { damping: 200 }, durationInFrames: 20 });
                      const isUser = msg.role === "user";
                      return (
                        <div key={i} style={{ opacity: msgProgress, display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", marginBottom: 16 }}>
                          <div style={{
                            maxWidth: 500, padding: "14px 20px", borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                            background: isUser ? COLORS.emerald[500] : DARK.cardAlt,
                            color: isUser ? COLORS.white : DARK.textSecondary,
                            fontSize: 14, fontWeight: 500, lineHeight: 1.6, whiteSpace: "pre-line",
                          }}>
                            {msg.content}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom label */}
      <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "12px 32px", zIndex: 30 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>
          🧠 {tool.title} — Outil IA {currentToolIndex + 1}/6
        </span>
      </div>
    </AbsoluteFill>
  );
};
