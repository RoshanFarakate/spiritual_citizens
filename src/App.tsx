
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import Hero from './pages/Hero'
import Testimonials from './pages/Testimonails'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='hero' element={<Hero />} />
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/footer" element={<Footer/>}/>
          <Route path="/testimonials" element={<Testimonials />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
