import React, { useEffect, useState } from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { animate, motion, useMotionValue } from "framer-motion";
import YogaVideo from "./../assets/home_images/3422946-hd_1906_1080_30fps.mp4";
import YogaGif from "./../assets/home_images/01.gif";
import { useNavigate } from "react-router-dom";

type CountUpProps = {
  from: number;
  to: number;
  duration?: number;
};

function CountUp({ from, to, duration = 2 }: CountUpProps) {
  const count = useMotionValue(from);
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    const controls = animate(count, to, {
      duration,
      ease: "easeInOut",
      onUpdate: (latest: number) => setDisplay(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [count, to, duration]);

  return <motion.span>{display}</motion.span>;
}

export default function HeroSection() {
  const navigate = useNavigate();

  const handleKnowMore = () => {
    navigate("/KnowMoreSpiritualCitizens");
  };

  return (
    <Box
      sx={{
        bgcolor: "white",
        py: { xs: 2, md: 4 },
        pt: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ✅ Background Yoga Video */}
      <Box
        component="video"
        src={YogaVideo}
        autoPlay
        loop
        muted
        playsInline
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.18,
          filter: "blur(2px) brightness(1.1)",
          zIndex: 0,
        }}
      />

      {/* ================= HERO SECTION ================= */}
      <Container
        maxWidth={false}
        disableGutters
        sx={{ position: "relative", zIndex: 1 }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems="center"
          justifyContent="space-between"
          spacing={6}
          sx={{
            px: { xs: 1, md: 4 },
            mt: -3,
            pt: 0,
          }}
        >
          {/* ---------- LEFT CONTENT ---------- */}
          <Box flex={1}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <Typography
                variant="h3"
                component="h1"
                fontWeight="bold"
                gutterBottom
                sx={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: { xs: "2rem", md: "3rem", lg: "3.5rem" },
                  lineHeight: 1.2,
                }}
              >
                Where Movement <br /> Meets Mindfulness
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                gutterBottom
                sx={{
                  fontFamily: "'General Sans', sans-serif",
                  fontSize: { xs: "1rem", md: "1.25rem" },
                  mt: 1,
                }}
              >
                Begin the journey Inward, With every Breath.
              </Typography>
            </motion.div>

            <Stack
              direction="row"
              spacing={2}
              sx={{
                mt: 3,
                mb: { xs: 10, md: 14 },
              }}
            >
              <Button
                variant="contained"
                onClick={handleKnowMore}
                sx={{
                  backgroundColor: "white",
                  color: "black",
                  border: "1px solid black",
                  "&:hover": { backgroundColor: "#f5f5f5" },
                }}
              >
                Know More
              </Button>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "orange",
                  "&:hover": { backgroundColor: "darkorange" },
                }}
                onClick={() =>
                  window.open("https://tidycal.com/bhupinderkumar", "_blank")
                }
              >
                Book a Session
              </Button>
            </Stack>
          </Box>

          {/* ---------- RIGHT CONTENT (YOGA LOGO) ---------- */}
          <Box
            flex={1}
            sx={{
              textAlign: "center",
              position: "relative",
              zIndex: 1,
              mt: { xs: -2, md: -6 },
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <Box
                component="img"
                src={YogaGif}
                alt="Yoga Meditation"
                sx={{
                  height: { xs: "230px", md: "360px" },
                  width: { xs: "230px", md: "360px" },
                  margin: "0 auto",
                  borderRadius: "50%",
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)",
                }}
              />
            </motion.div>
          </Box>
        </Stack>
      </Container>

      {/* ================= BLUE SECTION WITH STATS ================= */}
      <Box
        sx={{
          mt: -12,
          bgcolor: "#2E3B88",
          color: "white",
          width: "100vw",
          position: "relative",
          left: "50%",
          right: "50%",
          ml: "-50vw",
          zIndex: 0,
          fontFamily: "'EB Garamond', serif",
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
              {/* --- Years of Experience --- */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Typography variant="h3" fontWeight="bold" align="center">
                  <CountUp from={5} to={15} />+
                </Typography>
                <Typography variant="body1" align="center">
                  Years of Experience
                </Typography>
              </motion.div>

              {/* --- Happy Clients --- */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Typography variant="h3" fontWeight="bold" align="center">
                  <CountUp from={100} to={750} />+
                </Typography>
                <Typography variant="body1" align="center">
                  Happy Clients
                </Typography>
              </motion.div>

              {/* --- Programs & Trainings --- */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Typography variant="h3" fontWeight="bold" align="center">
                  <CountUp from={0} to={12} />
                </Typography>
                <Typography variant="body1" align="center">
                  Programs & Trainings
                </Typography>
              </motion.div>
            </Stack>
          </Container>
        </Box>

        {/* ================= WAVE ANIMATION ================= */}
        <Box
          component="svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          sx={{ display: "block" }}
        >
          <motion.path
            fill="black"
            fillOpacity="1"
            d="M0,64L48,80C96,96,192,128,288,133.3C384,139,480,117,576,106.7C672,96,768,96,864,122.7C960,149,1056,203,1152,202.7C1248,203,1344,149,1392,122.7L1440,96L1440,320L0,320Z"
            animate={{
              d: [
                "M0,64L48,80C96,96,192,128,288,133.3C384,139,480,117,576,106.7C672,96,768,96,864,122.7C960,149,1056,203,1152,202.7C1248,203,1344,149,1392,122.7L1440,96L1440,320L0,320Z",
                "M0,80L48,60C96,40,192,80,288,96C384,112,480,140,576,128C672,116,768,100,864,122.7C960,145,1056,180,1152,182.7C1248,185,1344,140,1392,122.7L1440,100L1440,320L0,320Z",
                "M0,60L48,80C96,100,192,120,288,110C384,100,480,90,576,106.7C672,123,768,126,864,122.7C960,120,1056,150,1152,160C1248,170,1344,140,1392,122.7L1440,90L1440,320L0,320Z",
                "M0,64L48,80C96,96,192,128,288,133.3C384,139,480,117,576,106.7C672,96,768,96,864,122.7C960,149,1056,203,1152,202.7C1248,203,1344,149,1392,122.7L1440,96L1440,320L0,320Z",
              ],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </Box>
      </Box>

      {/* ================= FINAL BLUE SECTION ================= */}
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
          marginBottom: 0,
        }}
      >
        <Container
          maxWidth={false}
          disableGutters
          sx={{ position: "relative", px: { xs: 2, md: 6 } }}
        >
          {/* SPIRITUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1 }}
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
                fontFamily: "'EB Garamond', serif",
              }}
            >
              Spiritual
            </Typography>
          </motion.div>

          {/* CITIZENS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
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
                fontFamily: "'EB Garamond', serif",
              }}
            >
              Citizens
            </Typography>
          </motion.div>

          {/* DESCRIPTION */}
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
                fontSize: { xs: "1.05rem", md: "1.3rem" },
                maxWidth: { xs: "90%", md: "1100px" },
                margin: "0 auto",
                lineHeight: 2,
                textAlign: "justify",
                letterSpacing: "0.02em",
                wordSpacing: "0.1em",
                fontFamily: "'General Sans', sans-serif",
              }}
            >
              At <b>Spiritual Citizen</b>, we believe that true transformation begins when
              the body and mind move in harmony. Our vision is rooted in the understanding
              that movement — when guided by awareness — becomes a sacred practice, not
              just of physical strength, but of inner clarity, balance, and purpose.
              <br />
              <br />
              We are more than a yoga space or a coaching platform. We are a community for
              those who seek to live consciously, where breath becomes a guide, and each
              step forward is aligned with deeper intention. Through a blend of yoga,
              holistic health coaching, and immersive workshops, we help individuals
              reconnect with their inner wisdom, awaken their spiritual path, and embody a
              lifestyle of presence and vitality.
              <br />
              <br />
              In a fast-paced world, mindfulness is a revolution and movement is its
              rhythm. Whether you're beginning your journey or deepening your practice,
              <b> Spiritual Citizen </b> invites you to explore the powerful intersection of
              motion and meditation, strength and softness, the self and the spirit.
              <br />
              <br />
              {/* ✅ Updated tagline */}
              <Box
                component="span"
                sx={{
                  display: "block",
                  mt: 4,
                  fontWeight: "700",
                  fontSize: { xs: "2.2rem", sm: "3rem", md: "4rem", lg: "4.8rem" },
                  color: "#000000",
                  textAlign: "center",
                  fontFamily: "'EB Garamond', serif",
                  letterSpacing: "0.05em",
                  lineHeight: 1.3,
                }}
              >
                Come as you are. Leave as who you truly are.
              </Box>
            </Typography>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
}
