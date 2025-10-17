import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import SpritualTextLogo from "../assets/contact_us_images/SpritualTextLogo.png";
import SpiritualCitizenLogo from "../assets/contact_us_images/SpritualCitizenLogo.png";
import RightArrow from "../assets/contact_us_images/RightArrow.png";
import SocialLinksArrow from "../assets/contact_us_images/Social_Links_Arrow.png";

const Footer: React.FC = () => {
  return (
    <>
      {/* 🌍 New York Map Section */}
      <Box
        sx={{
          width: "100%",
          height: { xs: "200px", md: "320px" },
          overflow: "hidden",
          borderTop: "4px solid #fff",
          borderBottom: "4px solid #fff",
        }}
      >
        <iframe
          title="New York City Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193571.43833193356!2d-74.11808690298832!3d40.705825444961664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xdee78c171ac07cf2!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1696854788993!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </Box>

      {/* 🦋 Footer Section */}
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

              <Typography
                sx={{
                  fontSize: { xs: "18px", sm: "20px", md: "24px" },
                  fontFamily: "Outfit",
                  color: "#fff",
                  textAlign: { xs: "center", md: "left" },
                  wordBreak: "break-word",
                  maxWidth: "298px",
                }}
              >
                info@bhupinderkumar.com
              </Typography>
            </Box>

            {/* Center Links */}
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
                  "Home",
                  "About",
                  "Offerings",
                  "Testimonials",
                  "Gallery",
                  "Join Now",
                  "Contact",
                ].map((link) => (
                  <Typography
                    key={link}
                    sx={{
                      cursor: "pointer",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    {link}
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
                {["Instagram", "LinkedIn", "Twitter", "Email"].map((label) => (
                  <Stack
                    key={label}
                    direction="row"
                    spacing={1}
                    alignItems="center"
                  >
                    <Typography variant="body2">{label}</Typography>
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
      </Box>
    </>
  );
};

export default Footer;
