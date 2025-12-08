import React from "react";
import { TrustedByStyle } from "./trusted-by-style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaBook } from "react-icons/fa";
import { faBook, faBuildingColumns, faChalkboard, faChalkboardUser, faUserGraduate } from "@fortawesome/free-solid-svg-icons";
const TrustedByComponent = () => {
  return (
    <TrustedByStyle>
      <div className="container">
        <div className="box">
          <div className="box__content">
            <div className="circular__parent1">
              <div className="circle1">
                <FontAwesomeIcon icon={faBuildingColumns} color="aqua" />
              </div>
            </div>
            <div className="value">100</div>
            <div className="name">Colleges</div>
          </div>
          <div className="box__color"></div>
        </div>

         <div className="box">
          <div className="box__content">
            <div className="circular__parent2">
              <div className="circle2">
                <FontAwesomeIcon icon={faChalkboardUser} color="aqua" />
              </div>
            </div>
            <div className="value">150+</div>
            <div className="name">Professional Trainers</div>
          </div>
          <div className="box__color"></div>
        </div>
         <div className="box">
          <div className="box__content">
            <div className="circular__parent3">
              <div className="circle3">
               <FontAwesomeIcon icon={faBook} color="aqua" />
              </div>
            </div>
            <div className="value">1000</div>
            <div className="name">Study Material</div>
          </div>
          <div className="box__color"></div>
        </div>

         <div className="box">
          <div className="box__content">
            <div className="circular__parent4">
              <div className="circle4">
                <FontAwesomeIcon icon={faUserGraduate} color="aqua" />
              </div>
            </div>
            <div className="value">1,00,000</div>
            <div className="name">Students</div>
          </div>
          <div className="box__color"></div>
        </div>
      </div>
    </TrustedByStyle>
  );
};
export default TrustedByComponent;
