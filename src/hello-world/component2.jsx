import React from "react";
import "./component2.css";

function Component2() {
  return (
    <div className="hero-section">
      <h1 className="main-title">
        A Symbol of Excellence in Placement Training
      </h1>

      <p className="description">
        Aptitude Guru Hem was born from the aspiration to create a learning environment
        that inspires greatness. Our founder, driven by personal experiences and a
        desire to make a difference, established the company with a mission to empower
        students with the right skills and mindset for success.
      </p>

      {/* TITLES ROW */}
      <div className="two-titles-row">
        <span className="yellow-text">Our Vision</span>

        <div className="vertical-line"></div>

        <span className="sky-text">Our Mission</span>
      </div>

      {/* TEXT ROW */}
      <div className="info-row">
        <p className="text1">
          Our vision is to empower individuals from diverse backgrounds to 
          become accomplished professionals. At Aptitude Guru Hem, we believe 
          that knowledge has the power to transcend boundaries.
        </p>

        <p className="text2">
          Our mission is to revolutionize education by providing comprehensive
          training in aptitude, coding, and web/mobile development. We foster a
          culture of inclusivity and personal growth.
        </p>
      </div>

      <h2>
        <span className="bold-text">Learners Today, Leaders Tomorrow</span>
        <br />
        <span className="text">
          With our continuous research and development, we provide you with an excellent Aptitude training.
        </span>
      </h2>
    </div>
  );
}

export default Component2;
