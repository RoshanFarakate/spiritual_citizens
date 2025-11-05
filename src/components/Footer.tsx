import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SpritualTextLogo from "../assets/contact_us_images/SpritualTextLogo.png";
import SpiritualCitizenLogo from "../assets/contact_us_images/SpritualCitizenLogo.png";
import RightArrow from "../assets/contact_us_images/RightArrow.png";
import SocialLinksArrow from "../assets/contact_us_images/Social_Links_Arrow.png";

const Footer: React.FC = () => {
  const navigate = useNavigate();

  // ✨ Smooth scroll handler
  const handleScrollToSection = (sectionId: string) => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }, 500);
    } else {
      const section = document.getElementById(sectionId);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Box
        sx={{
          position: "relative",
          bgcolor: "black",
          color: "white",
          overflow: "hidden",
          textAlign: "left",
          fontSize: "18px",
          fontFamily: "Outfit",
          py: 6,
          px: { xs: 2, sm: 4, md: 8 },
        }}
      >
        <Box sx={{ maxWidth: "1400px", mx: "auto", width: "100%" }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "center", md: "flex-start" }}
            spacing={{ xs: 6, md: 0 }}
            justifyContent="space-between"
          >
            {/* Left Section */}
            <Box
              sx={{
                flex: { xs: "1 1 100%", md: 2 },
                display: "flex",
                flexDirection: "column",
                gap: 3,
                alignItems: { xs: "center", md: "flex-start" },
                textAlign: { xs: "center", md: "left" },
              }}
            >
              <Box
                component="img"
                src={SpritualTextLogo}
                alt="Logo Text"
                sx={{
                  width: { xs: "220px", sm: "260px", md: "300px" },
                  height: "auto",
                  objectFit: "contain",
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                  flexWrap: { xs: "wrap", md: "nowrap" },
                  justifyContent: { xs: "center", md: "flex-start" },
                }}
              >
                <Box
                  sx={{
                    borderRadius: "0px 13px 15px 0px",
                    bgcolor: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1.5,
                    fontSize: "18px",
                    fontFamily: "Outfit",
                    color: "black",
                    px: { xs: 2, sm: 3 },
                    py: { xs: 1, sm: 1.5 },
                    minWidth: "fit-content",
                  }}
                >
                  <Typography sx={{ fontWeight: "bold" }}>Let’s Talk</Typography>
                  <Box
                    component="img"
                    src={RightArrow}
                    alt="arrow"
                    sx={{ width: "12px", height: "12px", objectFit: "cover" }}
                  />
                </Box>

                <Box
                  component="img"
                  src={SpiritualCitizenLogo}
                  alt="Spiritual Logo"
                  sx={{
                    width: { xs: "80px", sm: "100px", md: "116px" },
                    height: "auto",
                    objectFit: "contain",
                    flexShrink: 0,
                  }}
                />
              </Box>

              {/* 📧 Clickable Email */}
              <Typography
                component="a"
                href="mailto:info@bhupinderkumar.com"
                sx={{
                  fontSize: { xs: "18px", sm: "20px", md: "24px" },
                  fontFamily: "Outfit",
                  color: "#fff",
                  textAlign: { xs: "center", md: "left" },
                  wordBreak: "break-word",
                  maxWidth: "298px",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                info@bhupinderkumar.com
              </Typography>
            </Box>

            {/* Center Links (Smooth Scroll) */}
            <Box
              sx={{
                flex: { xs: "1 1 100%", md: 1 },
                display: "flex",
                flexDirection: "column",
                mt: { xs: 2, md: 0 },
                ml: { md: 10 },
                alignItems: { xs: "center" },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "left",
                  width: "fit-content",
                  gap: 1.5,
                }}
              >
                {[
                  { label: "Home", id: "home" },
                  { label: "About", id: "about" },
                  { label: "Offerings", id: "offerings" },
                  { label: "Testimonials", id: "testimonials" },
                  { label: "Join Now", id: "whychooseus" },
                  { label: "Contact", id: "contact" },
                ].map(({ label, id }) => (
                  <Typography
                    key={label}
                    sx={{
                      cursor: "pointer",
                      "&:hover": { textDecoration: "underline" },
                    }}
                    onClick={() => handleScrollToSection(id)}
                  >
                    {label}
                  </Typography>
                ))}
              </Box>
            </Box>

            {/* Right Social Links */}
            <Box
              sx={{
                flex: { xs: "1 1 100%", md: 1 },
                display: "flex",
                flexDirection: "column",
                mt: { xs: 2, md: 0 },
                ml: { md: 4 },
                alignItems: { xs: "center" },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "left",
                  width: "fit-content",
                  gap: 1.5,
                }}
              >
                {[
                  {
                    label: "YouTube",
                    url: "https://youtube.com/@spiritualcitizens-nj1mu?si=MUwH0ExmupJzOECU",
                  },
                  {
                    label: "LinkedIn",
                    url: "http://linkedin.com/in/bhupinder-kumar-276399169",
                  },
                  {
                    label: "Facebook",
                    url: "https://www.facebook.com/share/17ZFdYJo95/?mibextid=wwXIfr",
                  },
                ].map(({ label, url }) => (
                  <Stack
                    key={label}
                    direction="row"
                    spacing={1}
                    alignItems="center"
                  >
                    <Typography
                      component="a"
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: "white",
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                      }}
                    >
                      {label}
                    </Typography>
                    <Box
                      component="img"
                      src={SocialLinksArrow}
                      alt="arrow"
                      sx={{
                        width: "12px",
                        height: "12px",
                        objectFit: "contain",
                      }}
                    />
                  </Stack>
                ))}
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* ⚡ Copyright Line */}
        <Box
          sx={{
            textAlign: "center",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            mt: 6,
            pt: 3,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontFamily: "Outfit",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            © {new Date().getFullYear()} Spiritual Citizen. All rights reserved.
          </Typography>
        </Box>
      </Box>
    </>
  );
};

export default Footer;
