import React from "react";
import { Box, Container, Typography, Stack, Divider } from "@mui/material";
import { motion } from "framer-motion";

const KnowMore: React.FC = () => {
  return (
    <Box
      sx={{
        py: 8,
        backgroundColor: "#f8f9f6",
        minHeight: "100vh",
      }}
    >
      <Container maxWidth="md">
        <Stack spacing={4} textAlign="center">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                letterSpacing: 1,
                mb: 1,
                color: "#3e4c3a",
              }}
            >
              🌿 Philosophy & Values
            </Typography>
            <Divider
              sx={{
                width: "80px",
                mx: "auto",
                borderColor: "#a4b49c",
                borderWidth: 2,
                borderRadius: 1,
              }}
            />
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Typography variant="h5" sx={{ color: "#4b6043", mb: 1 }}>
              🌸 Mission
            </Typography>
            <Typography sx={{ color: "#555", fontSize: "1.05rem" }}>
              Our mission is to guide individuals toward harmony of body, mind,
              and spirit through the timeless practice of yoga. We believe in
              creating a space that nurtures self-awareness, healing, and
              mindfulness for all.
            </Typography>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Typography variant="h5" sx={{ color: "#4b6043", mb: 1 }}>
              🌞 Vision
            </Typography>
            <Typography sx={{ color: "#555", fontSize: "1.05rem" }}>
              To build a mindful community where wellness and inner peace become
              a way of life — connecting modern living with ancient yogic
              wisdom.
            </Typography>
          </motion.div>

          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Typography variant="h5" sx={{ color: "#4b6043", mb: 1 }}>
              🕉️ Core Values
            </Typography>
            <Stack spacing={1} sx={{ color: "#555", fontSize: "1.05rem" }}>
              <Typography>🌼 Balance – Aligning mind, body, and soul.</Typography>
              <Typography>
                💖 Compassion – Practicing kindness toward self and others.
              </Typography>
              <Typography>
                🌱 Sustainability – Embracing harmony with nature.
              </Typography>
              <Typography>
                🕊️ Mindfulness – Living each moment with awareness and peace.
              </Typography>
            </Stack>
          </motion.div>

          {/* Connection to Nature / Spirituality */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Typography variant="h5" sx={{ color: "#4b6043", mb: 1 }}>
              🌺 Connection to Nature & Spirituality
            </Typography>
            <Typography sx={{ color: "#555", fontSize: "1.05rem" }}>
              We honor the deep connection between humans and nature — where
              every breath reminds us of our roots in the earth. Our sessions
              draw inspiration from the rhythms of nature, helping you reconnect
              with your inner stillness and the energy of the universe.
            </Typography>
          </motion.div>
        </Stack>
      </Container>
    </Box>
  );
};

export default KnowMore;
