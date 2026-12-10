// Import packages
import React, { useEffect } from "react";

// Import components
import PortPagePanel from "../components/PortPagePanel";

// Import assets
import DoverLogo from "../assets/images/portfolioItems/Dover/DoverCorpLogo.png";
import PortProjectsJSON from "../assets/images/portfolioItems/PortfolioSite/PortProjectsJSON.PNG";
import ContactFormAWS from "../assets/images/portfolioItems/PortfolioSite/ContactFormAWS.PNG";
import StayUpdatedAWS from "../assets/images/portfolioItems/PortfolioSite/StayUpdatedAWS.PNG";

/*
Sections:
  Mentor
  SpecView: Rollup
  glTF Pipeline: AWS, lambdas (servless), SQS, API gatway, orchestrator, DLQ
*/

export default function DoverPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  });

  return (
    <>
      {/* Overview panel */}
      <PortPagePanel mode="off-white">
        <h3 style={{ marginTop: "25px" }} className="port-page-section-title">
          Dover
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
            I built 3D products for Dover's learning management system,
            including a reusable model viewer and a serverless asset pipeline.
          </p>
          <div className="overview-details">
            <div>
              <p className="overview-details-title">Role</p>
              <p className="overview-details-content">Software Engineer</p>
            </div>
            <div>
              <p className="overview-details-title">Purpose</p>
              <p className="overview-details-content">Work</p>
            </div>
            <div>
              <p className="overview-details-title">Date</p>
              <p className="overview-details-content">Nov. 2022 - June 2024</p>
            </div>
          </div>
        </div>
      </PortPagePanel>
      {/* Image panel */}
      <PortPagePanel>
        <img
          className="image-panel-img"
          src={DoverLogo}
          alt="Dover Corporation Logo"
        ></img>
      </PortPagePanel>
      {/* glTF panel */}
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">glTF Pipeline</h3>
        <div className="port-page-section-content-offset">
          <p>
            Many of Dover's products rely on glTF, a 3D asset format, and needed
            shared, scalable logic for converting, compressing, and decorating
            models. I designed and built the glTF Pipeline to provide it.
            <br /> <br />
            The pipeline is serverless on AWS. Requests come in through API
            Gateway, which checks authorization and passes them to an
            orchestrator Lambda. The orchestrator reads the requested operation
            and sends the payload to that operation's SQS queue, where a
            dedicated Lambda processes it and writes the result, usually to S3.
            Each processing Lambda has a dead-letter queue, so failed jobs are
            kept for review instead of being lost.
            <br /> <br />
            The compression step reduced file sizes by up to 90%, which cut
            client load times proportionally.
          </p>
        </div>
      </PortPagePanel>
      {/* SpecView panel */}
      <PortPagePanel>
        <h3 className="port-page-section-title">SpecView</h3>
        <div className="port-page-section-content-offset">
          <p>
            SpecView is a configurable glTF model viewer delivered as a Web
            Component. Customers upload 3D assets and turn on the features they
            need: standard glTF features such as animations, plus measurements,
            annotations, and view controls.
            <br /> <br />
            I built the viewer, an internal tool called the Visualizer, in React
            with Three.js and R3F, and set up a Web Component library around it
            with Rollup. Both are published to AWS CodeArtifact: other teams
            install the Visualizer from the internal npm registry, and customers
            get SpecView as a framework-agnostic Web Component.
            <br /> <br />
            One viewer now served as both an external product and an internal
            tool. Mentor, Dover's 3D learning management system, ran on the
            Visualizer, and sharing one viewer reduced the maintenance of 3D
            implementations across the company.
          </p>
        </div>
      </PortPagePanel>
      {/* Mentor panel */}
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">Mentor</h3>
        <div className="port-page-section-content-offset">
          <p>
            <a href="https://cdsvisual.com/digital-work-instructions/">
              Mentor
            </a>{" "}
            is a 3D learning management system for manufacturing work
            instructions, built on the Visualizer. Admins decorate a glTF model
            with step-by-step animations, annotations, lighting, and material
            and texture changes. Workers then learn assembly steps from those
            models on the manufacturing floor, and the app tracks their
            progress and answers to questions.
            <br /> <br />
            I developed 3D features for Mentor using React, Node.js, CosmosDB,
            S3, and TypeScript.
          </p>
        </div>
      </PortPagePanel>
    </>
  );
}
