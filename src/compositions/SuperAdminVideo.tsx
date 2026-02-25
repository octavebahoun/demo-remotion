/**
 * SuperAdminVideo — Composition pour le flux Super Admin
 *
 * Timeline:
 *  1. Intro (shared)    → 4s  (120 frames)
 *  2. Admin Overview    → 10s (300 frames)
 *  3. Admin Départements → 10s (300 frames)
 *  4. Admin Chefs       → 10s (300 frames)
 *  5. Outro (shared)    → 4s  (120 frames)
 *
 * Total brut: 1140 frames | Transitions: 4×15=60 | Effectif: 1080 (~36s)
 */
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { IntroScene } from "../scenes/IntroScene";
import { AdminOverviewScene } from "../scenes/admin/AdminOverviewScene";
import { AdminDepartementsScene } from "../scenes/admin/AdminDepartementsScene";
import { AdminChefsScene } from "../scenes/admin/AdminChefsScene";
import { OutroScene } from "../scenes/OutroScene";

const TRANSITION_DURATION = 15;
const TOTAL_FRAMES = 1080;
const BGM_MAX_VOLUME = 0.35;

export const SuperAdminVideo: React.FC = () => {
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
        <TransitionSeries.Sequence durationInFrames={300}><AdminOverviewScene /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />
        <TransitionSeries.Sequence durationInFrames={300}><AdminDepartementsScene /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />
        <TransitionSeries.Sequence durationInFrames={300}><AdminChefsScene /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />
        <TransitionSeries.Sequence durationInFrames={120}><OutroScene /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
