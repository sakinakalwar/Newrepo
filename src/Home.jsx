import React from "react";
import Program from "./Program";
import AboutSection from "./About";
import Compus from "./Compus"
import Testimonial from "./Testimonial";
import Contact from "./Contact";
import Footer from "./Footer";

function Home() {
  return (
    <>
   
      <div className="hero">
        {/* Hero Content */}
        <div className="hero-content">
          <h1>
            We Ensure better education <br /> for a better world
          </h1>

          <p>
            Our cutting-edge curriculum is designed to empower students with the
            knowledge, skills, and experiences needed to excel in the field of
            education.
          </p>

          <button className="explore-btn">
            Explore more <span>→</span>
          </button>
        </div>
        <Program />
        <AboutSection/>
        <Compus/>
        <Testimonial/>
        <Contact/>
        <Footer/>

      </div>
    </>
  );
}

export default Home;
