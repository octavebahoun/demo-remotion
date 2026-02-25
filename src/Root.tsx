import React from "react";
import { Composition } from "remotion";
import { AcademiXVideo } from "./compositions/AcademiXVideo";
import { SuperAdminVideo } from "./compositions/SuperAdminVideo";
import { ChefDeptVideo } from "./compositions/ChefDeptVideo";
import { AIShowcaseVideo } from "./compositions/AIShowcaseVideo";
import { ChatCollabVideo } from "./compositions/ChatCollabVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ── Vidéo principale — Présentation étudiant ── */}
      <Composition
        id="AcademiXVideo"
        component={AcademiXVideo}
        durationInFrames={2865}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ── Vidéo 1 — Flux Super Admin ── */}
      <Composition
        id="SuperAdminVideo"
        component={SuperAdminVideo}
        durationInFrames={1080}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ── Vidéo 2 — Flux Chef de Département ── */}
      <Composition
        id="ChefDeptVideo"
        component={ChefDeptVideo}
        durationInFrames={855}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ── Vidéo 3 — Showcase IA (6 outils) ── */}
      <Composition
        id="AIShowcaseVideo"
        component={AIShowcaseVideo}
        durationInFrames={2010}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ── Vidéo 4 — Chat & Collaboration temps réel ── */}
      <Composition
        id="ChatCollabVideo"
        component={ChatCollabVideo}
        durationInFrames={1110}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
