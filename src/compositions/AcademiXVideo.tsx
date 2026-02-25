/**
 * AcademiXVideo — Composition principale
 *
 * Orchestre toutes les scènes avec TransitionSeries.
 * L'ordre suit EXACTEMENT la sidebar du dashboard :
 *
 * Timeline:
 *  1. Intro           → 5s  (150 frames)
 *  2. Présentation    → 15s (450 frames)
 *  3. Navigation      → 10s (300 frames)
 *  4. Dashboard       → 10s (300 frames)  ← sidebar #1
 *  5. Sessions        → 10s (300 frames)  ← sidebar #2
 *  6. Notes           → 10s (300 frames)  ← sidebar #3
 *  7. Emploi du Temps → 10s (300 frames)  ← sidebar #4
 *  8. AI Revision     → 12s (360 frames)  ← sidebar #5
 *  9. Profil          → 8s  (240 frames)  ← sidebar #6
 * 10. Outro           → 10s (300 frames)
 *
 * Total brut: 3000 frames
 * Transitions: 9 × 15 = 135 frames
 * Total effectif: 2865 frames (~95.5s)
 */
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { DARK } from "../utils/theme";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { IntroScene } from "../scenes/IntroScene";
import { PresentationScene } from "../scenes/PresentationScene";
import { NavigationScene } from "../scenes/NavigationScene";
import { DashboardScene } from "../scenes/DashboardScene";
import { SessionsScene } from "../scenes/SessionsScene";
import { NotesScene } from "../scenes/NotesScene";
import { EmploiTempsScene } from "../scenes/EmploiTempsScene";
import { AIRevisionScene } from "../scenes/AIRevisionScene";
import { ProfilScene } from "../scenes/ProfilScene";
import { OutroScene } from "../scenes/OutroScene";

/** Durées en frames (30fps) */
const DURATIONS = {
  intro: 150,        //  5s
  presentation: 450, // 15s
  navigation: 300,   // 10s
  dashboard: 300,    // 10s
  sessions: 300,     // 10s
  notes: 300,        // 10s
  emploiTemps: 300,  // 10s
  aiRevision: 360,   // 12s
  profil: 240,       //  8s
  outro: 300,        // 10s
};

/** Durée des transitions en frames */
const TRANSITION_DURATION = 15;

/** Volume max de la musique de fond (0.4 = 40%, pour laisser place à la voix off) */
const BGM_MAX_VOLUME = 0.4;

/** Durée du fade-in/out en frames */
const BGM_FADE_IN = 60;   // 2s
const BGM_FADE_OUT = 90;  // 3s

/** Durée totale effective en frames */
const TOTAL_FRAMES = 2865;

export const AcademiXVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: DARK.page }}>

      {/* ═══ Musique de fond ═══
       * Place ton fichier MP3 dans : public/bgm.mp3
       * La musique fait un fade-in de 2s, joue à 40%, et fade-out de 3s à la fin.
       * Elle boucle automatiquement si le morceau est plus court que la vidéo.
       * Pour changer le volume, modifie BGM_MAX_VOLUME ci-dessus.
       */}
      <Audio
        src={staticFile("bgm.mp3")}
        loop
        volume={(f: number) => {
          // Fade in sur les 2 premières secondes
          const fadeIn = interpolate(f, [0, BGM_FADE_IN], [0, BGM_MAX_VOLUME], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          // Fade out sur les 3 dernières secondes
          const fadeOut = interpolate(
            f,
            [TOTAL_FRAMES - BGM_FADE_OUT, TOTAL_FRAMES],
            [BGM_MAX_VOLUME, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          // Le volume effectif est le minimum des deux
          return Math.min(fadeIn, fadeOut);
        }}
      />
      <TransitionSeries>

        {/* ── 1. Intro ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.intro}>
          <IntroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 2. Présentation ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.presentation}>
          <PresentationScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 3. Navigation simulée ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.navigation}>
          <NavigationScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 4. Dashboard (sidebar #1) ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.dashboard}>
          <DashboardScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 5. Sessions (sidebar #2) ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.sessions}>
          <SessionsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 6. Notes (sidebar #3) ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.notes}>
          <NotesScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 7. Emploi du Temps (sidebar #4) ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.emploiTemps}>
          <EmploiTempsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 8. AI Revision (sidebar #5) ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.aiRevision}>
          <AIRevisionScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 9. Profil (sidebar #6) ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.profil}>
          <ProfilScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* ── 10. Outro ── */}
        <TransitionSeries.Sequence durationInFrames={DURATIONS.outro}>
          <OutroScene />
        </TransitionSeries.Sequence>

      </TransitionSeries>
    </AbsoluteFill>
  );
};
