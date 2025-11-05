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
import Person1 from "../assets/testimonails_assets/dolly.jpeg"
import Person2 from "../assets/testimonails_assets/Person2.jpeg";
import Person3 from "../assets/testimonails_assets/Person3.jpg";
import Person4 from "../assets/testimonails_assets/testimonial_four.png"

const testimonials = [
  {
    name: "Dolly",
    profession: "Workshop Participant",
    feedback:"The workshop on Saturday was v engaging informative involving and everyone participated as they were given the opportunity to express their views. I liked that each table collaborated with their teams throughout the workshop to be the best. The blindfold walk for trust was an interesting concept. And finally the clay pot had such high significance to the topic was simply amazing. It totally put everything in perspective that there is a higher energy in the universe creating and sustaining us. Did I get this right",
    rating: 5,
  },
  {
    name: "ASHOK HARBHAJANKA",
    profession: "Wellness Enthusiast",
    feedback:"There is no need to tell anyone anything about yoga today. Not only we Indians but now the whole world knows about its benefits. What is said about yoga that it keeps both body and mind healthy is 100 percent true. I am saying this because Bhupendra Guru ji has been teaching us yoga for the last three years. In his presence, we got a lot of help in understanding the depths of Yoga and it. Pranayama increases the dimension of our prana while asanas make our body easier for everyday life. Dhyana mudra helps us to contact God. Everyone should do yoga because yoga is a mirror to see oneself from within..",
    rating: 4,
  },
   {
  name: "Renu Mallhi",
  profession: "Education Professional",
  feedback:
    "The 'Who Am I' workshop was truly touching, thought-provoking, and transformative. It offered a beautiful blend of emotional depth and self-discovery, leaving a lasting impact on everyone who attended. Heartfelt thanks to all the dedicated volunteers for their seamless support, and special gratitude to Bhupinder Kumar ji for his wise and compassionate guidance. We should definitely consider organizing this workshop for children as well, to help them understand their roots and value their families from an early age. A truly memorable and meaningful experience.",
  rating: 5,
},

  {
    name: "Dr Sapna",
    profession: "Ophthalmologist (Shillong Medical College India)",
    feedback:
      "Miraculously I recovered from my ailments and I developed a strong faith in Yogasanas. 20 years later, I had become stiff and had developed different ailments. Fate led me to this yoga asanas teacher who taught with infinite patience and perseverance each day as I slowly regained my flexibility, strength and mental peace. I became in sync with the universe and as its energies flow through me, I live every moment of my life joyously. Doing yoga asanas is the only proven way of healing the mind. I am an ophthalmologist and a creative writer with a love for fitness. I am blessed to be under the guidance of Sir Bhupinder Singh",
    rating: 4.5,
  },
  {
    name: "Sanjana Desai",
    profession: "Business Women (Ahemdabad, India)",
    feedback:"I had the opportunity to attend 3 day workshop on Self Discovery which was designed and anchored by Mr Bhupinder Kumar. It was truly a wonderful experience to know “who am I “ and impacted my life towards my spiritual elevation. Even after the workshop he is kind enough to be accessible to me and he keeps guiding me …whenever I am in duality or doubts . Strongly Recommend his workshop for improving one”s interpersonal relationships and consciousness elevation. He is great Yoga mentor",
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
      case "Sanjana Desai"  :
        return Person4;
       case "Dolly":
        return Person1 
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
            fontFamily: "'EB Garamond', serif",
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
              fontFamily: "'General Sans', sans-serif",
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
