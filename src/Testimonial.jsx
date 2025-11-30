import React from "react";
import img from "./assets/avatar2.jpg";
import { IoIosArrowDroprightCircle, IoIosArrowDropleftCircle } from "react-icons/io";

function Testimonial() {
  const scrollLeft = () => {
    const scroll = document.getElementById("scrollContainer");
    scroll.scrollLeft -= 500;
  };

  const scrollRight = () => {
    const scroll = document.getElementById("scrollContainer");
    scroll.scrollLeft += 500;
  };

  const testimonials = [
    {
      photo: img,
      name: "Touseef",
      designation: "Engineer",
      para: "Choosing to pursue my degree at Edusity was one of the best decisions...",
    },
    {
      photo: img,
      name: "Touseef",
      designation: "Engineer",
      para: "Choosing to pursue my degree at Edusity was one of the best decisions...",
    },
    {
      photo: img,
      name: "Touseef",
      designation: "Engineer",
      para: "Choosing to pursue my degree at Edusity was one of the best decisions...",
    },
    {
      photo: img,
      name: "Touseef",
      designation: "Engineer",
      para: "Choosing to pursue my degree at Edusity was one of the best decisions...",
    },
    {
      photo: img,
      name: "Touseef",
      designation: "Engineer",
      para: "Choosing to pursue my degree at Edusity was one of the best decisions...",
    },
    {
      photo: img,
      name: "Touseef",
      designation: "Engineer",
      para: "Choosing to pursue my degree at Edusity was one of the best decisions...",
    },
  ];

  return (
    <>
     <div className='program'>
        <center>
          <h2>TESTIMONIALS</h2><br />
          <h1>What Student Says</h1>
        </center>
      </div>
    <div className="testimonial">
      <div style={{ paddingInline: "64px", display: "flex", alignItems: "center", gap: "10px" }}>

        {/* LEFT ARROW */}
        <IoIosArrowDropleftCircle size={50} onClick={scrollLeft} style={{ cursor: "pointer", color:"blue" }} />

        {/* SCROLL SECTION */}
        <div
          id="scrollContainer"
          style={{
            display: "flex",
            overflowX: "hidden",
            scrollBehavior: "smooth",
            
            gap: "20px",
            padding: "20px 0",
            width: "90%",
          }}
        >
          {testimonials.map((item, id) => (
            <div className="card" key={id} style={{ minWidth: "350px" }}>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <img src={item.photo} alt="profile" className="photo" />
                <div>
                  <h3>{item.name}</h3>
                  <p className="designation">{item.designation}</p>
                </div>
              </div>

              <p className="para" style={{ marginTop: "10px",fontSize:"17px"}}>{item.para}</p>
            </div>
          ))}
        </div>

        {/* RIGHT ARROW */}
        <IoIosArrowDroprightCircle size={50} onClick={scrollRight} style={{ cursor: "pointer", color:"blue"}} />

      </div>
    </div>
    </>
  );
}

export default Testimonial;
