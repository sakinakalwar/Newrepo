import React from 'react';

function Compus() {

  const imgStyle = {
    width: "250px",
    height: "300px",
    borderRadius: "12px",
    objectFit: "cover",
    transition: "0.3s"
  };

  const boxStyle = {
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "24px",
    marginTop: "40px"
  };

  const buttonContainerStyle = {
    display: "flex",
    justifyContent: "center",
    marginTop: "20px",
    //  color: "black"
  };

  return (
    <>
      <div className='program'>
        <center>
          <h2>Gallery</h2>
          <h1>Campus Photos</h1>
        </center>
      </div>

      {/* Images Container */}
      <div style={containerStyle}>
        <div style={boxStyle} className="hover-box">
          <img style={imgStyle} src="https://img.freepik.com/free-photo/college-graduate-holding-her-certificate_23-2148232756.jpg?semt=ais_incoming&w=740&q=80" />
        </div>
        <div style={boxStyle} className="hover-box">
          <img style={imgStyle} src="https://png.pngtree.com/png-vector/20240512/ourlarge/pngtree-graduate-student-holding-degree-png-image_12442457.png" />
        </div>
        <div style={boxStyle} className="hover-box">
          <img style={imgStyle} src="https://thumbs.dreamstime.com/b/portrait-girl-student-graduation-excited-degree-education-achievement-celebration-face-person-woman-certificate-316637361.jpg" />
        </div>
        <div style={boxStyle} className="hover-box">
          <img style={imgStyle} src="https://thumbs.dreamstime.com/b/smiley-graduate-student-14746161.jpg" />
        </div>
      </div>

      {/* Button Below Images */}
      <div style={buttonContainerStyle}>
        <button className="btn">
           See more here <span>→</span>
        </button>
      </div>
    </>
  );
}

export default Compus;
