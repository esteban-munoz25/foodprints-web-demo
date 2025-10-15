import React from 'react';
import Hero from './components/Hero';
import MissionSection from './components/MissionSection';
import TestimonialSection from './components/TestimonialSection';
import VideoSection from './components/VideoSection';
import Testimonial2Section from './components/Testimonial2Section';
import BarStatsSection from './components/BarStatsSection';
import CTASection from './components/CTASection';
import Footer from './layout/footer';
import './App.css';
import NavBar from './layout/navBar';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Hero />
      <Footer />
    </div>
  );
}

export default App;
