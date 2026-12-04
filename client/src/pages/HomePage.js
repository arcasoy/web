import React, { useState, forwardRef, useContext } from "react";
import styled from "styled-components";

//Import assets
import headshot from "../assets/images/headshot.jpg";
import resume from "../assets/Alexander Arcasoy Resume 2024.pdf";

//Import components
import Parallax from "../components/Parallax";
import HomePanel from "../components/HomePanel";
import StyledButton from "../components/Button";
import PortPanelCardViewer from "../components/PortPanelCardViewer";

//Import Context
import { GlobalStateContext } from "../context/globalState";

// Styled Components
const StyledHeadshot = styled.img`
  object-fit: cover;
  object-position: center;
  border-radius: 100%;
  border: solid;
  border-color: #FC6238;
  border-width: 7.5px;

  width: 45%;
`;

const StyledPanelP = styled.p`
  font-size: clamp(14px, 5vw, 25px);
`;

const HomePage = forwardRef((props, ref) => {
  // get Global State Context
  const { scrollDynamicOffset, setScrollDynamicOffset } =
    useContext(GlobalStateContext);

  // contact form states
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formMsg, setFormMsg] = useState("");

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    console.log(e);

    try {
      let res = await fetch(
        "https://saozakhsz5.execute-api.us-east-1.amazonaws.com/PortfolioContact",
        {
          method: "POST",
          body: JSON.stringify({
            name: formName,
            email: formEmail,
            subject: formSubject,
            message: formMsg,
          }),
        }
      );
      let resJson = await res.json();
      if (res.status === 200) {
        setFormName("");
        setFormEmail("");
        setFormSubject("");
        setFormMsg("Message Sent!");
      } else {
        setFormMsg("An error occured");
      }
    } catch (err) {
      console.log(err);
    }
    document.forms["contactForm"].reset();
  };

  return (
    <>
      <Parallax
        imgPath="wenhao-ryan-zGx9P250WaE-unsplash.jpg"
        aspectRatio="2.5"
        name="true"
      />
      <HomePanel id="aboutPanel">
        <div
          id="about-panel-wrapper"
          style={{ maxWidth: "1000px", margin: "auto" }}
        >
          <h4>
            Nice to meet you. I'm an <br />
            Engineer based in New York City.
          </h4>
          <StyledHeadshot
            src={headshot}
            id="homepageHeadshot"
            alt="Headshot of Alex"
            style={{ aspectRatio: "1 / 1" }}
          ></StyledHeadshot>
          <h4>
            I'm interested in how technology shapes the way we live, think, and
            move.
          </h4>
          <div id="about-content">
            <p style={{ textAlign: "left" }}>
              Based in Manhattan, I'm a Senior Software Engineer at Motif with
              a background in mechanical engineering and software. In 2021, I
              graduated from Northeastern University with degrees in Mechanical
              Engineering (B.S.) and Engineering Management (M.S.).
              <br /> <br />
              That mix informs my approach to systems and interfaces, with a
              focus on how thoughtful design can improve everyday life. Outside
              of work, I enjoy weightlifting, cycling, electronic music, and
              snowboarding.
            </p>
          </div>
        </div>
      </HomePanel>
      <Parallax imgPath="maarten-deckers-T5nXYXCf50I-unsplash.jpg" />
      <HomePanel id="resumePanel">
        <h2>Resume</h2>
        <StyledPanelP>
          To view my resume, please click the button below.
        </StyledPanelP>
        <StyledButton
          onClick={() => window.open(resume, "_blank", "noopener,noreferrer")}
        >
          View
        </StyledButton>
      </HomePanel>
      <Parallax />
      <HomePanel id="portfolioPanel">
        <h2>Portfolio</h2>
        <StyledPanelP>
          Click a project to read its case study
        </StyledPanelP>
        <PortPanelCardViewer />
      </HomePanel>
      <Parallax imgPath="meritt-thomas-PWA7RiUBBIo-unsplash.jpg" />
      <HomePanel id="contactPanel">
        <h2>Contact</h2>
        <form
          name="contactForm"
          id="contact-form"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
          //action="https://saozakhsz5.execute-api.us-east-1.amazonaws.com/PortfolioContact"
          //method="POST"
          target="contactPanel"
          onSubmit={handleFormSubmit}
        >
          <input
            type="text"
            placeholder="Name"
            className="contact-input"
            aria-label="Name input"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Email"
            className="contact-input"
            aria-label="Email input"
            value={formEmail}
            onChange={(e) => setFormEmail(e.target.value)}
          />
          <input
            type="text"
            placeholder="Subject"
            className="contact-input"
            aria-label="Subject input"
            value={formSubject}
            onChange={(e) => setFormSubject(e.target.value)}
          />
          <textarea
            type="text"
            placeholder="Type your message here..."
            rows="5"
            className="contact-input"
            aria-label="Message input"
            value={formMsg}
            onChange={(e) => setFormMsg(e.target.value)}
          ></textarea>
          <StyledButton
            type="submit"
            style={{ maxWidth: "200px", alignSelf: "center" }}
          >
            Submit
          </StyledButton>
        </form>
      </HomePanel>
    </>
  );
});

export default HomePage;
