import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CarouselPlaceholder from './pages/CarouselPlaceholder';
import AboutSection from './components/AboutSection';
import HeroSection from './components/HeroSection';
// import ProfileAndTestimonials from './pages/Testimonails';
import ImageCarousel from './pages/ImageCarousel';
import KnowMore from './pages/KnowMore';
import BhupinderProfile from "./pages/BhupinderProfile";
import TestimonialsSection from "./pages/TestimonialsSection";
import WhyChooseUs from "./pages/WhyChooseUs";
import YogaSection from "./pages/YogaSection";

function App() {
  return (
    <Router>
      <Navbar />

      {/* ✅ Define Routes here */}
      <Routes>
        {/* Main Home Page Route */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <CarouselPlaceholder />
              <ImageCarousel />
              {/* <ProfileAndTestimonials /> */}
              <BhupinderProfile/>
              <TestimonialsSection/>
              {/* <AboutSection /> */}
              <YogaSection/>
              <WhyChooseUs/>
            </>
          }
        />

        {/* ✅ Know More Page */}
        <Route path="/knowmore" element={<KnowMore />} />
        
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
