import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// import Hero from './Hero'
import TestimonialsSection from "./TestimonialsSection";
import ImageCarousel from "./ImageCarousel";
import Offerings from "./CarouselPlaceholder";
import HeroSection from "../components/HeroSection";
import { Box } from "@mui/material";

const Home = () => {
  return (
    <>
      <Navbar />
      <HeroSection />

      {/* <Hero /> */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: "auto", sm: "57vw" }, // auto for mobile, fixed for desktop
        }}
      >
        <Offerings />
      </Box>
      <ImageCarousel />

      <TestimonialsSection />
      {/* <AboutSection /> */}
      <Footer />
    </>
  );
};

export default Home;
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'
// // import Hero from './Hero'
// import Testimonials from './Testimonails'
// import ImageCarousel from "./ImageCarousel";
// import Offerings from "./CarouselPlaceholder";
// import HeroSection from '../components/HeroSection';
// import { Box } from "@mui/material";
// import AboutSection from '../components/AboutSection';


// const Home = () => {
//   return (
//     <>
//         <Navbar />
//         <HeroSection/>
        
//         {/* <Hero /> */}
//         <Box
//         sx={{
//           position: "relative",
//           width: "100%",
//           height: { xs: "auto", sm: "57vw" }, // auto for mobile, fixed for desktop
//         }}
//       >
//         <Offerings />
//       </Box>
//       <ImageCarousel />
      
//         <Testimonials />
//         <AboutSection/>
//         <Footer/>
//     </>
//   )
// }

// export default Home
