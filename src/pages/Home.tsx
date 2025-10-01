import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
// import Hero from './Hero'
import Testimonials from './Testimonails'
import AboutSection from '../components/AboutSection'
import HeroSection from '../components/HeroSection'
import Hero from './Hero'

const Home = () => {
  return (
    <>
        <Navbar />
          {/* <Hero /> */}
        <HeroSection/> 
         <AboutSection/>
        
        <Testimonials />
        <Footer/>
    </>
  )
}

export default Home