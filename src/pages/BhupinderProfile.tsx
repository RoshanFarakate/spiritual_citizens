import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import BhupinderImage from "../assets/testimonails_assets/Bhupinder_Kumar.png";

const BhupinderProfile = () => {
  return (
    <Box sx={{ position: "relative", bgcolor: "#fff" }}>
      {/* Blue background bar */}
      <Box
        sx={{
          bgcolor: "#3a4aa5",
          height: { xs: "80px", md: "120px" },
          width: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 0,
        }}
      />

      <Container
        sx={{
          position: "relative",
          zIndex: 1,
          py: { xs: 4, md: 6 },
          px: { xs: 3, sm: 6, md: 10, lg: 14 },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "center", md: "flex-start" },
          gap: 4,
        }}
      >
        {/* LEFT TEXT CONTENT */}
        <Box sx={{ flex: 2, textAlign: { xs: "center", md: "left" } }}>
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.8rem", md: "3rem" },
                color: "#fcfcfc",
                mb: 2,
                fontFamily: "'EB Garamond', serif",
              }}
            >
              Bhupinder Kumar
            </Typography>
          </motion.div>

          <Typography
            variant="h5"
            sx={{
              fontFamily: "'EB Garamond', serif",
              fontSize: { xs: "18px", md: "22px" },
              color: "#2e3b88",
              mb: 3,
            }}
          >
            The Face Behind Spiritual Citizens
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: { xs: "16px", md: "18px" },
              lineHeight: 1.6,
              color: "#1c0e33",
              mb: 2,
            }}
          >
            Live Consciously. Heal Naturally. Evolve Fully.
          </Typography>

          <Typography
            sx={{
              fontFamily: "'General Sans', sans-serif",
              fontSize: { xs: "16px", md: "18px" },
              lineHeight: 1.6,
              color: "#1c0e33",
              mb: 2,
            }}
          >
            Spiritual Citizens is more than a wellness platform—it’s a conscious living
            movement led by Bhupinder Kumar, a Harvard-certified Health Coach,
            mindfulness educator, and yoga practitioner.
          </Typography>

          <Typography
            sx={{
              fontFamily: "'General Sans', sans-serif",
              fontSize: { xs: "16px", md: "18px" },
              lineHeight: 1.6,
              color: "#1c0e33",
              textAlign: "justify",
            }}
          >
            In a world moving too fast, we guide you back to yourself—through mindful
            eating, personalized health coaching, yoga & meditation, and lifestyle
            medicine.
          </Typography>
        </Box>

        {/* RIGHT IMAGE */}
        <Box sx={{ flex: 1, textAlign: "center" }}>
          <Box
            sx={{
              display: "inline-block",
              bgcolor: "#FFA500",
              borderRadius: "20px",
              p: 1,
              border: "5px solid #fff",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
            }}
          >
            <Box
              component="img"
              src={BhupinderImage}
              alt="Bhupinder Kumar"
              sx={{
                borderRadius: "16px",
                width: { xs: "70%", md: "100%" },
                maxWidth: 400,
                height: "auto",
                display: "block",
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default BhupinderProfile;
