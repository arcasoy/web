import { useEffect } from "react";
import PortPagePanel from "../components/PortPagePanel";
import MotifLogo from "../assets/images/portfolioItems/Motif/MotifLogo.svg";

const demoStyle = {
  display: "block",
  width: "100%",
  aspectRatio: "16 / 9",
  objectFit: "contain",
  background: "#202124",
  borderRadius: "8px",
};

function ProductDemo({ src, title, poster, source }) {
  return (
    <figure style={{ margin: "1.5rem 0", width: "100%" }}>
      <video controls muted playsInline preload="none" poster={poster} aria-label={title} style={demoStyle}>
        <source src={src} type="video/mp4" />
        <a href={src}>Watch {title}</a>
      </video>
      <figcaption>
        {title} · Product demo courtesy of <a href={source} target="_blank" rel="noreferrer">Motif</a>
      </figcaption>
    </figure>
  );
}

function ProductImage({ src, title, alt, source }) {
  return (
    <figure style={{ margin: "1.5rem 0", width: "100%" }}>
      <a href={source} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} loading="lazy" decoding="async"
          style={{ display: "block", width: "100%", height: "auto", borderRadius: "8px" }} />
      </a>
      <figcaption>
        {title} · Image courtesy of <a href={source} target="_blank" rel="noreferrer">Motif</a>
      </figcaption>
    </figure>
  );
}

const sections = [
  {
    "title": "Rendering Performance",
    "paragraphs": [
      "Motif Review renders multi-gigabyte 3D scenes alongside 2D drawings in the browser. Users were running into blurry image LODs, leaking GPU memory, and instability during bulk uploads. My goal was to keep frame rates interactive and memory stable at that scale.",
      "I added a targeted queue for LOD requests, throttled image fetches to stay under HTTP/2 stream limits, disposed of Three.js caches when switching boards, and reduced per-frame allocations in the render loop. I also moved the grid into its own render pass. The client now holds interactive frame rates on multi-gigabyte scenes, and the memory leaks on board switching are fixed."
    ]
  },
  {
    "title": "Asset Caching",
    "paragraphs": [
      "Each time a user reopened a project, Motif Review downloaded its images and models again. I was responsible for reducing that repeat cost for users and for our servers.",
      "I designed a client-side cache in IndexedDB that keeps assets after the first download, expires them with a dynamic max-age, cleans up old entries, and clears on log-out. I paired it with CDN changes. Repeat load times dropped by up to 80%, and server load dropped with them."
    ]
  },
  {
    "title": "Unit System",
    "paragraphs": [
      "Motif Review needed one consistent unit system from project creation through object editing, and several teams had a stake in how it behaved.",
      "I led the cross-team discussion to settle the behavior, then built the system end to end, including the type system behind it. Every value carries a unit type and is stored in base SI units. A value entered in any unit is converted to SI on input and shown in the project's own units, so a length typed in feet in a metric project is stored and displayed correctly. I connected this to unit selection at project creation, project unit properties, and the unit properties panel. Motif Review relies on it today."
    ]
  },
  {
    "title": "View State System",
    "paragraphs": [
      "Saved views needed a reliable way to capture and restore exactly what a user was looking at, including the camera and any clipping.",
      "I built the ViewStates manager as that foundation, then built saved views on top of it: persistence, clipping and cutting planes, shareable deep links, and snapshot thumbnails rendered offscreen. Saved views shipped in Motif Review on this system."
    ]
  },
  {
    "title": "Product Analytics",
    "paragraphs": [
      "I set up Amplitude so the team could see how customers use the product: groups, accounts, asset events, and beta-branch tracking. I later added employee and partner flags to separate internal usage, and tracking for AI upscaling."
    ]
  },
  {
    "title": "Drafting Tools in Rust",
    "paragraphs": [
      "When I moved to the Documentation team, Motif Design was being built in Rust, which I had not used before. My job was to ship core 2D drafting features while learning the language.",
      "I built image placement, annotation and dimensioning tools, drafting views, and templatized custom title blocks. Each one supports PDF export, and I exposed image placement and drawing content to Motif's AI agent through agent-facing APIs. These features now make up a core part of Motif Design's drafting toolset."
    ]
  },
  {
    "title": "PDF Import Pipeline",
    "paragraphs": [
      "PDF import in Motif Design needed backend processing before it could reach general availability, and I took ownership of getting it there.",
      "I built the pipeline end to end. The control plane enqueues jobs to SQS, and a dedicated worker pulls source files from S3 and renders pages to PNG and SVG. I also set up CI for the worker's development deployments. PDF import shipped to general availability, and I then built PDF attachments in chat and an agent tool that reads a project's PDFs on top of it."
    ]
  },
  {
    "title": "Agent Harness",
    "paragraphs": [
      "Coding agents could edit our code but could not see what the app was doing at runtime, so they could not confirm a bug fix or a performance change. I set out to give them that visibility.",
      "I built an MCP server whose tools return the live scene graph, scene state, and Chrome DevTools Protocol performance data. I added a worktree proxy so parallel agents can each run their own dev server. Agents can now reproduce bugs, fix them, and verify performance improvements against real measurements."
    ]
  },
  {
    "title": "pnpm Migration",
    "paragraphs": [
      "Parallel agentic development meant running many git worktrees at once. With Yarn, every worktree needed its own slow install and its own copy of dependencies. I owned fixing this across three repositories.",
      "I wrote the technical design doc, got approval from the Frontend Guild, and rolled out pnpm in two stages: Yarn to pnpm 9, then pnpm 11 with Node 24. On the web client, installs went from 52.3 s to 29.4 s (1.78x faster), and disk use at 10 worktrees went from 8.91 GB to 0.73 GB (about 12x less), because pnpm's shared store stays flat as worktrees are added. The pnpm 11 stage also protected us against the Shai-Hulud npm worm: install scripts are off by default, and new releases wait 24 hours before they can be installed."
    ]
  },
  {
    "title": "Team Throughput",
    "paragraphs": [
      "On the Documentation team, I wanted AI tooling to raise the whole team's output, not only mine.",
      "I built composable skills infrastructure for our coding agents: skill composition, a map of how skills relate, and skills for clearing worktrees and explaining the codebase. I also wrote onboarding docs so the rest of the team could use them. After I joined, the team's merge request volume, excluding my own, grew 137%, compared with 78% and 85% on other teams."
    ]
  },
  {
    "title": "Mentoring",
    "paragraphs": [
      "Before moving teams, I onboarded new engineers to the web client, walking them through the Three.js rendering stack and the codebase architecture. I also review merge requests and contributed to a graphics workshop."
    ]
  }
];

