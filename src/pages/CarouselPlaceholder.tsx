import React from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom"; 

// workshop
import OfferingOne from "../assets/offerings_images/Icon-03.gif";
// yoga
import OfferingTwo from "../assets/offerings_images/Icon-01.gif";
// health coaching
import OfferingThree from "../assets/offerings_images/Icon-02.gif";

const CarouselPlaceholder = () => {
  const navigate = useNavigate();

  const handleClick = (label: string) => {
    if (label === "WORKSHOPS") navigate("/workshops");
    else if (label === "YOGA") navigate("/yoga");
    else navigate("/health-coaching");
  };

  return (
    <Box sx={{ width: "100%",
      backgroundColor: "#000",
      marginTop: "-30px"
     }}>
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
            top: "10.5vw",
            left: "22.8vw",
            width: "54.3vw",
            color: "#FFF",
            fontFamily: "'EB Garamond', serif",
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
            top: "17.8vw",
            left: "29.8vw",
            width: "45.1vw",
            color: "#FFF",
            fontFamily: "'General Sans', sans-serif",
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
            domeLeft: "22vw",
          },
          {
            img: OfferingTwo,
            label: "YOGA",
            domeLeft: "49.5vw",
          },
          {
            img: OfferingThree,
            label: "HEALTH COACHING",
            domeLeft: "77vw",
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
                top: "35vw",
                left: item.domeLeft,
                transform: "translate(-50%, -50%)",
                zIndex: 5,
              }}
            />

            {/* Centered Image */}
            <Box
              component="img"
              src={item.img}
              alt={item.label}
              onClick={() => handleClick(item.label)}
              sx={{
                width: i === 1 ? "22vw" : "20vw",
                height: i === 1 ? "20vw" : "18.5vw",
                position: "absolute",
                top: "35vw",
                left: item.domeLeft,
                transform: "translate(-50%, -50%)",
                zIndex: 6,
                borderRadius: "10px",
                objectFit: "contain",
                cursor: "pointer",
                transition: "transform 0.3s ease-in-out",
                "&:hover": { transform: "translate(-50%, -50%) scale(1.07)" },
              }}
            />

            {/* Label */}
            <Typography
              sx={{
                position: "absolute",
                top: "48vw",
                left: item.domeLeft,
                transform: "translateX(-50%)",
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
                  width: "75vw",
                  height: "60vw",
                  borderRadius: "10px",
                  objectFit: "contain",
                  cursor: "pointer",
                  transition: "transform 0.3s",
                  "&:hover": { transform: "scale(1.07)" },
                }}
              />
            </Box>
            <Typography
              sx={{
                color: "#FFF",
                fontFamily: "'EB Garamond', serif",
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
