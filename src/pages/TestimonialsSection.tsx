import { Box, Container, Typography, Paper } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
// import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import PersonAvatar from "../assets/testimonails_assets/Person_avatar.png";
import Person2 from "../assets/testimonails_assets/Person2.jpeg";
import Person3 from "../assets/testimonails_assets/Person3.jpg";

const testimonials = [
  {
    name: "Dolly",
    profession: "Workshop Participant",
    feedback:
      "The workshop was engaging and deeply insightful. The clay pot activity was truly symbolic and beautiful.",
    rating: 5,
  },
  {
    name: "ASHOK HARBHAJANKA",
    profession: "Wellness Enthusiast",
    feedback:
      "Bhupinder’s stories and teachings inspire me daily. His perspective brings calm and clarity.",
    rating: 4,
  },
  {
    name: "Renu Mallhi",
    profession: "Education Professional",
    feedback:
      "The 'Who Am I' workshop was touching and transformative — truly a path of self-discovery.",
    rating: 5,
  },
  {
    name: "Arjun Sharma",
    profession: "Yoga Practitioner",
    feedback:
      "This was one of the best spiritual experiences of my life. It gave me clarity and inner peace.",
    rating: 4.5,
  },
  {
    name: "Priya K",
    profession: "Mindfulness Learner",
    feedback:
      "I loved the mindful practices shared in the session. They are practical and easy to integrate into daily life.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, i) =>
      i < rating ? (
        <StarIcon key={i} sx={{ color: "#FFD700", fontSize: 22 }} />
      ) : (
        <StarBorderIcon key={i} sx={{ color: "#FFD700", fontSize: 22 }} />
      )
    );

  const getImageForName = (name: string) => {
    switch (name) {
      case "Renu Mallhi":
        return Person2;
      case "ASHOK HARBHAJANKA":
        return Person3;
      default:
        return PersonAvatar;
    }
  };

  return (
    <Box sx={{ position: "relative", py: { xs: 8, md: 12 }, bgcolor: "#2E3B88" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontWeight: 700,
            color: "#fff",
            mb: { xs: 4, md: 6 },
            fontSize: { xs: "1.8rem", md: "2.5rem" },
            textTransform: "uppercase",
            letterSpacing: 1.2,
          }}
        >
          Testimonials
          <br />
          <Typography
            component="span"
            sx={{
              display: "block",
              fontWeight: 400,
              fontSize: { xs: "1rem", md: "1.2rem" },
              mt: 1,
              color: "#FFD700",
            }}
          >
            Our User Stories
          </Typography>
        </Typography>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop
          breakpoints={{
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <Paper
                elevation={6}
                sx={{
                  padding: 4,
                  borderRadius: 3,
                  textAlign: "center",
                  boxShadow: "0px 12px 32px rgba(0,0,0,0.3)",
                  minHeight: 350,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  background: "linear-gradient(135deg, #ffffff, #f0f0f0)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0px 18px 42px rgba(0,0,0,0.4)",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                    mb: 2,
                  }}
                >
                  <Box
                    component="img"
                    src={getImageForName(t.name)}
                    alt={t.name}
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid #FFD700",
                    }}
                  />
                  <Box sx={{ textAlign: "left" }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "#000" }}>
                      {t.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontStyle: "italic",
                        color: "gray",
                        fontSize: "0.9rem",
                        lineHeight: 1.3,
                      }}
                    >
                      {t.profession}
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  variant="body1"
                  sx={{
                    flexGrow: 1,
                    color: "#000",
                    wordBreak: "break-word",
                    fontStyle: "italic",
                    mb: 2,
                  }}
                >
                  "{t.feedback}"
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
                  {renderStars(t.rating)}
                </Box>
              </Paper>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
};

export default TestimonialsSection;
