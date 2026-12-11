// Import packages
import React, { useEffect } from "react";

// Import components
import PortPagePanel from "../components/PortPagePanel";

// Import assets
import AdventLogo from "../assets/images/portfolioItems/Advent/AdventLockup.png";
import CellVideo from "../assets/images/portfolioItems/Advent/advent-cell.mp4";
import CellPoster from "../assets/images/portfolioItems/Advent/advent-cell-poster.jpg";
import VacuumChuck from "../assets/images/portfolioItems/Advent/vacuum-chuck.webp";
import VacuumChuckWelder from "../assets/images/portfolioItems/Advent/vacuum-chuck-welder.jpg";

const figureRow = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "1.5rem",
  marginTop: "1.5rem",
};

const figure = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  margin: 0,
};

const figureImg = {
  height: "clamp(220px, 30vw, 360px)",
  width: "auto",
  maxWidth: "100%",
  objectFit: "contain",
};

export default function AdventPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      {/* Overview panel */}
      <PortPagePanel mode="off-white">
        <h3 style={{ marginTop: "25px" }} className="port-page-section-title">
          Robotic <br />
          Automation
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
            I programmed a production robotic cell that assembles hydrogen fuel
            cell components, including its vision alignment and the protocol
            coordinating its two robots.
          </p>
          <div className="overview-details">
            <div>
              <p className="overview-details-title">Role</p>
              <p className="overview-details-content">
                Automation <br />
                Engineer
              </p>
            </div>
            <div>
              <p className="overview-details-title">Company</p>
              <p className="overview-details-content">
                Advent <br />
                Technologies
              </p>
            </div>
            <div>
              <p className="overview-details-title">Date</p>
              <p className="overview-details-content">Feb. - Oct. 2022</p>
            </div>
          </div>
        </div>
      </PortPagePanel>
      {/* Image panel */}
      <PortPagePanel>
        <img
          className="image-panel-img"
          src={AdventLogo}
          alt="Advent Technologies logo"
        ></img>
      </PortPagePanel>
      {/* Background panel */}
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">Background</h3>
        <div className="port-page-section-content-offset">
          <p>
            Advent Technologies develops hydrogen fuel cells. As an Automation
            Engineer, I programmed the production robotic cell that manufactures
            fuel cell components, writing the robot code in Epson's SPEL+
            language. I also designed and built machinery to improve the
            manufacturing process.
          </p>
          <figure style={{ ...figure, marginTop: "1.5rem" }}>
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={CellPoster}
              aria-label="The robotic cell running"
              style={{ width: "100%", maxWidth: "800px", borderRadius: "8px" }}
            >
              <source src={CellVideo} type="video/mp4" />
            </video>
            <figcaption>
              The cell running, with its two Epson SCARA robots
            </figcaption>
          </figure>
        </div>
      </PortPagePanel>
      {/* Vision Alignment panel */}
      <PortPagePanel>
        <h3 className="port-page-section-title">
          Vision <br />
          Alignment
        </h3>
        <div className="port-page-section-content-offset">
          <p>
            Automated assembly depends on knowing exactly where each component
            is before a robot picks it up. I built the cell's computer vision
            alignment, which located components to 30-micron precision for
            automated assembly.
          </p>
        </div>
      </PortPagePanel>
      {/* Robot Coordination panel */}
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">
          Robot <br />
          Coordination
        </h3>
        <div className="port-page-section-content-offset">
          <p>
            The cell runs two SCARA robots that work together, so they have to
            agree on what each one does and when. I wrote a messaging protocol
            over TCP sockets to coordinate them. Incoming messages go into a
            heap-based priority queue, so the most urgent command is always
            handled first.
          </p>
        </div>
      </PortPagePanel>
      {/* Process Machinery panel */}
      <PortPagePanel>
        <h3 className="port-page-section-title">
          Process <br />
          Machinery
        </h3>
        <div className="port-page-section-content-offset">
          <p>
            Beyond programming, I designed and manufactured machinery to improve
            the process, including a web feeding tension control fixture and a
            dual-chamber vacuum chuck that holds parts in place for ultrasonic
            welding.
          </p>
          <div style={figureRow}>
            <figure style={figure}>
              <img
                loading="lazy"
                decoding="async"
                src={VacuumChuck}
                alt="Machined aluminum dual-chamber vacuum chuck"
                style={figureImg}
              />
              <figcaption>Dual-chamber vacuum chuck</figcaption>
            </figure>
            <figure style={figure}>
              <img
                loading="lazy"
                decoding="async"
                src={VacuumChuckWelder}
                alt="Vacuum chuck clamped beneath the ultrasonic welding horn"
                style={figureImg}
              />
              <figcaption>
                The chuck installed in the ultrasonic welder
              </figcaption>
            </figure>
          </div>
        </div>
      </PortPagePanel>
    </>
  );
}
