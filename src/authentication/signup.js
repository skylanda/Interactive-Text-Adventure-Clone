// Import React library for creating components
import React from "react";
// Import CSS styles for the signup component
import "./signup.css";
// import logo from "path-to-your-logo"; // You need to import your logo

// Define the Signup component
function Signup() {
  return (
    // Main container for the signup form
    <div className="signup">
      {/* Inner container using login styles */}
      <div className="login">
        {/* Logo image - currently commented out as logo import is missing */}
        <img src={logo} alt="logo" />

        {/* Email input field */}
        <input type="email" placeholder="Email" />

        {/* Username input field */}
        <input type="text" placeholder="Username" />

        {/* Password input field */}
        <input type="password" placeholder="Password" />

        {/* Submit button for the form */}
        <button>Sign Up</button>
      </div>
    </div>
  );
}

// Export the Signup component for use in other parts of the application
export default Signup;
