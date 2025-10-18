import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CarouselPlaceholder from './pages/CarouselPlaceholder';
import HeroSection from './components/HeroSection';
// import ProfileAndTestimonials from './pages/Testimonails';
import ImageCarousel from './pages/ImageCarousel';
import KnowMore from './pages/KnowMore';
import KnowMoreButton from "./pages/KnowMoreButton";
import Home from "./pages/Home";
import BhupinderProfile from "./pages/BhupinderProfile";
import TestimonialsSection from "./pages/TestimonialsSection";
import WhyChooseUs from "./pages/WhyChooseUs";
import YogaSection from "./pages/YogaSection";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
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
        <Route path="/KnowMoreButton" element={<KnowMoreButton />}/>
          <Route path="/home" element={<Home />} />
        {/* ✅ Know More Page */}
        <Route path="/knowmore" element={<KnowMore />} />
        
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
