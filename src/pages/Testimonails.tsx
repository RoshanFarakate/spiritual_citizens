// import { Box, Container, Typography, Paper } from "@mui/material";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, Navigation } from "swiper/modules";
// import { motion } from "framer-motion";

// // Import Swiper styles
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// import StarIcon from "@mui/icons-material/Star";
// import StarBorderIcon from "@mui/icons-material/StarBorder";

// import BhupinderImage from "../assets/testimonails_assets/Bhupinder_Kumar.png";
// import PersonAvatar from "../assets/testimonails_assets/Person_avatar.png";
// import Person2 from "../assets/testimonails_assets/Person2.jpeg";
// import Person3 from "../assets/testimonails_assets/Person3.jpg";

// // ✅ Testimonials Data with Profession
// const testimonials = [
//   {
//     name: "Dolly",
//     profession: "Workshop Participant",
//     feedback:
//       "The workshop on Saturday was very engaging, informative, and involving. Everyone participated as they were given the opportunity to express their views. The blindfold walk for trust was an interesting concept. And finally, the clay pot had such high significance to the topic—it was simply amazing.",
//     rating: 5,
//   },
//   {
//     name: "ASHOK HARBHAJANKA",
//     profession: "Wellness Enthusiast",
//     feedback:
//       "Mr. Kumar, you amaze me with all your stories. With all my pains and aches (2 surgeries in 2 months), caregiver to my husband, caretaker for a big dog, and grandma duties… I still find time to read my long stories. Thank you for sharing your wisdom!",
//     rating: 4,
//   },
//   {
//     name: "Renu Mallhi",
//     profession: "Education Professional",
//     feedback:
//       "The 'Who Am I' workshop was truly touching, thought-provoking, and transformative. It offered emotional depth and self-discovery, leaving a lasting impact. We should consider conducting this workshop for children too.",
//     rating: 5,
//   },
//   {
//     name: "Arjun Sharma",
//     profession: "Yoga Practitioner",
//     feedback:
//       "This was one of the best spiritual experiences of my life. It gave me clarity and inner peace.",
//     rating: 4.5,
//   },
//   {
//     name: "Priya K",
//     profession: "Mindfulness Learner",
//     feedback:
//       "I loved the mindful practices shared in the session. They are practical and easy to integrate into daily life.",
//     rating: 5,
//   },
// ];

// const ProfileAndTestimonials = () => {
//   const renderStars = (rating: number) =>
//     Array.from({ length: 5 }, (_, i) =>
//       i < rating ? (
//         <StarIcon key={i} sx={{ color: "#FFD700", fontSize: 22 }} />
//       ) : (
//         <StarBorderIcon key={i} sx={{ color: "#FFD700", fontSize: 22 }} />
//       )
//     );

//   // ✅ Function to get correct photo
//   const getImageForName = (name: string) => {
//     switch (name) {
//       case "Renu Mallhi":
//         return Person2;
//       case "ASHOK HARBHAJANKA":
//         return Person3;
//       default:
//         return PersonAvatar;
//     }
//   };

//   return (
//     <Box sx={{ overflowX: "hidden" }}>
//       {/* ---------- Profile Section ---------- */}
//       <Box sx={{ position: "relative", bgcolor: "#fff" }}>
//         <Box
//           sx={{
//             bgcolor: "#3a4aa5",
//             height: { xs: "80px", md: "120px" },
//             width: "100%",
//             position: "absolute",
//             top: 0,
//             left: 0,
//             zIndex: 0,
//           }}
//         />
//         <Container
//           sx={{
//             position: "relative",
//             zIndex: 1,
//             py: { xs: 4, md: 6 },
//             px: { xs: 3, sm: 6, md: 10, lg: 14 },
//             display: "flex",
//             flexDirection: { xs: "column", md: "row" },
//             alignItems: { xs: "center", md: "flex-start" },
//             gap: 4,
//           }}
//         >
//           <Box sx={{ flex: 2, textAlign: { xs: "center", md: "left" } }}>
//             <motion.div
//               initial={{ opacity: 0, y: -30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//             >
//               <Typography
//                 variant="h2"
//                 sx={{
//                   fontFamily: "'Playfair Display', serif",
//                   fontWeight: 800,
//                   fontSize: { xs: "1.8rem", md: "3rem" },
//                   color: "#fcfcfc",
//                   mb: 2,
//                 }}
//               >
//                 Bhupinder Kumar
//               </Typography>
//             </motion.div>

