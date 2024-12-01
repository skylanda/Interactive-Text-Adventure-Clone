import React, { useState } from "react";
import { auth } from "../../firebase"; // Firebase authentication module
import { signInWithEmailAndPassword } from "firebase/auth"; // Firebase method for signing in
import Link from "next/link"; // Link component for navigation in Next.js
import { useRouter } from "next/navigation"; // Router for programmatic navigation in Next.js

// Login Component
const Login = () => {
  // State variables for managing user input and feedback messages
  const [email, setEmail] = useState(""); // Stores the email input
  const [password, setPassword] = useState(""); // Stores the password input
  const [error, setError] = useState(""); // Stores error messages
  const [success, setSuccess] = useState(false); // Indicates successful login
  const router = useRouter(); // Router instance for navigation

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleFirebaseError = (error: any) => {
    switch (error.code) {
      case "auth/user-not-found":
        return "No account found with this email address. Please check your email or sign up.";
      case "auth/wrong-password":
        return "Incorrect password. Please try again.";
      case "auth/invalid-email":
        return "Invalid email format. Please enter a valid email address.";
      case "auth/user-disabled":
        return "This account has been disabled. Please contact support.";
      case "auth/too-many-requests":
        return "Too many failed login attempts. Please try again later.";
      default:
        return (
          error.message || "An error occurred during login. Please try again."
        );
    }
  };

  // Function to handle login form submission
  const login = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents default form submission behavior
    setError(""); // Clears previous error messages
    setSuccess(false); // Resets success state

    // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setSuccess(true);
      setTimeout(() => {
        router.push("/");
      }, 1500);
    } catch (error: any) {
      const errorMessage = handleFirebaseError(error);
      setError(errorMessage);
      console.log(error);
    }
  };

  // Component JSX structure
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          {/* Header */}
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-white">
            Sign in to your account
          </h2>
        </div>
        {/* Login Form */}
        <form className="mt-8 space-y-6" onSubmit={login}>
          {/* Error message display */}
          {error && (
            <div className="rounded-md bg-red-500 p-4 text-sm text-white">
              {error}
            </div>
          )}
          {/* Success message display */}
          {success && (
            <div className="rounded-md bg-green-500 p-4 text-sm text-white">
              Successfully logged in! Redirecting...
            </div>
          )}
          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              {/* Email input */}
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                className="relative block w-full rounded-md border-0 bg-gray-800 p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)} // Updates email state on change
              />
            </div>
            <div>
              {/* Password input */}
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                className="relative block w-full rounded-md border-0 bg-gray-800 p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} // Updates password state on change
              />
            </div>
          </div>

          {/* Submit button */}
          <div>
            <button
              type="submit"
              className="group relative flex w-full justify-center rounded-md bg-blue-600 px-3 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Sign in
            </button>
          </div>
        </form>
        {/* Link to sign up page */}
        <div className="text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-blue-500 hover:text-blue-400"
          >
            Sign up here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login; // Exports the component for use in other parts of the application
