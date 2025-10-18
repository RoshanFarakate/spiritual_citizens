import React from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import LocalDrinkIcon from "@mui/icons-material/LocalDrink";

// ✅ Yoga image placed above heading (update this path)
import YogaPose from "../assets/information_images/Yogapose.png"; // 🧘 replace with your actual yoga image

const WhyChooseUs: React.FC = () => {
  const items = [
    {
      icon: <FitnessCenterIcon sx={{ fontSize: 60, color: "#1976d2" }} />,
      title: "No need for equipment",
    },
    {
      icon: <EmojiEventsIcon sx={{ fontSize: 60, color: "#1976d2" }} />,
      title: "Best Coaches & champions",
    },
    {
      icon: <HomeIcon sx={{ fontSize: 60, color: "#1976d2" }} />,
      title: "Work out in total privacy",
    },
    {
      icon: <PersonIcon sx={{ fontSize: 60, color: "#1976d2" }} />,
      title: "Young certified trainers",
    },
    {
      icon: <LocalDrinkIcon sx={{ fontSize: 60, color: "#1976d2" }} />,
      title: "Sports nutrition & Diet advice",
    },
  ];

  return (
    <Box
      sx={{
        py: 6, // reduced section padding
        backgroundColor: "#f7faff",
        textAlign: "center",
      }}
    >
      {/* 🧘 Yoga Illustration Above Heading */}
      <Box
        component="img"
        src={YogaPose}
        alt="Yoga Pose"
        sx={{
          width: { xs: 150, sm: 200, md: 230 },
          height: "auto",
          mx: "auto",
          mb: 0.5, // ⬅ reduced bottom margin from 1.5 → 0.5
          mt: -1,  // pulls the image slightly closer to heading
        }}
      />

      {/* Section Heading */}
      <Typography
        variant="h4"
        sx={{
          fontFamily: "Playfair Display, serif",
          fontWeight: "bold",
          mb: 0.5, // tightened
          color: "#0d47a1",
        }}
      >
        Why choose
      </Typography>

      <Typography
        variant="h4"
        sx={{
          fontFamily: "Playfair Display, serif",
          mb: 1.5,
          color: "#0d47a1",
        }}
      >
        Trained Yoga Teachers from us
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: "#555",
          maxWidth: 700,
          mx: "auto",
          mb: 5,
          px: 2,
        }}
      >
        If you are serious about improving your fitness, then hiring a personal
        fitness trainer is a great investment.
      </Typography>

      {/* Horizontal Items */}
      <Container>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          justifyContent="center"
          alignItems="center"
          flexWrap="wrap"
        >
          {items.map((item, index) => (
            <Box
              key={index}
              textAlign="center"
              sx={{ width: { xs: "100%", md: "auto" } }}
            >
              <Box>{item.icon}</Box>
              <Typography
                variant="subtitle1"
                sx={{
                  mt: 1,
                  fontWeight: 500,
                  color: "#222",
                  fontFamily: "Georgia, serif",
                }}
              >
                {item.title}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};

export default WhyChooseUs;
