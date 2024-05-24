// Import packages
import React, { useEffect, useState } from "react";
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

interface Props {
  toggle: boolean;
}

export default function PortPanelCardViewer(props: Props) {
  const [softwareCards, setSoftwareCards] = useState<Array<any>>([])
  const [hardwareCards, setHardwareCards] = useState<Array<any>>([])

  useEffect(( )=> {
    const softwareCardsNew:Array<any> = [...softwareCards];
    const hardwareCardsNew:Array<any>= [...hardwareCards];

    for (const [, value] of Object.entries(PortProjects)) {
      if (value.category === 'software') softwareCardsNew.push(value)
      else if (value.category === 'hardware') hardwareCardsNew.push(value)
    }

    setSoftwareCards(softwareCardsNew)
    setHardwareCards(hardwareCardsNew)
  }, [])

  return (
    <StyledDiv className="port-panel-cards-wrapper">
      {props.toggle
        ? softwareCards.map((cardContent, key) => {
            return <PortPanelCard key={key} content={cardContent} />;
          })
        : hardwareCards.map((cardContent, key) => {
            return <PortPanelCard key={key} content={cardContent} />;
          })}
    </StyledDiv>
  );
}
