import React from 'react'
import Navbar from './Compnents/Navbar'
import HeroSection from './ui/HeroSection'
import Features from './ui/Features'
import Testimonial from './ui/Testimonial'
import TestimonialSecond from './ui/TestimonialSecond'
import TestimonialThird from './ui/TestimonialThird'
import TestimonialForth from './ui/TestimonialForth'
import About from './ui/About'
import Team from './ui/Team'
import OurTes from './ui/OurTes'
import Blog from './ui/Blog'
import Contact from './ui/Contact'
import Footer from './Compnents/Footer'

function App() {
    return (
        <div>

            <Navbar />
            <HeroSection />
            <Features />
            <Testimonial />
            <TestimonialSecond />
            <TestimonialThird />
            <TestimonialForth />
            <About />
            <Team />
            <OurTes />
            <Blog />
            <Contact />
            <Footer />
        </div>
    )
}

export default App
