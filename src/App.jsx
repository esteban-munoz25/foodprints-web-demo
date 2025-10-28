import React from 'react';
import Hero from './components/Hero/Hero';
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
