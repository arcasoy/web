import { useEffect } from "react";
import PortPagePanel from "../components/PortPagePanel";
import MotifAgentHarness from "../components/MotifAgentHarness";
import MotifHero from "../assets/images/portfolioItems/Motif/motif-hero.mp4";
import MotifHeroPoster from "../assets/images/portfolioItems/Motif/motif-hero-poster.jpg";
import MotifViews from "../assets/images/portfolioItems/Motif/motif-views.mp4";
import MotifViewsPoster from "../assets/images/portfolioItems/Motif/motif-views-poster.jpg";
import MotifLogo from "../assets/images/portfolioItems/Motif/MotifLogo.svg";

// Motif's homepage hero video, playing on loop like it does on motif.io.
function LoopVideo({ src, poster, caption, source }) {
  return (
    <figure style={{ margin: "1.5rem auto", width: "100%", maxWidth: "900px" }}>
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={poster}
        aria-label={caption}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          borderRadius: "8px",
        }}
      >
        <source src={src} type="video/mp4" />
      </video>
      <figcaption>
        {caption} · Product video courtesy of{" "}
        <a href={source} target="_blank" rel="noreferrer">
          Motif
        </a>
      </figcaption>
    </figure>
  );
}

const subhead = { fontSize: "15px", margin: "0 0 0.75rem" };

function Stats({ items }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1rem 2.5rem",
        margin: "0.5rem 0 0.25rem",
      }}
    >
      {items.map(([value, label]) => (
        <div key={label} style={{ maxWidth: "220px" }}>
          <p
            style={{
              fontFamily: "Lulo-Clean",
              fontSize: "22px",
              color: "#FC6238",
              margin: 0,
            }}
          >
            {value}
          </p>
          <p style={{ margin: "0.25rem 0 0", fontSize: "15px" }}>{label}</p>
        </div>
      ))}
    </div>
  );
}

