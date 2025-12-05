import React from "react";
import { OurPromiseStyle } from "./our-promise-style";
const OurPromiseComponent = () => {
  return (
    <OurPromiseStyle>
      <div className="parent">
        <div className="child1">
          <p className="title">
            Our Promise
            <span>
              As part of our high quality service, we'd like to offer something
              extra too.
            </span>
          </p>
        </div>

        <div className="child2"></div>

        <div className="one-one">
          <div className="sub-title-container">
            <h1 className="sub-title">Top Code Quality</h1>
            <p className="numbers">
              Our commitment goes beyond mere code - it encompasses providing
              solutions. You receive W3C fully compliant markup, without any
              compromise on quality.
            </p>
          </div>
        </div>

        <div className="one-two">
          <div className="sub-title-container">
            <h1 className="sub-title">Responsive</h1>
            <p className="numbers">
              We understand the value of a positive attitude, timely
              responsiveness, and adaptability.
            </p>
          </div>
        </div>

        <div className="one-three">
          <div className="sub-title-container">
            <h1 className="sub-title">Rockstar Team</h1>
            <p className="numbers">
              Our expertise is our unique selling proposition. You get access to
              an all-star team of experienced professionals.
            </p>
          </div>
        </div>

        <div className="child3"></div>

        <div className="two-one">
          <div className="sub-title-container">
            <h1 className="sub-title">Fast Turn-arounds</h1>
            <p className="numbers">
              Speed is as important as quality for us. Expect high-quality code
              delivered fast.
            </p>
          </div>
        </div>

        <div className="one-one">
          <div className="sub-title-container">
            <h1 className="sub-title">Life-time support</h1>
            <p className="numbers">
              If any issues appear in the future, feel free to reach out.
            </p>
          </div>
        </div>

        <div className="one-one">
          <div className="sub-title-container">
            <h1 className="sub-title">Secured Agreement</h1>
            <p className="numbers">
              Your creative work is entirely your own — we can sign an NDA
              anytime.
            </p>
          </div>
        </div>
      </div>
    </OurPromiseStyle>
  );
};

export default OurPromiseComponent;
