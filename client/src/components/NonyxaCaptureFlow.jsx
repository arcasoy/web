// Flowchart of Nonyxa's on-device capture logic (from useHandLock.ts and the
// nail-vision module). Same visual language as NonyxaArchitecture.
import React from "react";
import { Box, C, DiagramFigure } from "./NonyxaArchitecture";

const main = { ...C.app };
const fallback = { ...C.other };

// One drawing, two layouts: wide for desktop, narrow for phones.
const WIDE = {
  cls: "nx-wide",
  width: 680,
  maxWidth: 680,
  mainX: 170,
  mainW: 240,
  sideX: 450,
  sideW: 190,
  lane: 120,
  text: {
    preview: ["Live camera preview", "MediaPipe tracks at 30 fps"],
    lock: ["Hand locked?", "3 frames at 70%+ confidence"],
    photo: ["Full-resolution photo", "Shutter, flash, haptic"],
    found: ["Hand found on photo?", "Same tracker, run on the photo"],
    crop: ["Crop each nail", "Upright, native resolution"],
    upload: ["Upload and record", "Storage, then ingest_capture"],
    burst: ["Burst 3 new frames", "Keep the sharpest nails"],
    inFrame: ["Hand in frame?", "Landmarks tracked"],
    failed: ["Save failed photo", "To audit the pipeline"],
  },
};

const TALL = {
  cls: "nx-tall",
  width: 360,
  maxWidth: 360,
  mainX: 36,
  mainW: 160,
  sideX: 222,
  sideW: 128,
  lane: 16,
  text: {
    preview: ["Live camera preview", "Tracks at 30 fps"],
    lock: ["Hand locked?", "3 frames, 70%+ confidence"],
    photo: ["Full-resolution photo", "Shutter, flash, haptic"],
    found: ["Hand found on photo?", "Tracker re-run on photo"],
    crop: ["Crop each nail", "Upright, full resolution"],
    upload: ["Upload and record", "Storage, ingest_capture"],
    burst: ["Burst 3 frames", "Keep sharpest nails"],
    inFrame: ["Hand in frame?", "Landmarks tracked"],
    failed: ["Save failed shot", "To audit pipeline"],
  },
};

const ROW = [40, 136, 232, 328, 424, 520];

function Note({ x, y, anchor = "start", children }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize="12" fill={C.line}>
      {children}
    </text>
  );
}

function Flow({ L }) {
  const id = `nx-flow-arrow-${L.cls}`;
  const arrow = {
    stroke: C.line,
    strokeWidth: 1.25,
    fill: "none",
    markerEnd: `url(#${id})`,
  };
  const mx = L.mainX + L.mainW / 2; // main column centre
  const sx = L.sideX + L.sideW / 2; // fallback column centre
  const mr = L.mainX + L.mainW; // main column right edge
  const gap = (mr + L.sideX) / 2;
  const t = L.text;
  const m = (key, row) => (
    <Box
      x={L.mainX}
      y={ROW[row]}
      w={L.mainW}
      title={t[key][0]}
      sub={t[key][1]}
      c={main}
    />
  );
  const f = (key, row) => (
    <Box
      x={L.sideX}
      y={ROW[row]}
      w={L.sideW}
      title={t[key][0]}
      sub={t[key][1]}
      c={fallback}
      fill={fallback.fill}
    />
  );
  return (
    <svg
      className={L.cls}
      viewBox={`0 0 ${L.width} 616`}
      role="img"
      aria-labelledby={`${L.cls}-flow-title ${L.cls}-flow-desc`}
      style={{
        width: "100%",
        maxWidth: `${L.maxWidth}px`,
        height: "auto",
        margin: "0 auto",
        fontFamily: "Futura, sans-serif",
      }}
    >
      <title id={`${L.cls}-flow-title`}>Nonyxa on-device capture flow</title>
      <desc id={`${L.cls}-flow-desc`}>
        The live preview tracks the hand at 30 frames per second until it is
        detected at 70% confidence or higher for 3 frames. The shutter then
        takes a full-resolution photo, and the same tracker runs on it. If the
        hand is found, each nail is cropped and the capture is uploaded and
        recorded. If not, the app captures a burst of 3 new live frames and
        keeps the one with the sharpest nails. If no hand is found there either,
        the photo is saved without crops so failures can be audited.
      </desc>
      <defs>
        <marker
          id={id}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path
            d="M2 1L8 5L2 9"
            fill="none"
            stroke={C.line}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      {m("preview", 0)}
      {m("lock", 1)}
      {m("photo", 2)}
      {m("found", 3)}
      {m("crop", 4)}
      {m("upload", 5)}
      {f("burst", 3)}
      {f("inFrame", 4)}
      {f("failed", 5)}

      {/* Main column */}
      <line x1={mx} y1="96" x2={mx} y2="132" {...arrow} />
      <path
        d={`M${L.mainX} 164 L${L.lane} 164 L${L.lane} 68 L${L.mainX - 4} 68`}
        {...arrow}
      />
      <Note x={L.lane + 6} y={120}>
        no
      </Note>
      <line x1={mx} y1="192" x2={mx} y2="228" {...arrow} />
      <Note x={mx + 8} y={214}>
        yes
      </Note>
      <line x1={mx} y1="288" x2={mx} y2="324" {...arrow} />
      <line x1={mx} y1="384" x2={mx} y2="420" {...arrow} />
      <Note x={mx + 8} y={406}>
        yes
      </Note>
      <line x1={mx} y1="480" x2={mx} y2="516" {...arrow} />

      {/* Fallback column */}
      <line x1={mr} y1="356" x2={L.sideX - 4} y2="356" {...arrow} />
      <Note x={gap} y={346} anchor="middle">
        no
      </Note>
      <line x1={sx} y1="384" x2={sx} y2="420" {...arrow} />
      <line x1={L.sideX} y1="452" x2={mr + 4} y2="452" {...arrow} />
      <Note x={gap} y={442} anchor="middle">
        yes
      </Note>
      <line x1={sx} y1="480" x2={sx} y2="516" {...arrow} />
      <Note x={sx + 8} y={502}>
        no
      </Note>
    </svg>
  );
}

export default function NonyxaCaptureFlow() {
  return (
    <DiagramFigure>
      <Flow L={WIDE} />
      <Flow L={TALL} />
    </DiagramFigure>
  );
}
