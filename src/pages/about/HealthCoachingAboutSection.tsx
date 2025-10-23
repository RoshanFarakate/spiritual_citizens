import React, { useEffect } from "react";
import { Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import Section from "./Section";
import HealthLogo from "../../assets/about_images/Layer_2.png";

const HealthCoachingSection = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/health-coaching") {
      document.getElementById("health-coaching-section")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.pathname]);

  return (
    <Box sx={{ bgcolor: "white" }}>
      <Section
        id="health-coaching-section"
        logo={HealthLogo}
        title="Health-Coaching"
        points={[
          "Personalized Health Coaching: Tailored plans that suit your unique needs and goals.",
          "Sustainable Weight Loss: Support to shed excess weight without fad diets or quick fixes.",
          "Break Unhealthy Habits: Learn strategies to overcome behaviors that hinder your well-being.",
          "Lasting Behavior Change: Develop new, healthier routines that stick for the long term.",
          "Disease Management Support: Helps manage and potentially reverse lifestyle-related conditions like obesity, type 2 diabetes, and hypertension.",
          "Mental & Emotional Balance: Tools and guidance for reducing stress, improving focus, and enhancing emotional resilience.",
          "Compassionate, Evidence-Based Guidance: Led by a Harvard Medical School certified coach with decades of wellness experience.",
        ]}
      />
    </Box>
  );
};

export default HealthCoachingSection;
