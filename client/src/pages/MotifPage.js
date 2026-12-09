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
    "title": "Rendering and Interaction",
    "paragraphs": [
      "Motif combines 2D drawings and 3D models in a shared workspace. My initial work focused on how users navigate and interact with this content. I built SVG import and box selection for 2D content and 3D assets, and fixed clipping issues with orthographic cameras and zoom-to-fit behavior.",
      "The workspace uses a grid to position content relative to a workplane. I worked on project units, progressive grids, and grid origins based on the active workplane, with the grid drawn in its own render pass. Related work included workplane orientation, rotation, and preview materials, along with offscreen rendering fixes for crashes, image orientation, aspect ratios, and memory use.",
      "Saved views allow users to return to a particular view of a model. I built a view-state manager, then added persistence, clipping and cutting planes, shareable links, and snapshot thumbnails. This also involved fixing section caps and selection highlights."
    ]
  },
  {
    "title": "Performance and Reliability",
    "paragraphs": [
      "Loading images and models repeatedly adds network requests and delays when opening a workspace. To reduce this, I implemented persistent asset caching using IndexedDB. The cache includes cleanup, configurable expiration, and invalidation when a user logs out.",
      "On the rendering side, I worked on image levels of detail, GPU memory leaks, and stability during bulk uploads. A dedicated queue controls requests for image detail, while request throttling keeps image loading within HTTP/2 stream limits. I also added cleanup for Three.js resources when switching boards or destroying viewers.",
      "Other performance work included reducing allocations during rendering and fixing animations and idle rendering to avoid unnecessary work. For multiplayer sessions, I updated reconnection behavior to reload the board state after a connection was restored."
    ]
  },
  {
    "title": "Canvas Tools and Collaboration",
    "paragraphs": [
      "Project units need to stay consistent from project creation through object editing. I implemented this system across the creation flow and properties panel, including object dimensions and numeric input behavior.",
      "I also worked on tools for organizing content on the canvas. These included frame creation and titles, placement on active workplanes, thumbnails, axis-constrained movement, and parenting for sketches, images, views, and other assets. Upload placeholders, outlines, rendering fallbacks, and asset replacement provided feedback and controls as assets were added or changed.",
      "For collaboration, I worked on rich text comments, links, mentions, and saved camera views, including compatibility fixes for the embedded Revit browser. Outside the canvas, this involved organization switching, combined organization and project invitations, authentication, and navigation.",
      "To track product usage, I set up Amplitude and Fathom analytics and added event tracking. I then refined the tracking to filter bots, distinguish internal usage, and remove personally identifiable information."
    ]
  },
  {
    "title": "Views and Documentation",
    "paragraphs": [
      "After becoming a Senior Software Engineer, I expanded saved views and worked on sheets and sheet sets. This included placing and resizing content, reflow, scene-tree integration, comments, and support for 3D content on sheets.",
      "I later joined the Documentation team, learning Rust while developing features for the next version of Motif. My work included drawing and annotation lines, line patterns, level heads, dimensions, and modeling and detailing toolbars. I also added standalone drafting views, rectangular crops, and visibility overrides.",
      "Image placement tools included drag-and-drop, snapping, rotation, aspect-ratio locking, and foreground and background controls. Other work covered custom title block authoring and placement, view-tag numbering, bulk classification editing, editable Revit and IFC categories, asset renaming, and floor-plan view controls."
    ]
  },
  {
    "title": "PDF Processing",
    "paragraphs": [
      "PDF import requires both application tools and backend processing to make document content available in the workspace. I brought the feature to general availability and built the supporting pipeline. Import requests are queued in SQS and processed by a dedicated worker, which accesses files in S3 and produces PNG and SVG output. I also added CI support for development deployments.",
      "Related features included PDF attachments in chat, a tool for agents to read project PDFs, and APIs for image placement and drawing content. For custom title blocks, I connected authoring and placement with worker ingestion and PDF export.",
      "I worked on export behavior so that line patterns, model and detail lines, image depth, line caps, and view tags more closely matched their appearance on the canvas. Backend work also included schema changes for clipping-plane transforms and asset styles, and consolidating a separate web application into the Rust project."
    ]
  },
  {
    "title": "Developer Tools",
    "paragraphs": [
      "Alongside product development, I built tools for the team's development workflow. These automated merge-request creation and review, issue lookup, and the addition of behavior-driven tests for existing features. I also built an MCP harness and a worktree proxy that allows coding agents to run parallel development servers.",
      "For continuous integration, I automated ticket updates after merges, repaired post-merge pipelines, and introduced merge trains. Other work included Windows development support, test-coverage feedback in the editor, dependency upgrades, and separating command handling from image-generation orchestration.",
      "Using multiple worktrees also meant installing the same project dependencies repeatedly. I designed and rolled out a migration to pnpm across three repositories to support this workflow. On the client project, measured install time dropped from about 52 seconds to 29 seconds. Disk use across ten worktrees dropped from roughly 8.9 GB to 0.73 GB. The migration also added controls for dependency install scripts and newly published packages.",
      "I documented these workflows and created reusable agent skills and composition tools for the team. This included onboarding instructions and clarifying which skill instructions take precedence."
    ]
  },
  {
    "title": "Mentoring",
    "paragraphs": [
      "I helped onboard engineers to the Three.js rendering stack and application architecture through code reviews, graphics workshops, and technical documentation. As I built new tools and systems, I also documented how they worked so other engineers could use and maintain them."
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
        <h3 className="port-page-section-title">Motif</h3>
        <div className="port-page-section-content-offset">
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
          <p>
            Motif is a shared workspace for 2D drawings and 3D models. I joined
            as a Software Engineer in June 2024 and was promoted to Senior
            Software Engineer in April 2026. My work includes the rendering
            system, canvas and documentation tools, PDF processing, and tools
            for the development team.
          </p>
        </div>
      </PortPagePanel>
      <PortPagePanel>
        <img className="image-panel-img" src={MotifLogo} alt="Motif logo" />
      </PortPagePanel>
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">Product Overview</h3>
        <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
          <p>
            The demo below shows Motif's shared 2D and 3D workspace, built by
            the Motif team. The following sections describe my work on the
            application and its supporting systems.
          </p>
          <ProductDemo
            title="Exploring the shared 2D and 3D canvas"
            src={"https://dms.licdn.com/playlist/vid/v2/D5605AQEk8a1r23mkqA/mp4-720p-30fp-crf28/B56Zb.009HH4BQ-/0/1748031987112?e=2147483647&v=beta&t=V8vEWy8Sb8syqYVQBD9VhZKk0UYGmnxOcrNbbzP-IQQ"}
            poster={"https://media.licdn.com/dms/image/v2/D5605AQEk8a1r23mkqA/videocover-high/B56Zb.009HH4Bs-/0/1748031985437?e=2147483647&v=beta&t=fKi3x9HXfMPVqAnRCmOQ_nomheZW_aundxvhxbIIuFA"}
            source="https://www.linkedin.com/posts/buildwithmotif_bim-aec-designcollaboration-activity-7333144982599467009-Tx5K"
          />
        </div>
      </PortPagePanel>
      {sections.map(({ title, paragraphs }, index) => (
        <PortPagePanel key={title} mode={index % 2 === 0 ? "off-white" : undefined}>
          <h3 className="port-page-section-title">{title}</h3>
          <div className="port-page-section-content-offset">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {title === "Canvas Tools and Collaboration" && (
              <ProductImage
                title="Comments in context"
                alt="Architectural drawing with a discussion between an architect and engineer in Motif's comments panel"
                src="https://cdn.prod.website-files.com/6a8625fd32fc615c2359e2cb/6a9ebe9a221a825a42546ea7_Centralize%20feedback.webp"
                source="https://motif.io/review/sheet-review"
              />
            )}
            {title === "Views and Documentation" && (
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
