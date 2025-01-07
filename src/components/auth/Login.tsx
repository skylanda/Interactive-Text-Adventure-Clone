import React, { useState, useEffect } from "react";
import { auth } from "../../firebase"; // Firebase authentication module
import { signInWithEmailAndPassword } from "firebase/auth"; // Firebase method for signing in
import Link from "next/link"; // Link component for navigation in Next.js
import { useRouter, useSearchParams } from "next/navigation"; // Router for programmatic navigation in Next.js

// Login Component: Handles user authentication with email and password
const Login = () => {
  // State Management
  const [email, setEmail] = useState(""); // Stores user's email input
  const [password, setPassword] = useState(""); // Stores user's password input
  const [error, setError] = useState(""); // Manages error message display
  const [success, setSuccess] = useState(false); // Controls success message visibility
  const router = useRouter(); // Next.js router for navigation after login
  const searchParams = useSearchParams();
  const message = searchParams.get("message");

  useEffect(() => {
    if (message) {
      setError(message);
    }
  }, [message]);

  /**
   * Validates email format using regex
   * @param email - The email address to validate
   * @returns boolean indicating if email format is valid
   */
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Maps Firebase authentication errors to user-friendly messages
   * @param error - The Firebase authentication error object
   * @returns A user-friendly error message string
   */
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

  /**
   * Handles form submission and authentication process
   * @param e - Form submission event
   */
  const login = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission
    setError(""); // Clear any existing errors
    setSuccess(false); // Reset success state

    // Form validation checks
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
      // Attempt Firebase authentication
      await signInWithEmailAndPassword(auth, email, password);
      setSuccess(true); // Show success message
      // Redirect to home page after brief delay
      setTimeout(() => {
        router.push("/");
      }, 1500);
    } catch (error: any) {
      // Handle authentication errors
      const errorMessage = handleFirebaseError(error);
      setError(errorMessage);
      console.log(error); // Log error for debugging
    }
  };

  // Component UI Render
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 dark:bg-gray-900 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Sign in to your account
          </h2>
        </div>

        <form
          className="mt-8 space-y-6 rounded-lg bg-white p-8 shadow-md dark:bg-gray-800"
          onSubmit={login}
        >
          {error && (
            <div className="rounded-md bg-red-500 p-4 text-sm text-white">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-md bg-green-500 p-4 text-sm text-white">
              Successfully logged in! Redirecting...
            </div>
          )}

          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                className="relative block w-full rounded-md border-0 bg-gray-50 p-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                className="relative block w-full rounded-md border-0 bg-gray-50 p-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative flex w-full justify-center rounded-md bg-blue-600 px-3 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Sign in
            </button>
          </div>

          <div className="text-center">
            <Link
              href="/reset-password"
              className="inline-block rounded-md bg-gray-600 px-4 py-2 text-sm text-white transition-colors hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:hover:bg-gray-500"
            >
              Forgot Password?
            </Link>
          </div>
        </form>

        <div className="text-center">
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?
          </p>
          <Link
            href="/signup"
            className="inline-block rounded-md bg-gray-600 px-4 py-2 text-sm text-white transition-colors hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:hover:bg-gray-500"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
