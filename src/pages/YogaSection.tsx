import React from "react";
import { Box, Container, Typography } from "@mui/material";
import EmojiPeopleIcon from "@mui/icons-material/EmojiPeople";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";
import SpaIcon from "@mui/icons-material/Spa";

const YogaSection: React.FC = () => {
  const darkBlue = "#0d47a1"; // 🌊 Dark blue color

  const firstRow = [
    {
      icon: <EmojiPeopleIcon sx={{ fontSize: 60, color: darkBlue }} />,
      title: "Hatha Yoga",
      description:
        "Hatha Yoga is a traditional style of yoga that emphasizes physical postures (asanas) and breath control (pranayama) to promote balance, strength, and flexibility in the body and mind.",
    },
    {
      icon: <SelfImprovementIcon sx={{ fontSize: 60, color: darkBlue }} />,
      title: "Meditation & Mental Health Courses",
      description:
        "Meditation & Mental Health Courses are designed to teach individuals practical techniques and strategies for managing stress, anxiety, and other mental health challenges through mindfulness practices.",
    },
    {
      icon: <SpaIcon sx={{ fontSize: 60, color: darkBlue }} />,
      title: "Corporate Workshops",
      description:
        "Corporate Workshops are training programs designed to improve the skills and knowledge of employees in leadership, communication, teamwork, and wellness, with the goal of enhancing overall job performance.",
    },
  ];

  const secondRow = [
    {
      icon: <SelfImprovementIcon sx={{ fontSize: 60, color: darkBlue }} />,
      title: "Students Mental Health Workshops",
      description:
        "Student Mental Health Workshops are educational programs that aim to raise awareness about mental health issues among students and equip them with practical tools and strategies for coping with stress, anxiety, and other mental health challenges.",
    },
    {
      icon: <SpaIcon sx={{ fontSize: 60, color: darkBlue }} />,
      title: "Therapeutic Yoga",
      description:
        "Therapeutic Yoga is a gentle and individualized style of yoga that is tailored to the specific needs and abilities of the practitioner, with the goal of improving physical, emotional, and mental well-being.",
    },
    {
      icon: <EmojiPeopleIcon sx={{ fontSize: 60, color: darkBlue }} />,
      title: "Yoga For Women",
      description:
        "Yoga for Women is a practice that is designed specifically to address the unique physical, emotional, and hormonal needs of women, with a focus on promoting balance, strength, and flexibility throughout all stages of life.",
    },
  ];

  return (
    <Box sx={{ py: 10, textAlign: "center", backgroundColor: "#fff" }}>
      <Container maxWidth="lg">
        {/* 🌸 Section Heading */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 3,
            border: `2px solid ${darkBlue}`,
            display: "inline-block",
            px: 3,
            py: 1,
            borderRadius: 1,
            color: darkBlue,
            fontFamily: "'EB Garamond', serif",
          }}
        >
          Dive in the World Of Mental Health & Physical Fitness
        </Typography>

        {/* 💬 Description */}
        <Typography
          sx={{
            color: "text.secondary",
            maxWidth: 850,
            mx: "auto",
            mb: 8,
            lineHeight: 1.7,
            fontSize: "1rem",
            fontFamily: "'General Sans', sans-serif",
          }}
        >
          There are many different styles of yoga, each with their own unique
          focus and approach. Some of the most popular styles include Hatha,
          Vinyasa, Bikram, Ashtanga, and Kundalini. Regardless of the style,
          the ultimate goal of yoga is to help practitioners achieve a state of
          inner peace, clarity, and harmony between mind, body, and spirit.
        </Typography>

        {/* 🧘‍♀️ First Row */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 6,
            mb: 8,
          }}
        >
          {firstRow.map((item, index) => (
            <Box key={index} sx={{ width: 320 }}>
              {item.icon}
              <Typography
                variant="h6"
                sx={{ mt: 2, mb: 1, fontWeight: 600, color: "#000" }}
              >
                {item.title}
              </Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                {item.description}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* 🌼 Second Row */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 6,
          }}
        >
          {secondRow.map((item, index) => (
            <Box key={index} sx={{ width: 320 }}>
              {item.icon}
              <Typography
                variant="h6"
                sx={{ mt: 2, mb: 1, fontWeight: 600, color: "#000" }}
              >
                {item.title}
              </Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                {item.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default YogaSection;
