import React, { useState } from "react"; // Import React and useState hook for component state management
import { auth } from "../../firebase"; // Import Firebase authentication instance
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"; // Firebase auth methods
import "../../authentication/signup.css"; // Import component styles
import Link from "next/link"; // Next.js Link component for client-side navigation
import { useRouter } from "next/navigation"; // Next.js router for programmatic navigation

/**
 * SignUp Component
 * Handles user registration functionality with Firebase Authentication
 * @returns {JSX.Element} The SignUp form component
 */
const SignUp = () => {
  // State management using useState hooks
  const [email, setEmail] = useState(""); // Email input state
  const [password, setPassword] = useState(""); // Password input state
  const [confirmPassword, setConfirmPassword] = useState(""); // Password confirmation state
  const [username, setUsername] = useState(""); // Username input state
  const [dateOfBirth, setDateOfBirth] = useState(""); // Date of birth input state
  const [error, setError] = useState(""); // Error message state
  const [success, setSuccess] = useState(false); // Success message state
  const router = useRouter(); // Initialize Next.js router

  /**
   * Handle form submission for user registration
   * @param {React.FormEvent} e - Form submission event
   */
  const signUp = (e) => {
    e.preventDefault(); // Prevent default form submission
    setError(""); // Clear any existing error messages
    setSuccess(false); // Reset success state

    // Validate password match
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // Create new user account with Firebase
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Update user profile with username after successful registration
        return updateProfile(userCredential.user, {
          displayName: username,
        });
      })
      .then(() => {
        // Handle successful registration
        setSuccess(true); // Show success message
        // Redirect to login page after 2 second delay
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      })
      .catch((error) => {
        // Handle registration errors
        setError(error.message); // Display error message
        console.log(error); // Log error for debugging
      });
  };

  return (
    <div className="signInContainer">
      <form className="form" onSubmit={signUp}>
        <h1>Sign Up</h1>

        {/* Conditional error message display */}
        {error && <p className="error-message">{error}</p>}

        {/* Conditional success message display */}
        {success && (
          <p className="success-message">
            Account created successfully! Redirecting to login...
          </p>
        )}

        {/* Username input field */}
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        {/* Email input field */}
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password input field */}
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Password confirmation field */}
        <input
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {/* Date of birth input field */}
        <input
          type="date"
          placeholder="Date of Birth"
          value={dateOfBirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
          required
        />

        {/* Form submission button */}
        <button type="submit">Sign Up</button>

        {/* Login link for existing users */}
        <p className="login-link">
          Already have an account? <Link href="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp; // Export component for use in other parts of the application