export default function MotifPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PortPagePanel mode="off-white">
        <h3 style={{ marginTop: "25px" }} className="port-page-section-title">
          Motif
        </h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "25px",
          }}
          className="port-page-section-content-offset"
        >
          <p>
            Motif is a browser-based workspace for 2D drawings and 3D models,
            used by architecture, engineering, and construction teams. I've built
            many features in this performance-sensitive environment, in React
            and Three.js for Motif Review and in Rust and WebAssembly for Motif
            Design.
          </p>
          <div className="overview-details" style={{ flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p className="overview-details-title">Role</p>
              <p className="overview-details-content">Senior Software Engineer</p>
            </div>
            <div>
              <p className="overview-details-title">Purpose</p>
              <p className="overview-details-content">Work</p>
            </div>
            <div>
              <p className="overview-details-title">Date</p>
              <p className="overview-details-content">June 2024 - Present</p>
            </div>
          </div>
        </div>
      </PortPagePanel>
      <PortPagePanel>
        <img className="image-panel-img" src={MotifLogo} alt="Motif logo" />
      </PortPagePanel>
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">Product Overview</h3>
        <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
          <p>
            The demo below, made by Motif, shows the shared 2D and 3D canvas.
            The sections after it describe my part of the work.
          </p>
          <ProductDemo
            title="Exploring the shared 2D and 3D canvas"
            src={"https://dms.licdn.com/playlist/vid/v2/D5605AQEk8a1r23mkqA/mp4-720p-30fp-crf28/B56Zb.009HH4BQ-/0/1748031987112?e=2147483647&v=beta&t=V8vEWy8Sb8syqYVQBD9VhZKk0UYGmnxOcrNbbzP-IQQ"}
            poster={"https://media.licdn.com/dms/image/v2/D5605AQEk8a1r23mkqA/videocover-high/B56Zb.009HH4Bs-/0/1748031985437?e=2147483647&v=beta&t=fKi3x9HXfMPVqAnRCmOQ_nomheZW_aundxvhxbIIuFA"}
            source="https://www.linkedin.com/posts/buildwithmotif_bim-aec-designcollaboration-activity-7333144982599467009-Tx5K"
          />
          <ProductImage
            title="Comments in context"
            alt="Architectural drawing with a discussion between an architect and engineer in Motif's comments panel"
            src="https://cdn.prod.website-files.com/6a8625fd32fc615c2359e2cb/6a9ebe9a221a825a42546ea7_Centralize%20feedback.webp"
            source="https://motif.io/review/sheet-review"
          />
        </div>
      </PortPagePanel>
      {sections.map(({ title, paragraphs }, index) => (
        <PortPagePanel key={title} mode={index % 2 === 0 ? "off-white" : undefined}>
          <h3 className="port-page-section-title">{title}</h3>
          <div className="port-page-section-content-offset">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {title === "Drafting Tools in Rust" && (
              <ProductImage
                title="Drawing review and annotation"
                alt="Exploded building drawing in Motif with annotation tools and a collaborator's markup"
                src="https://cdn.prod.website-files.com/6a8625fd32fc615c2359e2cb/6a9ebe9adace5e1841af7508_Review%20clearly.webp"
                source="https://motif.io/review/sheet-review"
              />
            )}
          </div>
        </PortPagePanel>
      ))}
    </>
  );
}
