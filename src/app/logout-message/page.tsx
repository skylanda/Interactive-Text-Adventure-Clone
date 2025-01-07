"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function LogoutMessage() {
  const searchParams = useSearchParams();
  const reason = searchParams.get("reason");

  return (
    <div
      data-testid="main-container"
      className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center dark:bg-gray-900"
    >
      <div
        data-testid="content-container"
        className="w-full max-w-md space-y-6 rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800"
      >
        {reason === "error" ? (
          <>
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500 p-4"
              data-testid="error-icon"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Logout Error
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              You must be logged in to perform this action. Please log in to
              continue.
            </p>
          </>
        ) : (
          <>
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500 p-4"
              data-testid="success-icon"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Successfully Logged Out
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Thank you for using our application. You have been safely logged
              out.
            </p>
          </>
        )}

        <div className="mt-8 space-x-4">
          <Link
            href="/login"
            className="inline-block rounded-md bg-blue-600 px-6 py-2 text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:hover:bg-blue-500"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="inline-block rounded-md bg-gray-600 px-6 py-2 text-white transition-colors hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:hover:bg-gray-500"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
