import React from "react";
import { Box, Container, Typography, List, ListItem } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface SectionProps {
  id?: string;
  logo: string;
  title: string;
  points: string[];
}

const Section: React.FC<SectionProps> = ({ id, logo, title, points }) => {
  const navigate = useNavigate();
  const isRightSide = title === "Workshops" || title === "Health-Coaching";

  const handleLogoClick = () => {
    if (title === "Yoga") navigate("/yoga");
    else if (title === "Workshops") navigate("/workshops");
    else navigate("/health-coaching");
  };

  return (
    <Box
      id={id}
      sx={{
        position: "relative",
        bgcolor: "#2E3B88",
        color: "white",
        overflow: "hidden",
        pt: { xs: 6, sm: 8, md: 12 },
        pb: { xs: 6, sm: 8, md: 12 },
        mt: "-2px",
      }}
    >
      {/* Top Wave */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: { xs: "50px", sm: "80px", md: "120px" },
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          <path
            d="M0,0 L0,60 C200,120 400,120 720,120 C1040,120 1240,60 1440,60 L1440,0 Z"
            fill="black"
          />
        </svg>
      </Box>

      <Container
        maxWidth={false}
        sx={{
          position: "relative",
          zIndex: 4,
          px: { xs: 3, sm: 6, md: 10, lg: 10 },
        }}
      >
        {/* Title + Logo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: { xs: 1.5, sm: 2, md: 3 },
            mt: { xs: "-18px", sm: "-28px", md: "-48px" },
            mb: { xs: 2, sm: 3, md: 6 },
          }}
        >
          {!isRightSide && (
            <Box
              component="img"
              src={logo}
              alt={`${title} Logo`}
              onClick={handleLogoClick}
              sx={{
                width: { xs: 48, sm: 72, md: 110 },
                height: "auto",
                flexShrink: 0,
                transform: "translateY(-4px)",
                cursor: "pointer",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.1)" },
              }}
            />
          )}

          <Typography
            variant="h3"
            fontWeight="700"
            sx={{
              textTransform: "uppercase",
              fontSize: { xs: "1.5rem", sm: "2.2rem", md: "3.2rem" },
              transform: "scaleX(1.15)",
              transformOrigin: "left center",
              lineHeight: 1.1,
              whiteSpace: "nowrap",
            }}
          >
            {title}
          </Typography>

          {isRightSide && (
            <Box
              component="img"
              src={logo}
              alt={`${title} Logo`}
              onClick={handleLogoClick}
              sx={{
                width: { xs: 48, sm: 72, md: 110 },
                height: "auto",
                flexShrink: 0,
                transform: "translateY(-4px)",
                ml: { xs: 3, sm: 5, md: 8 },
                cursor: "pointer",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.1)" },
              }}
            />
          )}
        </Box>

        {/* Bullet List */}
        <List sx={{ p: 0 }}>
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
            >
              <ListItem
                sx={{
                  display: "list-item",
                  listStyleType: "disc",
                  ml: { xs: 2, sm: 3, md: 4 },
                  mb: { xs: 0.6, sm: 0.8, md: 1.2 },
                  py: 0,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: {
                      xs: "0.88rem",
                      sm: "0.95rem",
                      md: "1.08rem",
                      lg: "1.15rem",
                    },
                    lineHeight: { xs: 1.35, sm: 1.45, md: 1.6 },
                  }}
                >
                  {point}
                </Typography>
              </ListItem>
            </motion.div>
          ))}
        </List>
      </Container>
    </Box>
  );
};

export default Section;
