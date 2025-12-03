import React from "react";
import { TrustedByStyle } from "./trusted-by-style";
import { faBuildingColumns } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaChalkboardTeacher } from "react-icons/fa";
import { PiStudent } from "react-icons/pi";
import { FaBook } from "react-icons/fa6";

const TrustedbyComponent = () => {
  return (
    <TrustedByStyle>
      <h1>Trusted By</h1>
      <div className="parent">
        <div className="child">
          <FontAwesomeIcon icon={faBuildingColumns} size="2x" />
          <span className="numbers">100+</span>
          <br></br>
          <span className="details">Colleges</span>
        </div>
        <div className="child">
          <FaChalkboardTeacher style={{ fontSize: 40 }} />
          <span className="numbers">150</span>
          <br></br>
          <span className="details">Professional Trainers</span>
        </div>
        <div className="child">
          <FaBook style={{ fontSize: 40 }} />
          <span className="numbers">1000+</span>
          <br></br>
         <span className="details">Study Materials</span>
        </div>
        <div className="child">
          <PiStudent style={{ fontSize: 40 }} />
          <span className="numbers"> 100000+</span>
          <br></br>
          <span className="details">Students</span>
        </div>
      </div>
    </TrustedByStyle>
  );
};
export default TrustedbyComponent;
