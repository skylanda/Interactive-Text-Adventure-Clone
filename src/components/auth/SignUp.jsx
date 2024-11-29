import React, { useState } from "react"; // Import React and useState for managing component state.
import { auth } from "../../firebase"; // Import the Firebase auth object.
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"; // Import Firebase methods for user authentication and profile updates.
import "../../authentication/signup.css"; // Import CSS for styling the sign-up form.
import Link from "next/link"; // Import Link from Next.js for navigation.

// SignUp functional component definition
const SignUp = () => {
  // State hooks for managing form inputs and error messages.
  const [email, setEmail] = useState(""); // State for email input.
  const [password, setPassword] = useState(""); // State for password input.
  const [confirmPassword, setConfirmPassword] = useState(""); // State for confirming the password.
  const [username, setUsername] = useState(""); // State for username input.
  const [dateOfBirth, setDateOfBirth] = useState(""); // State for date of birth input.
  const [error, setError] = useState(""); // State for error messages.

  // Handler for form submission
  const signUp = (e) => {
    e.preventDefault(); // Prevent default form submission behavior (page refresh).
    setError(""); // Clear any previous error messages.

    // Check if passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match!"); // Set error message if passwords do not match.
      return; // Exit the function to prevent further execution.
    }

    // Create a new user using Firebase Authentication
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Update the user's profile with the provided username.
        return updateProfile(userCredential.user, {
          displayName: username,
        });
      })
      .then(() => {
        // Log a success message when the profile is updated.
        console.log("Profile updated successfully");
      })
      .catch((error) => {
        // Handle errors during the authentication process.
        setError(error.message); // Display error message to the user.
        console.log(error); // Log the error for debugging purposes.
      });
  };

  // JSX structure for the SignUp component
  return (
    <div className="signInContainer">
      {" "}
      {/* Container for the sign-up form */}
      <form className="form" onSubmit={signUp}>
        {" "}
        {/* Form with a submit handler */}
        <h1>Sign Up</h1> {/* Form title */}
        {error && <p className="error-message">{error}</p>}{" "}
        {/* Display error message if any */}
        <input
          type="text"
          placeholder="Enter your username"
          value={username} // Controlled input bound to username state.
          onChange={(e) => setUsername(e.target.value)} // Update username state on input change.
          required // Make the field mandatory.
        />
        <input
          type="email"
          placeholder="Enter your email"
          value={email} // Controlled input bound to email state.
          onChange={(e) => setEmail(e.target.value)} // Update email state on input change.
          required // Make the field mandatory.
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password} // Controlled input bound to password state.
          onChange={(e) => setPassword(e.target.value)} // Update password state on input change.
          required // Make the field mandatory.
        />
        <input
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword} // Controlled input bound to confirmPassword state.
          onChange={(e) => setConfirmPassword(e.target.value)} // Update confirmPassword state on input change.
          required // Make the field mandatory.
        />
        <input
          type="date"
          placeholder="Date of Birth"
          value={dateOfBirth} // Controlled input bound to dateOfBirth state.
          onChange={(e) => setDateOfBirth(e.target.value)} // Update dateOfBirth state on input change.
          required // Make the field mandatory.
        />
        <button type="submit">Sign Up</button>{" "}
        {/* Submit button to trigger form submission */}
        <p className="login-link">
          Already have an account? <Link href="/login">Login here</Link>{" "}
          {/* Link to navigate to the login page */}
        </p>
      </form>
    </div>
  );
};

export default SignUp; // Export the SignUp component as default.
