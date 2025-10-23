import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CarouselPlaceholder from './pages/CarouselPlaceholder';
import HeroSection from './components/HeroSection';
import ImageCarousel from './pages/ImageCarousel';
// import KnowMoreButton from "./pages/KnowMoreButton";
import Home from "./pages/Home";
import BhupinderProfile from "./pages/BhupinderProfile";
import TestimonialsSection from "./pages/TestimonialsSection";
import WhyChooseUs from "./pages/WhyChooseUs";
import YogaSection from "./pages/YogaSection";

import YogaAboutSection from "./pages/about/YogaAboutSection";
import WorkshopsSection from "./pages/about/WorkshopsAboutSection";
import HealthCoachingSection from "./pages/about/HealthCoachingAboutSection";
import KnowMoreButton from "./pages/KnowMoreButton";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* ✅ Main Home Page (single-scroll sections) */}
        <Route
          path="/"
          element={
            <>
              {/* Add IDs to match navbar scroll targets */}
              <section id="home">
                <HeroSection />
              </section>

              <section id="offerings">
                <CarouselPlaceholder />
                <ImageCarousel />
              </section>

              <section id="about">
                <BhupinderProfile />
              </section>

              <section id="testimonials">
                <TestimonialsSection />
              </section>

              <section id= "gallery"
               >
                <ImageCarousel/>
               </section>

              <section id="yoga">
                <YogaSection />
              </section>

              <section id="whychooseus">
                <WhyChooseUs />
              </section>

              <section id="contact">
                {/* Contact section anchor only (no footer here) */}
              </section>
            </>
          }
        />
        <Route path="/KnowMoreSpiritualCitizens" element={<KnowMoreButton />}/>
        <Route path="/home" element={<Home />} />
        {/* <Route path="/knowmore" element={<KnowMore />} /> */}
        <Route path="/yogasection" element={<YogaSection />} />
        <Route path="/whychooseus" element={<WhyChooseUs />} />
        <Route path="/testimonialsection" element={<TestimonialsSection />} />
        

        {/* ✅ Additional separate routes */}
        <Route
          path="/KnowMoreSpiritualCitizens"
          element={<KnowMoreButton />}
        />
        <Route path="/yoga" element={<YogaAboutSection />} />
        <Route path="/workshops" element={<WorkshopsSection />} />
        <Route path="/health-coaching" element={<HealthCoachingSection />} />
      </Routes>

      {/* ✅ Single Footer for all pages */}
      <Footer />
    </Router>
  );
}

export default App;
