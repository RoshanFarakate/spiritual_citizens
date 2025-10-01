import { Box, Container, Typography, Paper } from "@mui/material";
import BhupinderImage from "../assets/testimonails_assets/Bhupinder_Kumar.png";
import PersonAvatar from "../assets/testimonails_assets/Person_avatar.png"; // avatar
// import "../styles/Testimonials.css";

const testimonials = [
  {
    name: "Dolly",
    feedback:
      "The workshop on Saturday was v engaging informative involving and everyone participated as they were given the opportunity to express their views. I liked that each table collaborated with their teams throughout the workshop to be the best. The blindfold walk for trust was an interesting concept. And finally the clay pot had such high significance to the topic was simply amazing. It totally put everything in perspective that there is a higher energy in the universe creating and sustaining us. Did I get this right?",
  },
  {
    name: "Jane Asuncion · Chestnut Ave",
    feedback:
      "Mr. kumar, You amaze me with all your story about anything. Just for a curious 79 years old lady, My question? Are you a Writer, Lector, Facilitator, Moderator, or none of the above? Just to let you know, with all my pains and aches in my body,  (2 surgeries in 2 mos), care giver to my husband, care taker for 138 lbs dog, on call grandma to my 2 years old sweet baby girl….. I find time to read your long stories. Thank you for sharing your wisdom?",
  },
  {
    name: "Venus Bhasin",
    feedback:
      "“ Who Am I ” workshop was truly touching, thought-provoking, and transformative. It offered a unique blend of emotional depth and self-discovery, leaving a lasting impact on all who attended. Heartfelt thanks to all the dedicated volunteers for their seamless support and a special note of gratitude to Bhupinder Kumar ji for his wise and compassionate guidance. We should definitely consider conducting this workshop for children as well, to help them understand their roots and value their families from an early age. A truly memorable and meaningful experience.",
  },
];

const ProfileAndTestimonials = () => {
  return (
    <Box sx={{ overflowX: "hidden" }}>
      <Box sx={{ position: "relative", bgcolor: "#fff" }}>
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
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "center", md: "flex-start" },
            gap: 4,
          }}
        >
          <Box sx={{ flex: 2, textAlign: { xs: "center", md: "left" } }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                fontSize: { xs: "1.8rem", md: "3rem" },
                color: "#fcfcfc",
                mb: 2,
              }}
            >
              Bhupinder Kumar
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontFamily: "'Outfit', sans-serif",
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
                fontFamily: "'Outfit', sans-serif",
                fontSize: { xs: "16px", md: "18px" },
                lineHeight: 1.6,
                color: "#1c0e33",
                mb: 2,
              }}
            >
              Spiritual Citizens is more than a wellness platform—it’s a
              conscious living movement led by Bhupinder Kumar, a
              Harvard-certified Health Coach, mindfulness educator, and yoga
              practitioner.
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: { xs: "16px", md: "18px" },
                lineHeight: 1.6,
                color: "#1c0e33",
              }}
            >
              In a world moving too fast, we guide you back to yourself—through
              mindful eating, personalized health coaching, yoga & meditation,
              and lifestyle medicine. Our approach blends modern science with
              timeless spiritual practices to help you find balance in body,
              mind, and soul.
            </Typography>
          </Box>

          <Box sx={{ flex: 1, textAlign: "center" }}>
            <Box
              component="img"
              src={BhupinderImage}
              alt="Bhupinder Kumar"
              sx={{
                borderRadius: "16px",
                width: { xs: "70%", md: "100%" },
                maxWidth: 400,
                height: "auto",
                boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
              }}
            />
          </Box>
        </Container>
      </Box>

      <Box
        sx={{
          position: "relative",
          width: "100%",
          py: { xs: 8, md: 12 },
          bgcolor: "#2E3B88",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: 4,
            justifyContent: "space-between",
            px: 2,
            flexWrap: "wrap",
          }}
        >
          {testimonials.map((t, i) => (
            <Paper
              key={i}
              elevation={6}
              sx={{
                flex: 1,
                minWidth: 300,
                padding: 3,
                borderRadius: 2,
                textAlign: "justify",
                boxShadow: "13px 25px 37px rgba(0,0,0,0.25)",
                mt: i === 0 || i === 2 ? { xs: 2, md: '50px' } : 0, // stagger effect
                transition: "all 0.3s ease",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  marginBottom: 1,
                }}
              >
                <Box
                  component="img"
                  src={PersonAvatar}
                  alt="avatar"
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#000" }}>
                  {t.name}
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "normal",
                  wordBreak: "break-word",
                  color: "#000",
                }}
              >
                {t.feedback}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default ProfileAndTestimonials;
