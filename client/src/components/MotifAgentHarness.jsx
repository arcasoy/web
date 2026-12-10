// Motif agent harness: parallel coding agents, each in its own worktree,
// reading the live app through an MCP server. Same visual language as the
// Nonyxa diagrams.
import React from "react";
import { Box, C, Container, DiagramFigure } from "./NonyxaArchitecture";

const agents = C.other;
const harness = C.agent;
const app = C.backend;

function Marker({ id }) {
  return (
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
  );
}

const svgStyle = (maxWidth) => ({
  width: "100%",
  maxWidth: `${maxWidth}px`,
  height: "auto",
  margin: "0 auto",
  fontFamily: "Futura, sans-serif",
});

function Description({ id }) {
  return (
    <>
      <title id={`${id}-title`}>Motif agent harness</title>
      <desc id={`${id}-desc`}>
        Several coding agents each work in their own git worktree. An MCP server
        gives every agent tools that read the running app's live scene graph,
        its scene state, and Chrome DevTools Protocol performance data. A
        worktree proxy lets each agent run its own dev server through the one
        local port that Cognito allowed.
      </desc>
    </>
  );
}

function Wide() {
  const id = "mh-wide";
  const arrow = {
    stroke: C.line,
    strokeWidth: 1.25,
    fill: "none",
    markerEnd: `url(#${id}-arrow)`,
  };
  return (
    <svg
      className="nx-wide"
      viewBox="0 0 680 350"
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      style={svgStyle(680)}
    >
      <Description id={id} />
      <Marker id={`${id}-arrow`} />
      <Container
        x={20}
        y={20}
        w={190}
        h={300}
        label="Coding agents"
        c={agents}
      />
      <Box
        x={40}
        y={66}
        w={150}
        title="Agent 1"
        sub="Own worktree"
        c={agents}
      />
      <Box
        x={40}
        y={146}
        w={150}
        title="Agent 2"
        sub="Own worktree"
        c={agents}
      />
      <Box
        x={40}
        y={226}
        w={150}
        title="Agent 3"
        sub="Own worktree"
        c={agents}
      />

      <Box
        x={250}
        y={66}
        w={180}
        title="MCP server"
        sub="Runtime tools for agents"
        c={harness}
      />
      <Box
        x={250}
        y={226}
        w={180}
        title="Worktree proxy"
        sub="One allowed local port"
        c={harness}
      />

      <Container
        x={470}
        y={20}
        w={190}
        h={300}
        label="Motif in Chrome"
        c={app}
      />
      <Box
        x={490}
        y={66}
        w={150}
        title="Scene graph"
        sub="Live objects"
        c={app}
      />
      <Box
        x={490}
        y={146}
        w={150}
        title="Scene state"
        sub="Camera, selection"
        c={app}
      />
      <Box
        x={490}
        y={226}
        w={150}
        title="DevTools Protocol"
        sub="Performance data"
        c={app}
      />

      {/* Agents to the harness */}
      <path d="M190 94 L246 94" {...arrow} />
      <path d="M190 174 L220 174 L220 94" {...arrow} markerEnd={undefined} />
      <path d="M190 254 L246 254" {...arrow} />
      <path d="M220 174 L220 254" {...arrow} markerEnd={undefined} />
      {/* MCP server to each runtime source */}
      <path d="M430 94 L486 94" {...arrow} />
      <path d="M458 94 L458 174 L486 174" {...arrow} />
      <path d="M458 174 L458 254 L486 254" {...arrow} />
      {/* Proxy to the app's dev servers */}
      <path d="M340 282 L340 304 L466 304" {...arrow} />
    </svg>
  );
}

function Tall() {
  const id = "mh-tall";
  const arrow = {
    stroke: C.line,
    strokeWidth: 1.25,
    fill: "none",
    markerEnd: `url(#${id}-arrow)`,
  };
  return (
    <svg
      className="nx-tall"
      viewBox="0 0 360 540"
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      style={svgStyle(360)}
    >
      <Description id={id} />
      <Marker id={`${id}-arrow`} />
      <Container
        x={10}
        y={10}
        w={340}
        h={110}
        label="Coding agents"
        c={agents}
      />
      <Box x={22} y={48} w={98} title="Agent 1" sub="Worktree" c={agents} />
      <Box x={131} y={48} w={98} title="Agent 2" sub="Worktree" c={agents} />
      <Box x={240} y={48} w={98} title="Agent 3" sub="Worktree" c={agents} />

      <Box
        x={10}
        y={170}
        w={160}
        title="MCP server"
        sub="Runtime tools"
        c={harness}
      />
      <Box
        x={190}
        y={170}
        w={160}
        title="Worktree proxy"
        sub="One allowed port"
        c={harness}
      />

      <Container
        x={10}
        y={276}
        w={340}
        h={250}
        label="Motif in Chrome"
        c={app}
      />
      <Box
        x={40}
        y={314}
        w={280}
        title="Scene graph"
        sub="Live objects"
        c={app}
      />
      <Box
        x={40}
        y={382}
        w={280}
        title="Scene state"
        sub="Camera, selection"
        c={app}
      />
      <Box
        x={40}
        y={450}
        w={280}
        title="DevTools Protocol"
        sub="Performance data"
        c={app}
      />

      <path d="M90 120 L90 166" {...arrow} />
      <path d="M270 120 L270 166" {...arrow} />
      <path d="M90 226 L90 272" {...arrow} />
      <path d="M270 226 L270 272" {...arrow} />
    </svg>
  );
}

export default function MotifAgentHarness() {
  return (
    <DiagramFigure>
      <Wide />
      <Tall />
    </DiagramFigure>
  );
}
