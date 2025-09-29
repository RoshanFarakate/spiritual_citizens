import React from "react";
import Box from "@mui/material/Box";
import HeroImage from "../assets/home_images/home_page_main_image.png";

const Hero: React.FC = () => {
  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        position: "relative",
        overflow: "visible",
      }}
    >
      <Box
        sx={{
          width: "70%",
          height: "100%",
          bgcolor: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          pl: "4rem",
          gap: "1.5rem",
          zIndex: 2,
        }}
      >
        <p style={{ margin: 0, fontSize: "54px", fontWeight: 800, fontFamily: "Playfair Display, serif", color: "#000" }}>
          Where Movement
        </p>
        <p style={{ margin: 0, fontSize: "54px", fontWeight: 800, fontFamily: "Playfair Display, serif", color: "#000" }}>
          Meets Mindfulness
        </p>
        <b style={{ fontSize: "22px", fontFamily: "Outfit, sans-serif", color: "#1c0e33" }}>
          Begin the Journey Inward, With every Breath.
        </b>

        <Box sx={{ display: "flex", gap: "1rem", mt: "1.5rem", width: "60%" }}>
          <div style={{ flex: 1, height: "49px", borderRadius: "8px", border: "5px solid #000", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontFamily: "Outfit, sans-serif", cursor: "pointer" }}>
            <b>Know More</b>
          </div>
          <div style={{ flex: 1, height: "49px", borderRadius: "8px", backgroundColor: "#f47a21", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", color: "#fff", fontFamily: "Outfit, sans-serif", cursor: "pointer" }}>
            <b>Book a Session</b>
          </div>
        </Box>
      </Box>
      <Box
        sx={{
          width: "30%",
          height: "100%",
          bgcolor: "black",
          zIndex: 2,
        }}
      />
      <Box
        component="img"
        src={HeroImage}
        alt="Hero"
        sx={{
          position: "absolute",
          bottom: 0,
          left: "50%",
        //   transform: "translateX(-50%)",
          height: "500px",
          objectFit: "cover",
          zIndex: 3,
        }}
      />
    </Box>
  );
};

export default Hero;
