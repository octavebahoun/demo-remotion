/**
 * ChatDemoScene — Split-screen chat + Live coding (DARK MODE)
 * Phase 1 (0-600f / 20s): Two users chatting in split screen
 * Phase 2 (600-900f / 10s): Live coding collaboration
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { COLORS, DARK } from "../../utils/theme";
import { chatUser1, chatUser2, chatMessages, chatCodeSnippet } from "../../mocks/videoData";

export const ChatDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const outOpacity = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const isCodePhase = frame >= 600;
  const codeLocalFrame = frame - 600;
  const MESSAGE_INTERVAL = 90;

  return (
    <AbsoluteFill style={{ background: DARK.page, opacity: outOpacity }}>
      {/* Title Bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 64, background: DARK.card, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, zIndex: 20, borderBottom: `1px solid ${DARK.border}` }}>
        <span style={{ fontSize: 20 }}>{isCodePhase ? "💻" : "💬"}</span>
        <h1 style={{ fontSize: 16, fontWeight: 900, color: DARK.text, margin: 0, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {isCodePhase ? "Live Coding Collaboratif" : "Chat en Temps Réel — Session Co-Working"}
        </h1>
      </div>

      {!isCodePhase ? (
        /* ═══ PHASE 1: SPLIT SCREEN CHAT ═══ */
        <div style={{ marginTop: 64, display: "flex", height: "calc(100% - 64px)" }}>
          {/* Left side — User 1 */}
          <div style={{ flex: 1, borderRight: `2px solid ${DARK.border}`, display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 24px", background: DARK.card, borderBottom: `1px solid ${DARK.border}`, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${chatUser1.color}25`, color: chatUser1.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14 }}>{chatUser1.initials}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: DARK.text }}>{chatUser1.prenom} {chatUser1.nom}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.emerald[500] }} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: COLORS.emerald[500], textTransform: "uppercase" }}>En ligne</span>
                </div>
              </div>
            </div>
            <div style={{ flex: 1, padding: "24px 20px", display: "flex", flexDirection: "column", gap: 14, overflow: "hidden", background: DARK.page }}>
              {chatMessages.map((msg, i) => {
                const msgProgress = spring({ frame: frame - (60 + i * MESSAGE_INTERVAL), fps, config: { damping: 200 }, durationInFrames: 20 });
                if (frame < 60 + i * MESSAGE_INTERVAL) return null;
                const isMe = msg.user === 1;
                return (
                  <div key={i} style={{ opacity: msgProgress, display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
                    <div style={{
                      maxWidth: 340, padding: "12px 18px",
                      borderRadius: isMe ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      background: isMe ? COLORS.emerald[500] : DARK.cardAlt,
                      color: COLORS.white, fontSize: 13, fontWeight: 500, lineHeight: 1.5,
                    }}>
                      {msg.content.substring(0, Math.floor(interpolate(frame - (60 + i * MESSAGE_INTERVAL), [0, 40], [0, msg.content.length], { extrapolateRight: "clamp" })))}
                      {frame - (60 + i * MESSAGE_INTERVAL) < 40 && <span style={{ opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0 }}>|</span>}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ padding: "16px 20px", background: DARK.card, borderTop: `1px solid ${DARK.border}` }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ flex: 1, background: DARK.cardAlt, borderRadius: 20, padding: "12px 20px", fontSize: 13, color: DARK.textMuted, fontWeight: 500 }}>Écris un message...</div>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.emerald[500], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: COLORS.white }}>➤</div>
              </div>
            </div>
          </div>

          {/* Right side — User 2 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 24px", background: DARK.card, borderBottom: `1px solid ${DARK.border}`, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${chatUser2.color}25`, color: chatUser2.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14 }}>{chatUser2.initials}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: DARK.text }}>{chatUser2.prenom} {chatUser2.nom}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.emerald[500] }} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: COLORS.emerald[500], textTransform: "uppercase" }}>En ligne</span>
                </div>
              </div>
            </div>
            <div style={{ flex: 1, padding: "24px 20px", display: "flex", flexDirection: "column", gap: 14, overflow: "hidden", background: DARK.page }}>
              {chatMessages.map((msg, i) => {
                const msgProgress = spring({ frame: frame - (60 + i * MESSAGE_INTERVAL), fps, config: { damping: 200 }, durationInFrames: 20 });
                if (frame < 60 + i * MESSAGE_INTERVAL) return null;
                const isMe = msg.user === 2;
                return (
                  <div key={i} style={{ opacity: msgProgress, display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
                    <div style={{
                      maxWidth: 340, padding: "12px 18px",
                      borderRadius: isMe ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      background: isMe ? COLORS.blue[500] : DARK.cardAlt,
                      color: COLORS.white, fontSize: 13, fontWeight: 500, lineHeight: 1.5,
                    }}>
                      {msg.content.substring(0, Math.floor(interpolate(frame - (60 + i * MESSAGE_INTERVAL), [0, 40], [0, msg.content.length], { extrapolateRight: "clamp" })))}
                      {frame - (60 + i * MESSAGE_INTERVAL) < 40 && <span style={{ opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0 }}>|</span>}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ padding: "16px 20px", background: DARK.card, borderTop: `1px solid ${DARK.border}` }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ flex: 1, background: DARK.cardAlt, borderRadius: 20, padding: "12px 20px", fontSize: 13, color: DARK.textMuted, fontWeight: 500 }}>Écris un message...</div>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.blue[500], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: COLORS.white }}>➤</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ═══ PHASE 2: LIVE CODING ═══ */
        <div style={{ marginTop: 64, display: "flex", height: "calc(100% - 64px)" }}>
          {/* Left pane — User 1 typing */}
          <div style={{ flex: 1, borderRight: `2px solid ${DARK.border}`, display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "12px 20px", background: DARK.card, borderBottom: `1px solid ${DARK.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: `${chatUser1.color}30`, color: chatUser1.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 10 }}>{chatUser1.initials}</div>
                <span style={{ fontSize: 13, fontWeight: 700, color: DARK.text }}>{chatUser1.prenom} — Éditeur</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.emerald[500], background: `${COLORS.emerald[500]}15`, padding: "4px 12px", borderRadius: 8 }}>✏️ Écriture...</span>
            </div>
            <div style={{ flex: 1, background: "#1e1e2e", padding: "24px 20px", fontFamily: "'JetBrains Mono', 'Fira Code', monospace", fontSize: 13, lineHeight: 1.7, overflow: "hidden" }}>
              <div style={{ marginBottom: 8, fontSize: 12, fontWeight: 700, color: DARK.textMuted }}>📄 {chatCodeSnippet.title}</div>
              {chatCodeSnippet.lines.map((line, i) => {
                const lineDelay = 15 + i * 10;
                const lineProgress = spring({ frame: codeLocalFrame - lineDelay, fps, config: { damping: 200 }, durationInFrames: 15 });
                if (codeLocalFrame < lineDelay) return null;
                const chars = Math.floor(interpolate(codeLocalFrame - lineDelay, [0, 20], [0, line.length], { extrapolateRight: "clamp" }));
                return (
                  <div key={i} style={{ opacity: lineProgress, display: "flex" }}>
                    <span style={{ width: 36, color: DARK.textMuted, textAlign: "right", marginRight: 16, userSelect: "none", fontSize: 11 }}>{i + 1}</span>
                    <span style={{ color: line.includes("def ") ? "#c792ea" : line.includes("return") ? "#ff6b6b" : line.includes("#") ? DARK.textMuted : line === "" ? "transparent" : "#cdd6f4" }}>
                      {line.substring(0, chars)}
                      {codeLocalFrame - lineDelay < 20 && line.length > 0 && <span style={{ color: COLORS.emerald[400], opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0 }}>|</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right pane — User 2 sees it in real-time */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "12px 20px", background: DARK.card, borderBottom: `1px solid ${DARK.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: `${chatUser2.color}30`, color: chatUser2.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 10 }}>{chatUser2.initials}</div>
                <span style={{ fontSize: 13, fontWeight: 700, color: DARK.text }}>{chatUser2.prenom} — Lecture</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.blue[400], background: `${COLORS.blue[500]}15`, padding: "4px 12px", borderRadius: 8 }}>👁 Synchronisé</span>
            </div>
            <div style={{ flex: 1, background: "#1e1e2e", padding: "24px 20px", fontFamily: "'JetBrains Mono', 'Fira Code', monospace", fontSize: 13, lineHeight: 1.7, overflow: "hidden" }}>
              <div style={{ marginBottom: 8, fontSize: 12, fontWeight: 700, color: DARK.textMuted }}>📄 {chatCodeSnippet.title}</div>
              {chatCodeSnippet.lines.map((line, i) => {
                const lineDelay = 18 + i * 10;
                const lineProgress = spring({ frame: codeLocalFrame - lineDelay, fps, config: { damping: 200 }, durationInFrames: 15 });
                if (codeLocalFrame < lineDelay) return null;
                const chars = Math.floor(interpolate(codeLocalFrame - lineDelay, [0, 20], [0, line.length], { extrapolateRight: "clamp" }));
                return (
                  <div key={i} style={{ opacity: lineProgress, display: "flex" }}>
                    <span style={{ width: 36, color: DARK.textMuted, textAlign: "right", marginRight: 16, userSelect: "none", fontSize: 11 }}>{i + 1}</span>
                    <span style={{ color: line.includes("def ") ? "#c792ea" : line.includes("return") ? "#ff6b6b" : line.includes("#") ? DARK.textMuted : line === "" ? "transparent" : "#cdd6f4" }}>
                      {line.substring(0, chars)}
                    </span>
                  </div>
                );
              })}
              {codeLocalFrame > 30 && (
                <div style={{ marginTop: 16, opacity: spring({ frame: codeLocalFrame - 30, fps, config: { damping: 200 }, durationInFrames: 15 }), display: "flex", alignItems: "center", gap: 8, fontSize: 11 }}>
                  <div style={{ width: 2, height: 18, background: COLORS.emerald[400], opacity: Math.sin(frame * 0.2) > 0 ? 1 : 0.3 }} />
                  <span style={{ color: COLORS.emerald[400], fontWeight: 700 }}>{chatUser1.prenom} écrit ici...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bottom label */}
      <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", background: `${DARK.cardAlt}ee`, borderRadius: 16, padding: "10px 28px", zIndex: 30 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.emerald[400], letterSpacing: "0.1em", textTransform: "uppercase" }}>
          {isCodePhase ? "💻 Éditeur de code collaboratif — Synchronisation temps réel" : "💬 Chat en temps réel — Deux écrans synchronisés"}
        </span>
      </div>
    </AbsoluteFill>
  );
};
