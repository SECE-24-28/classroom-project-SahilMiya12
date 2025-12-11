import "./App.css";
import FlexBoxComponent from "./flex-box/flex-box-component";
import FlexWrapComponent from "./flex-wrap/flex-wrap-component";
import HelloWorldComponent from "./hello-world/hello-world-component";
import LeadersTomorrowComponent from "./leaders-tomorrow/leaders-tomorrow-component";
import OurPromisesComponent from "./our-promises/our-promises";
import PropsPractice from "./props-practice/props-practice";
import PostionComponent from "./positioning/position-component";
import SymbolOfExcellenceComponent from "./symbol-of-excellence/symbol-of-excellence-component";
import TrustedbyComponent from "./trusted-by/trusted-by-component";
import PropsPracticeTwo from "./props-practice-2/props-practice-2";
import { Route, Routes } from "react-router-dom"; 
import FourOFourComponent from "./404-component/404-component";
import UseStateComponent from "./usestate-1st/use-state-component";
import UsestateformComponent from "./use-state-form/use-state-form-component";
import AdditionOperationComponent from "./addition-operation-in-state/addition-operation-component";
import Signup from "./signup/signup-component";
import FetchApiComponent from "./fetch-api/fetch-api-component";
import UseEffectComponent from "./use-effect-practice/use-effect-practice";
import UseEffectPracticeTwo from "./use-effect-practice/use-effect-practice-2";
import UseEffectPracticeThree from "./use-effect-practice/use-effect-practice-3";
import SignupFormComponent from "./signup-form-api/signup-form-component";
import UserFetchViaEmail from "./user-fetch-via-email/user-fetch-via-email";


function App() {
  const arr1 = [
    { name: "sahil", mobile: "1234" },
    { name: "sam", mobile: "5678" },
  ];
  const IndexPage = () => {
    return (
      <div
        style={{
          padding: "80px 20px",
          textAlign: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          minHeight: "400px",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>🏠 Home Page</h1>
        <p style={{ fontSize: "1.5rem", opacity: 0.9 }}>
          This is the index route for /leetcode
        </p>
      </div>
    );
  };
  return (
    <div>
      <Routes>
        <Route path="/eshwar" element={<HelloWorldComponent />} />
        <Route path="/our-promise" element={<OurPromisesComponent />} />
        <Route path="/" element={<TrustedbyComponent />} />

        {/* <Route path="/leetcode/*" element={<HelloWorldComponent />}>
          <Route index element={<IndexPage />} /> 
          <Route path="trusted-by" element={<TrustedbyComponent />} />
           <Route path="our-promise" element={<OurPromisesComponent />} />
        </Route> */}
        <Route path="/leetcode/:id" element={<SymbolOfExcellenceComponent />} />
        <Route path="*" element={<FourOFourComponent />} />
        <Route path="/use-state-practice" element={<UseStateComponent />} />
        <Route path="/use-state-form" element={<UsestateformComponent />} />
        <Route path="/addition-operation" element={<AdditionOperationComponent />} />
        <Route path ="/signup" element={<Signup/>}/>
        <Route path="/api-fetch" element={<FetchApiComponent />} />
        <Route path="/use-effect-practice" element={<UseEffectComponent />} />
        <Route path="/use-effect-practice-2" element={<UseEffectPracticeTwo />} />
        <Route path="/use-effect-practice-3" element={<UseEffectPracticeThree />} />
         <Route path="/signup-form" element={<SignupFormComponent />} />
          <Route path="/user-fetch-path" element={<UserFetchViaEmail />} />
      </Routes>
    </div>
  );
}

export default App;