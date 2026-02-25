/**
 * ChefDeptVideo — Composition pour le flux Chef de Département
 *
 * Timeline:
 *  1. Intro (shared)     → 4s  (120 frames)
 *  2. Chef Overview      → 10s (300 frames)
 *  3. Chef Filières+Import → 12s (360 frames)
 *  4. Outro (shared)     → 4s  (120 frames)
 *
 * Total brut: 900 frames | Transitions: 3×15=45 | Effectif: 855 (~28.5s)
 */
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { IntroScene } from "../scenes/IntroScene";
import { ChefOverviewScene } from "../scenes/chef/ChefOverviewScene";
import { ChefFilieresScene } from "../scenes/chef/ChefFilieresScene";
import { OutroScene } from "../scenes/OutroScene";

const TRANSITION_DURATION = 15;
const TOTAL_FRAMES = 855;
const BGM_MAX_VOLUME = 0.35;

export const ChefDeptVideo: React.FC = () => {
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
        <TransitionSeries.Sequence durationInFrames={300}><ChefOverviewScene /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />
        <TransitionSeries.Sequence durationInFrames={360}><ChefFilieresScene /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />
        <TransitionSeries.Sequence durationInFrames={120}><OutroScene /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
