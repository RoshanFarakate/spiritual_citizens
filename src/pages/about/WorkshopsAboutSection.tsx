import React, { useEffect } from "react";
import { Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import Section from "./Section";
import WorkshopLogo from "../../assets/about_images/Layer_3.png";

const WorkshopsSection = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/workshops") {
      document.getElementById("workshops-section")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.pathname]);

  return (
    <Box sx={{ bgcolor: "white" }}>
      <Section
        id="workshops-section"
        logo={WorkshopLogo}
        title="Workshops"
        points={[
          "Delivers immersive, experiential learning that leads to lasting personal transformation",
          "Offers structured, high-impact sessions ideal for corporate teams, executives, and students",
          "Facilitates group engagement and collaboration, enhancing team cohesion and communication",
          "Customizes each workshop to meet specific organizational or individual needs",
          "Guides participants through a step-by-step process of personal empowerment",
          "Builds emotional resilience and mental clarity through guided practices",
          "Equips participants with tools they can integrate into daily life for sustained well-being",
        ]}
      />
    </Box>
  );
};

export default WorkshopsSection;
