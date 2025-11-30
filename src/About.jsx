import React from "react";

export default function AboutSection() {
  return (
    <div style={styles.container}>
      
      {/* LEFT SIDE IMAGE */}
      <div style={styles.leftImageBox}>
        <img
          src="https://www.shutterstock.com/image-photo/students-graduation-caps-sky-happiness-600nw-2475380851.jpg"
          alt="Graduates"
          style={styles.image}
        />

        {/* Play Button Overlay */}
        <div style={styles.playBtn}>
          <span style={styles.playIcon}>▶</span>
        </div>
      </div>

      {/* RIGHT SIDE CONTENT */}
      <div style={styles.rightContent}>
        <h3 style={styles.smallHeading}>ABOUT UNIVERSITY</h3>

        <h1 style={styles.bigHeading}>
          Nurturing Tomorrow's <br />
          Leaders Today
        </h1>

        <p style={styles.text}>
          Embark on a transformative educational journey with our university's
          comprehensive education programs. Our cutting-edge curriculum is
          designed to empower students with the knowledge, skills, and
          experiences needed to excel in the dynamic field of education.
        </p>

        <p style={styles.text}>
          With a focus on innovation, hands-on learning, and personalized
          mentorship, our programs prepare aspiring educators to make a
          meaningful impact in classrooms, schools, and communities.
        </p>

        <p style={styles.text}>
          Whether you aspire to become a teacher, administrator, counselor, or
          educational leader, our diverse range of programs offers the perfect
          pathway to achieve your goals and unlock your full potential in
          shaping the future of education.
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "40px",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "50px 80px",
  },

  leftImageBox: {
    position: "relative",
    width: "45%",
    borderRadius: "20px",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "450px",
    objectFit: "cover",
    borderRadius: "20px",
  },

  rightContent: {
    width: "50%",
  },

  smallHeading: {
    color: "blue",
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  bigHeading: {
    // backgroundColor: "#2155FF",
    color: "black",
    padding: "10px 15px",
    borderRadius: "5px",
    fontSize: "34px",
    fontWeight: "800",
    lineHeight: "1.3",
    width: "fit-content",
    marginBottom: "20px",
  },

  text: {
    color: "#555",
    fontSize: "17px",
    lineHeight: "1.7",
    marginBottom: "15px",
  },
};
