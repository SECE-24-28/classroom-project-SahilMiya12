import styled from "styled-components";
export const PostionStyle = styled.div`
  position: absolute;
  .element {
    width: 300px;
    height: 300px;
    background-color: yellow;
    //position: sticky;
    position: relative;
    top: 100px;
    //left: 500px;
  }
  .element__one {
    width: 300px;
    height: 300px;
    background-color: green;
    margin-top: 20px;
  }

  .element__two {
    width: 300px;
    height: 300px;
    background-color: blue;
    margin-top: 20px;
  }
    .element__three {
    width: 300px;
    height: 300px;
    background-color: purple;
    margin-top: 20px;
  }

  .square {
    width: 1000px;
    height: 1000px;
    background-color: red;
    // position: absolute;
  }
  .square__element {
    background-color: black;
    width: 200px;
    height: 200px;
    position: relative;
    left: 400px;
    top: 400px;
  }
`;
