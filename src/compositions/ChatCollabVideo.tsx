/**
 * ChatCollabVideo — Composition pour la démo chat + live coding
 *
 * Timeline:
 *  1. Intro (shared)       → 4s   (120 frames)
 *  2. Chat + Live Coding   → 30s  (900 frames) ← 20s chat + 10s coding
 *  3. Outro (shared)       → 4s   (120 frames)
 *
 * Total brut: 1140 frames | Transitions: 2×15=30 | Effectif: 1110 (~37s)
 */
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

import { IntroScene } from "../scenes/IntroScene";
import { ChatDemoScene } from "../scenes/chat/ChatDemoScene";
import { OutroScene } from "../scenes/OutroScene";

const TRANSITION_DURATION = 15;
const TOTAL_FRAMES = 1110;
const BGM_MAX_VOLUME = 0.35;

export const ChatCollabVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Audio
        src={staticFile("bgm.mp3")}
        loop
        volume={(f: number) => {
          const fadeIn = interpolate(f, [0, 60], [0, BGM_MAX_VOLUME], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const fadeOut = interpolate(f, [TOTAL_FRAMES - 90, TOTAL_FRAMES], [BGM_MAX_VOLUME, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return Math.min(fadeIn, fadeOut);
        }}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={120}><IntroScene /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />
        <TransitionSeries.Sequence durationInFrames={900}><ChatDemoScene /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />
        <TransitionSeries.Sequence durationInFrames={120}><OutroScene /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
