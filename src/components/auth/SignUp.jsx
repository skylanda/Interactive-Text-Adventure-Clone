import React, { useState } from "react";
import { auth } from "../../firebase";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
} from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [username, setUsername] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const signUp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setIsLoading(true);

    try {
      if (password !== confirmPassword) {
        throw new Error("Passwords do not match!");
      }

      // Create user account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      // Update profile with username
      await updateProfile(userCredential.user, {
        displayName: username,
      });

      // Send verification email
      try {
        await sendEmailVerification(userCredential.user, {
          url: window.location.origin, // This is your app's URL
          handleCodeInApp: false,
        });
        console.log("Verification email sent successfully to:", email);
      } catch (verificationError) {
        console.error("Error sending verification email:", verificationError);
        // We don't set an error here since we don't want to block the signup process
      }

      setSuccess(true);

      // Redirect to home page after successful signup
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (error) {
      console.error("Signup error:", error);
      if (error.message === "Passwords do not match!") {
        setError(error.message);
      } else {
        switch (error.code) {
          case "auth/email-already-in-use":
            setError(
              "This email is already registered. Please login or use a different email.",
            );
            break;
          case "auth/invalid-email":
            setError("Invalid email address format.");
            break;
          case "auth/operation-not-allowed":
            setError(
              "Email/password accounts are not enabled. Please contact support.",
            );
            break;
          case "auth/weak-password":
            setError(
              "Please choose a stronger password. It should be at least 6 characters long.",
            );
            break;
          default:
            setError(
              error.message ||
                "An error occurred during signup. Please try again.",
            );
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 dark:bg-gray-900 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <form
          className="mt-8 space-y-6 rounded-lg bg-white p-8 shadow-md dark:bg-gray-800"
          onSubmit={signUp}
        >
          <h1 className="text-center text-3xl font-bold text-gray-900 dark:text-white">
            Sign Up
          </h1>

          {error && (
            <div className="rounded-md bg-red-500 p-4 text-sm text-white">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-md bg-green-500 p-4 text-sm text-white">
              <p>Account created successfully!</p>
              <p className="mt-2">
                A verification email has been sent to {email}. Please check your
                inbox (and spam folder) to verify your email address.
              </p>
            </div>
          )}

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={isLoading}
              className="relative block w-full rounded-md border-0 bg-gray-50 p-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              className="relative block w-full rounded-md border-0 bg-gray-50 p-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              className="relative block w-full rounded-md border-0 bg-gray-50 p-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />

            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={isLoading}
              className="relative block w-full rounded-md border-0 bg-gray-50 p-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />

            <input
              type="date"
              placeholder="Date of Birth"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              required
              disabled={isLoading}
              className="relative block w-full rounded-md border-0 bg-gray-50 p-3 text-gray-900 placeholder-gray-500 [color-scheme:light] focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:[color-scheme:dark]"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group relative flex w-full justify-center rounded-md bg-blue-600 px-3 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {isLoading ? "Creating Account..." : "Sign Up"}
          </button>

          <div className="text-center">
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              Already have an account?
            </p>
            <Link
              href="/login"
              className="inline-block rounded-md bg-gray-600 px-4 py-2 text-sm text-white transition-colors hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:hover:bg-gray-500"
            >
              Log In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
