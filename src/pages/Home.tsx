import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
// import Hero from './Hero'
import Testimonials from './Testimonails'
import ImageCarousel from "./ImageCarousel";
import Offerings from "./CarouselPlaceholder";
import { Box } from "@mui/material";


const Home = () => {
  return (
    <>
        <Navbar />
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
        <Testimonials />
        <Footer/>
    </>
  )
}

export default Home