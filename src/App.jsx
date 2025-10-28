import React from "react";
import Hero from "./components/Hero";
import Footer from "./layout/footer";
import NavBar from "./layout/navBar";
import "./App.css";

function App() {

  //variable de entorno 
  return (
      <div className="App">
        <NavBar />
        <Hero />
        <Footer />
      </div>
  );
}

export default App;
