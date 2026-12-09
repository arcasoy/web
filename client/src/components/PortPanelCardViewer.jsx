// Import packages
import React from "react";
import styled from "styled-components";

// Import Project Data
import PortProjects from "../data/PortProjects.json";

// Import components
import PortPanelCard from "./PortPanelCard";

const StyledDiv = styled.div`
  max-width: 750px;
  margin: auto;
  display: grid;
  grid-gap: 10px;
  padding: 10px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  justify-items: center;
  justify-content: center;
  margin-bottom: 2rem;
`;

export default function PortPanelCardViewer() {
  return (
    <StyledDiv className="port-panel-cards-wrapper">
      {Object.values(PortProjects).map((project) => (
        <PortPanelCard key={project.path} content={project} />
      ))}
    </StyledDiv>
  );
}
