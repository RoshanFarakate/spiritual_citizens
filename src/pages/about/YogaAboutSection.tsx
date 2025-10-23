import React, { useEffect } from "react";
import { Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import Section from "./Section";
import YogaLogo from "../../assets/about_images/Layer_1.png";

const YogaSection = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/yoga") {
      document.getElementById("yoga-section")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.pathname]);

  return (
    <Box sx={{ bgcolor: "white" }}>
      <Section
        id="yoga-section"
        logo={YogaLogo}
        title="Yoga"
        points={[
          "Enhances physical flexibility and strength through guided yoga sessions",
          "Promotes inner peace by combining ancient yogic wisdom with practical techniques",
          "Supports spiritual growth and self-awareness, guiding you toward higher consciousness",
          "Encourages consistent personal development—physically, mentally, and spiritually",
          "Creates a structured path for transformation, one session at a time",
        ]}
      />
    </Box>
  );
};

export default YogaSection;
