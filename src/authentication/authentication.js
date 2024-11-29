import React, { useState } from "react";
import "./authentication.css";
import Login from "./login";
import Signup from "./signup";

function Authentication() {
  const [active, setActive] = useState("login");

  const handleChange = () => {
    setActive(active === "login" ? "signup" : "login");
  };
  return (
    <div className="authentication">
      <div className="auth_left">
        {/* <img src={logo} alt="logo" /> */}
        <h1>
          {active === "login" ? "Welcome to our website" : "Sign Up Page"}
        </h1>
      </div>
      <div className="auth_right">
        {active === "login" ? <Login /> : <Signup />}
        <div className="auth_more">
          {active === "login" ? (
            <span>
              Don't have an account?{" "}
              <button onClick={handleChange}>Signup</button>
            </span>
          ) : (
            <span>
              Already have an account?{" "}
              <button onClick={handleChange}>Login</button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Authentication;
