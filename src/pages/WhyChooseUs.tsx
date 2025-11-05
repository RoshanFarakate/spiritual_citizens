import React from "react";
import { Box, Typography } from "@mui/material";
// import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
// import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
// import HomeIcon from "@mui/icons-material/Home";
// import PersonIcon from "@mui/icons-material/Person";
// import LocalDrinkIcon from "@mui/icons-material/LocalDrink";
import YogaPose from "../assets/information_images/Yogapose.png"; // 🧘 replace with your actual yoga image

const WhyChooseUs: React.FC = () => {
  const darkBlue = "#0d47a1"; // 🌊 Consistent dark blue color

  // const items = [
  //   {
  //     icon: <FitnessCenterIcon sx={{ fontSize: 60, color: darkBlue }} />,
  //     title: "No need for equipment",
  //   },
  //   {
  //     icon: <EmojiEventsIcon sx={{ fontSize: 60, color: darkBlue }} />,
  //     title: "Best Coaches & Champions",
  //   },
  //   {
  //     icon: <HomeIcon sx={{ fontSize: 60, color: darkBlue }} />,
  //     title: "Work out in total privacy",
  //   },
  //   {
  //     icon: <PersonIcon sx={{ fontSize: 60, color: darkBlue }} />,
  //     title: "Young Certified Trainers",
  //   },
  //   {
  //     icon: <LocalDrinkIcon sx={{ fontSize: 60, color: darkBlue }} />,
  //     title: "Sports Nutrition & Diet Advice",
  //   },
  // ];

  return (
    <Box
      sx={{
        py: 8,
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
          mb: 1,
          mt: -1,
        }}
      />

      {/* Section Headings */}
      <Typography
        variant="h4"
        sx={{
          fontFamily: "'EB Garamond', serif",
          fontWeight: 700,
          color: darkBlue,
          mb: 0.5,
        }}
      >
        Why Choose
      </Typography>

      <Typography
        variant="h4"
        sx={{
          fontFamily: "'EB Garamond', serif",
          fontWeight: 700,
          color: darkBlue,
          mb: 2,
        }}
      >
        Trained Yoga Teachers From Us
      </Typography>

      <Typography
        variant="body1"
        sx={{
          fontFamily: "'General Sans', sans-serif",
          color: "#555",
          maxWidth: 700,
          mx: "auto",
          mb: 6,
          px: 2,
          lineHeight: 1.6,
        }}
      >
        If you are serious about improving your fitness, then hiring a personal
        fitness trainer is a great investment. Our trainers are not only experts
        in yoga but are dedicated to helping you reach your physical and mental
        wellness goals.
      </Typography>

      {/* 🌟 Horizontal Feature Icons */}
      {/* <Container>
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
              sx={{
                width: { xs: "100%", sm: "auto" },
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 6px 15px rgba(13, 71, 161, 0.2)",
                },
              }}
            >
              <Box>{item.icon}</Box>
              <Typography
                variant="subtitle1"
                sx={{
                  mt: 1.5,
                  fontWeight: 600,
                  color: "#222",
                  fontFamily: "Georgia, serif",
                }}
              >
                {item.title}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Container> */}
    </Box>
  );
};

export default WhyChooseUs;
