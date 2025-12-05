import styled from "styled-components";

export const OurPromiseStyle = styled.div`
  width: 100%;
  padding: 60px 10%;
  background: #c63535ff;

  .parent {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
  }

  /* Title Section */
  .child1 {
    grid-column: 1 / span 3;
    text-align: center;
    margin-bottom: 20px;

    .title {
      font-size: 32px;
      font-weight: 800;
      color: #b63434ff;
      line-height: 1.4;

      span {
        display: block;
        margin-top: 10px;
        font-size: 16px;
        font-weight: 400;
        color: #5a6771;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      }
    }
  }

  .child2,
  .child3 {
    grid-column: 1 / span 3;
  }

  /* Each card */
  .one-one,
  .one-two,
  .one-three,
  .two-one {
    background: #e61212ff;
    padding: 25px;
    border-radius: 12px;
    border: 1px solid #5b7393ff;
    box-shadow: 0 4px 10px rgba(174, 112, 112, 0.07);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  /* Hover Effect */
  .one-one:hover,
  .one-two:hover,
  .one-three:hover,
  .two-one:hover {
    transform: translateY(-6px);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.13);
  }

  /* Card titles */
  .sub-title {
    font-size: 20px;
    font-weight: 700;
    color: #015b7e;
    margin-bottom: 12px;
  }

  .numbers {
    font-size: 15px;
    color: #5a6771;
    line-height: 1.6;
  }

  /* Responsive */
  @media (max-width: 992px) {
    .parent {
      grid-template-columns: repeat(2, 1fr);
    }

    .child1 {
      grid-column: 1 / span 2;
    }
  }

  @media (max-width: 768px) {
    .parent {
      grid-template-columns: 1fr;
    }

    .child1 {
      grid-column: 1 / span 1;
    }
  }
`;