//             <Typography
//               variant="h5"
//               sx={{
//                 fontFamily: "'Outfit', sans-serif",
//                 fontSize: { xs: "18px", md: "22px" },
//                 color: "#2e3b88",
//                 mb: 3,
//               }}
//             >
//               The Face Behind Spiritual Citizens
//             </Typography>
//             <Typography
//               sx={{
//                 fontFamily: "'Outfit', sans-serif",
//                 fontSize: { xs: "16px", md: "18px" },
//                 lineHeight: 1.6,
//                 color: "#1c0e33",
//                 mb: 2,
//               }}
//             >
//               Live Consciously. Heal Naturally. Evolve Fully.
//             </Typography>
//             <Typography
//               sx={{
//                 fontFamily: "'Outfit', sans-serif",
//                 fontSize: { xs: "16px", md: "18px" },
//                 lineHeight: 1.6,
//                 color: "#1c0e33",
//                 mb: 2,
//               }}
//             >
//               Spiritual Citizens is more than a wellness platform—it’s a conscious
//               living movement led by Bhupinder Kumar, a Harvard-certified Health
//               Coach, mindfulness educator, and yoga practitioner.
//             </Typography>
//             <Typography
//               sx={{
//                 fontFamily: "'Outfit', sans-serif",
//                 fontSize: { xs: "16px", md: "18px" },
//                 lineHeight: 1.6,
//                 color: "#1c0e33",
//                 textAlign: "justify",
//               }}
//             >
//               In a world moving too fast, we guide you back to yourself—through
//               mindful eating, personalized health coaching, yoga & meditation, and
//               lifestyle medicine.
//             </Typography>
//           </Box>

//           <Box sx={{ flex: 1, textAlign: "center" }}>
//             <Box
//               sx={{
//                 display: "inline-block",
//                 bgcolor: "#FFA500",
//                 borderRadius: "20px",
//                 p: 1,
//                 border: "5px solid #fff",
//                 boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
//               }}
//             >
//               <Box
//                 component="img"
//                 src={BhupinderImage}
//                 alt="Bhupinder Kumar"
//                 sx={{
//                   borderRadius: "16px",
//                   width: { xs: "70%", md: "100%" },
//                   maxWidth: 400,
//                   height: "auto",
//                   display: "block",
//                 }}
//               />
//             </Box>
//           </Box>
//         </Container>
//       </Box>

//       {/* ---------- Testimonials Section ---------- */}
//       <Box
//         sx={{
//           position: "relative",
//           width: "100%",
//           py: { xs: 8, md: 12 },
//           bgcolor: "#2E3B88",
//         }}
//       >
//         <Container maxWidth="lg">
//           <Typography
//             variant="h3"
//             sx={{
//               textAlign: "center",
//               fontWeight: 700,
//               color: "#fff",
//               mb: { xs: 4, md: 6 },
//               fontSize: { xs: "1.8rem", md: "2.5rem" },
//               textTransform: "uppercase",
//               letterSpacing: 1.2,
//             }}
//           >
//             Testimonials
//             <br />
//             <Typography
//               component="span"
//               sx={{
//                 display: "block",
//                 fontWeight: 400,
//                 fontSize: { xs: "1rem", md: "1.2rem" },
//                 mt: 1,
//                 color: "#FFD700",
//               }}
//             >
//               Our User Stories
//             </Typography>
//           </Typography>

//           <Swiper
//             modules={[Autoplay, Pagination, Navigation]}
//             spaceBetween={30}
//             slidesPerView={1}
//             autoplay={{ delay: 4000, disableOnInteraction: false }}
//             pagination={{ clickable: true }}
//             navigation
//             loop
//             breakpoints={{
//               768: { slidesPerView: 2 },
//               1200: { slidesPerView: 3 },
//             }}
//           >
//             {testimonials.map((t, i) => (
//               <SwiperSlide key={i}>
//                 <Paper
//                   elevation={6}
//                   sx={{
//                     padding: 4,
//                     borderRadius: 3,
//                     textAlign: "center",
//                     boxShadow: "0px 12px 32px rgba(0,0,0,0.3)",
//                     minHeight: 350,
//                     display: "flex",
//                     flexDirection: "column",
//                     justifyContent: "space-between",
//                     background: "linear-gradient(135deg, #ffffff, #f0f0f0)",
//                     transition: "transform 0.3s ease, box-shadow 0.3s ease",
//                     "&:hover": {
//                       transform: "translateY(-10px)",
//                       boxShadow: "0px 18px 42px rgba(0,0,0,0.4)",
//                     },
//                   }}
//                 >
//                   <Box
//                     sx={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 2,
//                       mb: 2,
//                     }}
//                   >
//                     <Box
//                       component="img"
//                       src={getImageForName(t.name)}
//                       alt={t.name}
//                       sx={{
//                         width: 50,
//                         height: 50,
//                         borderRadius: "50%",
//                         objectFit: "cover",
//                         border: "2px solid #FFD700",
//                       }}
//                     />
//                     <Box sx={{ textAlign: "left" }}>
//                       <Typography
//                         variant="h6"
//                         sx={{ fontWeight: 600, color: "#000" }}
//                       >
//                         {t.name}
//                       </Typography>
//                       <Typography
//                         variant="body2"
//                         sx={{
//                           fontStyle: "italic",
//                           color: "gray",
//                           fontSize: "0.9rem",
//                           lineHeight: 1.3,
//                         }}
//                       >
//                         {t.profession}
//                       </Typography>
//                     </Box>
//                   </Box>

//                   <Typography
//                     variant="body1"
//                     sx={{
//                       flexGrow: 1,
//                       color: "#000",
//                       wordBreak: "break-word",
//                       fontStyle: "italic",
//                       mb: 2,
//                     }}
//                   >
//                     "{t.feedback}"
//                   </Typography>

//                   <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
//                     {renderStars(t.rating)}
//                   </Box>
//                 </Paper>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </Container>
//       </Box>
//     </Box>
//   );
// };

// export default ProfileAndTestimonials;
