// System diagram for the Nonyxa case study. Inline SVG (not an <img>) so the
// labels use the site's font and stay sharp at any size.
import React from "react";
import styled from "styled-components";

// Two drawings of the same system: a wide one for desktop and a stacked one
// for phones, where the wide one would shrink its labels below 7px.
export const DiagramFigure = styled.figure`
  margin: 1.5rem 0 0;
  .nx-wide {
    display: block;
  }
  .nx-tall {
    display: none;
  }
  @media (max-width: 640px) {
    /* The text column is narrow on phones; let the diagram run wider. */
    width: min(360px, 92vw);
    position: relative;
    left: 50%;
    transform: translateX(-50%);
    .nx-wide {
      display: none;
    }
    .nx-tall {
      display: block;
    }
  }
`;

export const C = {
  app: { fill: "#EEF5F0", stroke: "#3C7B54", title: "#23492F", sub: "#3C7B54" },
  backend: {
    fill: "#F1F1EF",
    stroke: "#777975",
    title: "#202124",
    sub: "#5F5E5A",
  },
  agent: {
    fill: "#FFF1EC",
    stroke: "#FC6238",
    title: "#8A2C12",
    sub: "#C2441F",
  },
  other: {
    fill: "#F7F7F5",
    stroke: "#B4B2A9",
    title: "#202124",
    sub: "#5F5E5A",
  },
  line: "#777975",
};

export function Container({ x, y, w, h, label, c }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="16"
        fill={c.fill}
        stroke={c.stroke}
        strokeWidth="1"
      />
      <text x={x + 20} y={y + 22} fontSize="14" fontWeight="700" fill={c.title}>
        {label}
      </text>
    </g>
  );
}

export function Box({ x, y, w = 220, title, sub, c, fill = "#FFFFFF" }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="56"
        rx="8"
        fill={fill}
        stroke={c.stroke}
        strokeWidth="1"
      />
      <text
        x={x + w / 2}
        y={y + 23}
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill={c.title}
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + 42}
        textAnchor="middle"
        fontSize="12"
        fill={c.sub}
      >
        {sub}
      </text>
    </g>
  );
}

function Wide() {
  const arrow = {
    stroke: C.line,
    strokeWidth: 1.25,
    fill: "none",
    markerEnd: "url(#nx-arrow)",
  };
  return (
    <svg
      viewBox="0 0 680 440"
      className="nx-wide"
      role="img"
      aria-labelledby="nx-arch-title nx-arch-desc"
      style={{
        width: "100%",
        maxWidth: "680px",
        height: "auto",

        margin: "0 auto",
        fontFamily: "Futura, sans-serif",
      }}
    >
      <title id="nx-arch-title">Nonyxa system architecture</title>
      <desc id="nx-arch-desc">
        On the iPhone, Swift vision modules pass fingertip crops to the React
        Native app. The app uploads photos to Supabase storage buckets and
        writes labels through Postgres functions. The app chats with the Nyxa
        coach agent on Cloudflare Workers, whose tools read Postgres scoped to
        the signed-in user. RevenueCat and PostHog handle subscriptions and
        analytics.
      </desc>
      <defs>
        <marker
          id="nx-arrow"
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

      <Container x={40} y={40} w={260} h={212} label="iPhone" c={C.app} />
      <Container
        x={380}
        y={40}
        w={260}
        h={212}
        label="Supabase"
        c={C.backend}
      />
      <Container
        x={380}
        y={300}
        w={260}
        h={112}
        label="Cloudflare Workers"
        c={C.agent}
      />

      <Box
        x={60}
        y={76}
        title="Swift vision modules"
        sub="MediaPipe, on-device"
        c={C.app}
      />
      <Box
        x={60}
        y={176}
        title="React Native app"
        sub="Expo, Tamagui, Zustand"
        c={C.app}
      />
      <Box
        x={400}
        y={76}
        title="Storage buckets"
        sub="Original photos, crops"
        c={C.backend}
      />
      <Box
        x={400}
        y={176}
        title="Postgres"
        sub="SQL functions, row-level security"
        c={C.backend}
      />
      <Box
        x={400}
        y={336}
        title="Nyxa coach agent"
        sub="Workers AI, per-user state"
        c={C.agent}
      />
      <Box
        x={40}
        y={336}
        w={260}
        title="RevenueCat, PostHog"
        sub="Subscriptions, analytics"
        c={C.other}
        fill={C.other.fill}
      />

      <line x1="170" y1="132" x2="170" y2="172" {...arrow} />

      <path d="M280 190 L330 190 L330 104 L396 104" {...arrow} />

      <line x1="280" y1="216" x2="396" y2="216" {...arrow} />

      <path d="M250 232 L250 280 L350 280 L350 364 L396 364" {...arrow} />

      <line x1="510" y1="336" x2="510" y2="236" {...arrow} />

      <line x1="110" y1="252" x2="110" y2="332" {...arrow} />
    </svg>
  );
}

function Tall() {
  const arrow = {
    stroke: C.line,
    strokeWidth: 1.25,
    fill: "none",
    markerEnd: "url(#nx-arrow-tall)",
  };
  return (
    <svg
      className="nx-tall"
      viewBox="0 0 360 768"
      role="img"
      aria-labelledby="nx-arch-title-tall"
      style={{
        width: "100%",
        maxWidth: "360px",
        height: "auto",
        margin: "0 auto",
        fontFamily: "Futura, sans-serif",
      }}
    >
      <title id="nx-arch-title-tall">Nonyxa system architecture</title>
      <defs>
        <marker
          id="nx-arrow-tall"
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

      <Container x={20} y={20} w={280} h={204} label="iPhone" c={C.app} />
      <Container
        x={20}
        y={272}
        w={280}
        h={112}
        label="Cloudflare Workers"
        c={C.agent}
      />
      <Container
        x={20}
        y={432}
        w={280}
        h={212}
        label="Supabase"
        c={C.backend}
      />

      <Box
        x={40}
        y={56}
        w={240}
        title="Swift vision modules"
        sub="MediaPipe, on-device"
        c={C.app}
      />
      <Box
        x={40}
        y={156}
        w={240}
        title="React Native app"
        sub="Expo, Tamagui, Zustand"
        c={C.app}
      />
      <Box
        x={40}
        y={308}
        w={240}
        title="Nyxa coach agent"
        sub="Workers AI, per-user state"
        c={C.agent}
      />
      <Box
        x={40}
        y={468}
        w={240}
        title="Storage buckets"
        sub="Original photos, crops"
        c={C.backend}
      />
      <Box
        x={40}
        y={568}
        w={240}
        title="Postgres"
        sub="SQL functions, row-level security"
        c={C.backend}
      />
      <Box
        x={20}
        y={692}
        w={280}
        title="RevenueCat, PostHog"
        sub="Subscriptions, analytics"
        c={C.other}
        fill={C.other.fill}
      />

      <line x1="160" y1="112" x2="160" y2="152" {...arrow} />

      <line x1="160" y1="212" x2="160" y2="304" {...arrow} />

      <line x1="160" y1="364" x2="160" y2="428" {...arrow} />

      <path d="M280 176 L330 176 L330 548 L304 548" {...arrow} />
      <path d="M280 200 L345 200 L345 720 L304 720" {...arrow} />
    </svg>
  );
}

export default function NonyxaArchitecture() {
  return (
    <DiagramFigure>
      <Wide />
      <Tall />
    </DiagramFigure>
  );
}