const groups = [
  {
    title: "Review Features",
    subtitle: "Motif Review, React and Three.js",
    subsections: [
      {
        title: "Unit System",
        paragraphs: [
          "Motif Review needed one consistent unit system from project creation through object editing, and several teams had a stake in how it behaved.",
          "I led the cross-team discussion to settle the behavior, then built the system end to end, including the type system behind it. Every value carries a unit type and is stored in base SI units. A value entered in any unit is converted to SI on input and shown in the project's own units, so a length typed in feet in a metric project is stored and displayed correctly. I connected this to unit selection at project creation, project unit properties, and the unit properties panel. Motif Review relies on it today.",
        ],
      },
      {
        title: "Asset Caching",
        paragraphs: [
          "Each time a user reopened a project, Motif Review downloaded its images and models again. I was responsible for reducing that repeat cost for users and for our servers.",
          "I designed a client-side cache in IndexedDB that keeps assets after the first download, expires them with a dynamic max-age, cleans up old entries, and clears on log-out. Repeat load times dropped by up to 80%, and server load dropped with them.",
        ],
        stats: [["Up to 80%", "faster repeat loads"]],
      },
      {
        title: "Other Features",
        paragraphs: [
          "I built many other features on Motif Review, including rich-text comments, org and project invites, a progressive grid, box selection, and frames.",
        ],
      },
    ],
  },
  {
    title: "Adoption",
    subtitle: "Motif Review, getting the product to take off",
    subsections: [
      {
        title: "Rendering Performance",
        paragraphs: [
          "Once adoption kicked off, customers with large models were reporting slow loads and laggy scenes. Motif Review renders multi-gigabyte 3D scenes alongside 2D drawings in the browser, and at that size users also hit blurry image LODs, leaking GPU memory, and instability during bulk uploads. I went back into the existing rendering systems to fix them.",
          "I added a targeted queue for LOD requests, throttled image fetches to stay under HTTP/2 stream limits, disposed of Three.js caches when switching boards, and reduced per-frame allocations in the render loop. I also moved the grid into its own render pass. The client now holds interactive frame rates on multi-gigabyte scenes, and the memory leaks on board switching are fixed.",
        ],
      },
      {
        title: "Product Analytics",
        paragraphs: [
          "I set up Amplitude so the team could see how customers use the product: groups, accounts, asset events, and beta-branch tracking. I later added employee and partner flags to separate internal usage, and tracking for AI upscaling.",
        ],
      },
      {
        title: "View State System",
        paragraphs: [
          "Saved views needed a reliable way to capture and restore exactly what a user was looking at, including the camera and any clipping.",
          "I built the ViewStates manager as that foundation, then built saved views on top of it: persistence, clipping and cutting planes, shareable deep links, and snapshot thumbnails rendered offscreen. Saved views shipped in Motif Review on this system.",
        ],
      },
      {
        title: "Agent Harness",
        paragraphs: [
          "Coding agents could edit our code but could not see what the app was doing at runtime, so they could not confirm a bug fix or a performance change. I set out to give them that visibility.",
          "I built an MCP server whose tools return the live scene graph, scene state, and Chrome DevTools Protocol performance data. Cognito only allowed one local port, so I added a worktree proxy that lets parallel agents each run their own dev server. Agents can now reproduce bugs, fix them, and verify performance improvements against real measurements.",
        ],
      },
      {
        title: "Mentoring",
        paragraphs: [
          "Before moving teams, I onboarded new engineers to the web client, walking them through the Three.js rendering stack and the codebase architecture.",
        ],
      },
    ],
  },
  {
    title: "Motif Design",
    subtitle: "Documentation team, Rust and WebAssembly",
    subsections: [
      {
        title: "Documentation Tools in Rust",
        paragraphs: [
          "Motif Design is built on a Rust-based entity component system (ECS) and runs in the browser through WebAssembly. On the Documentation team, I shipped the features teams use to produce construction documents.",
          "I built image placement, annotation and dimensioning tools, drafting views, and templatized custom title blocks. Each one supports WYSIWYG PDF export, so the sheets a team sees on screen are exactly the sheets they issue for permitting and construction. I also exposed each feature to Motif's AI agent through agent-facing APIs, so the agent can use these tools on a user's drawings. These features now make up a core part of Motif Design's documentation toolset.",
        ],
      },
      {
        title: "PDF Import Pipeline",
        paragraphs: [
          "PDF import in Motif Design needed backend processing before it could reach general availability, and I took ownership of getting it there.",
          "I built the pipeline end to end. The control plane enqueues jobs to SQS, and a dedicated worker pulls source files from S3 and renders pages to PNG and SVG. I also set up CI for the worker's development deployments. PDF import shipped to general availability, and I then built PDF attachments in chat and an agent tool that reads a project's PDFs on top of it.",
        ],
      },
      {
        title: "pnpm Migration",
        paragraphs: [
          "Parallel agentic development meant running many git worktrees at once. With Yarn, every worktree needed its own slow install and its own copy of dependencies. I owned fixing this across three repositories, covering both Motif Review and Motif Design.",
          "I wrote the technical design doc, got approval from the Frontend Guild, and rolled out pnpm in two stages: Yarn to pnpm 9, then pnpm 11 with Node 24. On the web client, installs went from 52.3 s to 29.4 s (1.78x faster), and disk use at 10 worktrees went from 8.91 GB to 0.73 GB (about 12x less), because pnpm's shared store stays flat as worktrees are added. The pnpm 11 stage also protected us against the Shai-Hulud npm worm: install scripts are off by default, and new releases wait 24 hours before they can be installed.",
        ],
        stats: [
          ["1.78x", "faster installs"],
          ["12x", "less disk at 10 worktrees"],
        ],
      },
      {
        title: "Team Throughput",
        paragraphs: [
          "On the Documentation team, I wanted AI tooling to raise the whole team's output, not only mine.",
          "I built composable skills infrastructure for our coding agents: skill composition, a map of how skills relate, and skills for clearing worktrees and explaining the codebase. I also wrote onboarding docs so the rest of the team could use them. After I joined, the team's merge request volume, excluding my own, grew 137%, compared with 78% and 85% on other teams.",
        ],
        stats: [
          ["+137%", "team merge requests, vs. 78% and 85% on other teams"],
        ],
      },
    ],
  },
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
            used by architecture, engineering, and construction teams. I started
            on features for Motif Review in React and Three.js, moved to the
            adoption team to help the product take off, then moved to Motif
            Design's documentation team, working in Rust and WebAssembly.
          </p>
          <div
            className="overview-details"
            style={{ flexWrap: "wrap", gap: "1rem" }}
          >
            <div>
              <p className="overview-details-title">Role</p>
              <p className="overview-details-content">
                Senior Software Engineer
              </p>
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
            The video below, from Motif's website, shows Motif Design's agent
            turning a floor plan into a 3D model. The sections after it describe
            my part of the work.
          </p>
          <LoopVideo
            src={MotifHero}
            poster={MotifHeroPoster}
            caption="Motif's agent turning a floor plan into a 3D model"
            source="https://motif.io"
          />
        </div>
      </PortPagePanel>
      {groups.map(({ title, subtitle, subsections }, index) => (
        <PortPagePanel
          key={title}
          mode={index % 2 === 0 ? undefined : "off-white"}
        >
          <h3 className="port-page-section-title">
            {title}
            {subtitle && (
              <span
                style={{
                  display: "block",
                  fontFamily: "Futura, sans-serif",
                  fontSize: "16px",
                  fontWeight: "normal",
                  letterSpacing: 0,
                  marginTop: "0.5rem",
                }}
              >
                {subtitle}
              </span>
            )}
          </h3>
          <div className="port-page-section-content-offset">
            {subsections.map(({ title: subTitle, paragraphs, stats }, i) => (
              <section
                key={subTitle}
                style={{ marginTop: i === 0 ? 0 : "2.5rem" }}
              >
                {subsections.length > 1 && <h6 style={subhead}>{subTitle}</h6>}
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {stats && <Stats items={stats} />}
                {subTitle === "Agent Harness" && <MotifAgentHarness />}
                {subTitle === "Documentation Tools in Rust" && (
                  <LoopVideo
                    src={MotifViews}
                    poster={MotifViewsPoster}
                    caption="Focused views of one floor, in 2D and 3D"
                    source="https://www.linkedin.com/posts/buildwithmotif_motif-create-architectural-views-details-activity-7528524630169485314-z6SC"
                  />
                )}
              </section>
            ))}
          </div>
        </PortPagePanel>
      ))}
    </>
  );
}
