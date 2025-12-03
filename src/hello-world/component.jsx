import React from "react";
import "./component.css";

function Component() {
  return (
    <div className="hero-section">

      <h1 className="main-title">
        Aptitude Guru Hem
      </h1>

      <h2 className="sub-title">
        <span className="bold-text">At AGH, we shape futures and build skills that</span>
        <br />
        <span className="pink-text">nurture your innovative spirit.</span>
      </h2>

      <p className="description">
        Where Success Meets Opportunity! Are you ready to embark on a transformative journey 
        towards success? At Aptitude Guru Hem, we are committed to providing you with the 
        essential skills and knowledge to excel in your professional endeavors. Our expert 
        training in aptitude and coding equips you to conquer every challenge, from company 
        interview assessments to prestigious coding platforms like 
        <a href="#" className="link"> LeetCode</a>, 
        <a href="#" className="link"> GeeksForGeeks</a>, 
        <a href="#" className="link"> HackerRank</a>, and more.
      </p>


      <div className="button-row">
        <button className="btn-light">Start Your Learning</button>
        <button className="btn-primary">Join a Live Demo</button>
      </div>

    </div>
  );
}

export default Component;
