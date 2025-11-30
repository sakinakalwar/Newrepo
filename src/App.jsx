import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Program from "./Program";
import About from "./About";
import Contact from "./Contact";
import Testimonial from "./Testimonial";
import Compus from "./Compus";
import Footer from "./Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Program />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
         <Route path="/Testimonial" element={<Testimonial />} />
         <Route path="/Compus" element={<Compus/>} />
      </Routes>
    </>
  
    
  );
}
