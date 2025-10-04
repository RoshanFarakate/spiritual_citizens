import React from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";

import HeroImage from "./../assets/home_images/home_page_main_image.png";

export default function HeroSection() {
  return (
    <Box
      sx={{
        bgcolor: "white",
        py: { xs: 6, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Main Content */}
      <Container maxWidth={false} disableGutters>
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems="center"
          spacing={6}
          sx={{ px: { xs: 2, md: 6 } }}
        >
          {/* Left Content */}
          <Box flex={1}>
            <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
              Where Movement <br /> Meets Mindfulness
            </Typography>

            <Typography variant="body1" color="text.secondary" gutterBottom>
              Begin the journey inward. Virtue over strength.
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mt: 3, mb: { xs: 10, md: 18 } }}>
              {/* Know More First */}
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "white",
                  color: "black",
                  "&:hover": { backgroundColor: "whitesmoke", color: "white" },
                }}
              >
                Know More
              </Button>

              {/* Book a Session Second */}
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "orange",
                  "&:hover": { backgroundColor: "darkorange" },
                }}
              >
                Book a Session
              </Button>
            </Stack>
          </Box>

          {/* Right Content */}
          <Box
            flex={1}
            sx={{
              textAlign: "center",
              mt: { xs: -10, md: -20 },
              position: "relative",
              zIndex: 2,
            }}
          >
            <motion.img
              src={HeroImage}
              alt="Hero Section"
              style={{
                maxWidth: "100%",
                height: "auto",
                borderRadius: "50%",
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            />
          </Box>
        </Stack>
      </Container>

      {/* Blue Section with Stats & Wave */}
      <Box
        sx={{
          mt: -15,
          bgcolor: "#2E3B88",
          color: "white",
          width: "100vw",
          position: "relative",
          left: "50%",
          right: "50%",
          ml: "-50vw",
          zIndex: 0,
        }}
      >
        <Box sx={{ py: 10 }}>
          <Container maxWidth={false} disableGutters>
            <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent={{ xs: "center", md: "flex-start" }}
              alignItems="center"
              spacing={6}
              sx={{ px: { xs: 2, md: 6 } }}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Typography variant="h3" fontWeight="bold" align="center">
                  10+
                </Typography>
                <Typography variant="body1" align="center">
                  Years of Experience
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Typography variant="h3" fontWeight="bold" align="center">
                  750+
                </Typography>
                <Typography variant="body1" align="center">
                  Happy Clients
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Typography variant="h3" fontWeight="bold" align="center">
                  12
                </Typography>
                <Typography variant="body1" align="center">
                  Programs & Trainings
                </Typography>
              </motion.div>
            </Stack>
          </Container>
        </Box>

        {/* Wave Divider */}
        <Box
          component="svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          sx={{ display: "block" }}
        >
          <path
            fill="black"
            fillOpacity="1"
            d="M0,64L48,80C96,96,192,128,288,133.3C384,139,480,117,576,106.7C672,96,768,96,864,122.7C960,149,1056,203,1152,202.7C1248,203,1344,149,1392,122.7L1440,96L1440,320L0,320Z"
          ></path>
        </Box>
      </Box>

      {/* Extra Blue Section */}
      <Box
        sx={{
          bgcolor: "#2E3B88",
          color: "white",
          py: 30,
          textAlign: "center",
          width: "100vw",
          position: "relative",
          left: "50%",
          right: "50%",
          ml: "-50vw",
        }}
      >
        <Container
          maxWidth={false}
          disableGutters
          sx={{ position: "relative", px: { xs: 2, md: 6 } }}
        >
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Typography
              fontWeight="bold"
              sx={{
                position: "absolute",
                top: -100,
                left: "50%",
                transform: "translate(-50%, -50%)",
                fontSize: { xs: "4rem", md: "6rem", lg: "8rem" },
                letterSpacing: "0.1em",
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              Spiritual
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h1"
              fontWeight="bold"
              sx={{
                mt: -15,
                position: "relative",
                top: -40,
                textAlign: "center",
                fontSize: { xs: "3.5rem", md: "6rem", lg: "8rem" },
                letterSpacing: "0.1em",
              }}
            >
              Citizens
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="body1"
              sx={{
                mt: 6,
                fontSize: { xs: "1rem", md: "1.25rem" },
                maxWidth: "800px",
                margin: "0 auto",
                lineHeight: 1.8,
                textAlign: "justify",
              }}
            >
              At Spiritual Citizen, we believe that true transformation begins when
              the body and mind move in harmony. Our vision is rooted in the
              understanding that movement — when guided by awareness — becomes a
              sacred practice, not just of physical strength, but of inner clarity,
              balance, and purpose. We are more than a yoga space or a coaching
              platform. We are a community for those who seek to live consciously,
              where breath becomes a guide, and each step forward is aligned with
              deeper intention. Through a blend of yoga, holistic health coaching, and
              immersive workshops, we help individuals reconnect with their inner
              wisdom, awaken their spiritual path, and embody a lifestyle of presence
              and vitality. In a fast-paced world, mindfulness is a revolution and
              movement is its rhythm. Whether you're beginning your journey or
              deepening your practice, Spiritual Citizen invites you to explore the
              powerful intersection of motion and meditation, strength and softness,
              the self and the spirit. <b>Come as you are. Leave as who you truly are.</b>
            </Typography>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
}
