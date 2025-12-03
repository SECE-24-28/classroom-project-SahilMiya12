import styled from "styled-components";
export const TrustedByStyle = styled.div`
  /* display: flex;
  flex-direction: column;
  align-items: center; */

  h1 {
    text-align: center;
    margin-bottom: 50px;
  }
  .parent {
    display: flex;
    justify-content: space-evenly;
    //gap: 100px;
  }
  .numbers {
    text-align: center;
    font-size: 40px;
    font-weight: 700;
    color: grey;
  }
  .details {
    text-align: center;
    font-size: 20px;
    color: grey;
    font-weight: 500;
  }
  .child {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    padding: 1rem;
    box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.3);
    width: 230px;
    height: 200px;
  }

   .child:nth-child(1) {
  border-bottom: 15px solid #00C5BE; 
}

.child:nth-child(2) {
  border-top: 15px solid #00BDEB;  
  border-right: 15px solid #00BDEB;  
  border-left: 15px solid #00BDEB;
}
 
.child:nth-child(3) {
  border-bottom: 15px solid #F3B04F;
}

  .child:nth-child(4) {
  border-top: 15px solid #FA3F46; 
}
`;
