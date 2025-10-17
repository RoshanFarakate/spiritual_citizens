import React from "react";
import { Box, Typography } from "@mui/material"; 

// worshop
import OfferingOne from "../assets/offerings_images/offering_one.png"; 
// yoga
import OfferingTwo from "../assets/offerings_images/offering_two.png";
// health coaching
import OfferingThree from "../assets/offerings_images/offering_three.png";

const CarouselPlaceholder = () => {
  const handleClick = (label: string) => {
    let sectionId = "";
    if (label === "WORKSHOPS") sectionId = "workshops-section";
    else if (label === "YOGA") sectionId = "yoga-section";
    else sectionId = "health-coaching-section";

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      {/* ================= Desktop / Laptop Layout ================= */}
      <Box
        sx={{
          display: { xs: "none", sm: "block" },
          position: "relative",
          width: "100%",
          height: "57vw",
        }}
      >
        {/* Top Black Rectangle */}
        <Box sx={{ width: "100%", height: "24.4vw", backgroundColor: "black" }} />

        {/* Blue Dome */}
        <Box
          sx={{
            width: "100%",
            height: "85.2vw",
            backgroundColor: "#2E3B88",
            borderTopLeftRadius: "50%",
            borderTopRightRadius: "50%",
            position: "absolute",
            top: "18.7vw",
            clipPath: "inset(0 0 50% 0)",
          }}
        />

        {/* Bottom Black Rectangle */}
        <Box
          sx={{
            width: "100%",
            height: "15.3vw",
            backgroundColor: "black",
            position: "absolute",
            top: "41.9vw",
          }}
        />

        {/* Orange Bar */}
        <Box
          sx={{
            width: "100%",
            height: "5.1vw",
            backgroundColor: "#F37921",
            position: "absolute",
            top: "52vw",
          }}
        />

        {/* Heading */}
        <Typography
          sx={{
            position: "absolute",
            top: "13.5vw",
            left: "22.8vw",
            width: "54.3vw",
            color: "#FFF",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
            fontSize: "clamp(18px, 4.9vw, 70px)",
            textAlign: "center",
          }}
        >
          Create Your Daily Ritual
        </Typography>

        {/* Subheading */}
        <Typography
          sx={{
            position: "absolute",
            top: "18.8vw",
            left: "29.8vw",
            width: "45.1vw",
            color: "#FFF",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(14px, 2.8vw, 36px)",
            textAlign: "center",
          }}
        >
          Choose what you want from us
        </Typography>

        {/* Domes + Images + Labels */}
        {[
          {
            img: OfferingOne,
            label: "WORKSHOPS",
            domeLeft: "10.2vw",
            imgLeft: "12.8vw",
            textLeft: "10.2vw",
          },
          {
            img: OfferingTwo,
            label: "YOGA",
            domeLeft: "34.6vw",
            imgLeft: "40.9vw",
            textLeft: "34.6vw",
          },
          {
            img: OfferingThree,
            label: "HEALTH COACHING",
            domeLeft: "64.1vw",
            imgLeft: "68.9vw",
            textLeft: "64.1vw",
          },
        ].map((item, i) => (
          <React.Fragment key={i}>
            {/* Dome */}
            <Box
              sx={{
                width: i === 1 ? "30.2vw" : "25.6vw",
                height: "21.2vw",
                backgroundColor: "#FFF",
                borderRadius: "50%",
                position: "absolute",
                top: "24.4vw",
                left: item.domeLeft,
                zIndex: 5,
              }}
            />
            {/* Image */}
            <Box
              component="img"
              src={item.img}
              alt={item.label}
              onClick={() => handleClick(item.label)}
              sx={{
                width: i === 0 ? "20.4vw" : i === 1 ? "17.6vw" : "18.1vw",
                height: i === 0 ? "17.3vw" : i === 1 ? "17vw" : "15vw",
                position: "absolute",
                top: i === 2 ? "28vw" : "26.5vw",
                left: item.imgLeft,
                zIndex: 6,
                borderRadius: "8px",
                cursor: "pointer",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />
            {/* Label */}
            <Typography
              sx={{
                position: "absolute",
                top: "48vw",
                left: item.textLeft,
                width: i === 1 ? "30.2vw" : "25.6vw",
                color: "#FFF",
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
                fontSize: "clamp(12px, 1.7vw, 24px)",
                textAlign: "center",
              }}
            >
              {item.label}
            </Typography>
          </React.Fragment>
        ))}
      </Box>

      {/* ================= Mobile Layout ================= */}
      <Box
        sx={{
          display: { xs: "flex", sm: "none" },
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "12vw",
          py: "10vw",
          backgroundColor: "#2E3B88",
        }}
      >
        <Typography
          sx={{
            color: "#FFF",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
            fontSize: "6vw",
            mb: "2vw",
            textAlign: "center",
          }}
        >
          Create Your Daily Ritual
        </Typography>
        <Typography
          sx={{
            color: "#FFF",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: "4vw",
            textAlign: "center",
            mb: "6vw",
          }}
        >
          Choose what you want from us
        </Typography>

        {[
          { img: OfferingOne, label: "WORKSHOPS" },
          { img: OfferingTwo, label: "YOGA" },
          { img: OfferingThree, label: "HEALTH COACHING" },
        ].map((item, i) => (
          <Box
            key={i}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "3vw",
            }}
          >
            {/* Dome */}
            <Box
              sx={{
                width: "65vw",
                height: "50vw",
                backgroundColor: "#FFF",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                component="img"
                src={item.img}
                alt={item.label}
                onClick={() => handleClick(item.label)}
                sx={{
                  width: "50vw",
                  height: "38vw",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "transform 0.3s",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              />
            </Box>
            <Typography
              sx={{
                color: "#FFF",
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
                fontSize: "5vw",
                textAlign: "center",
              }}
            >
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CarouselPlaceholder;
