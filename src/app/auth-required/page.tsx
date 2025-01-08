"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function AuthRequired() {
  const searchParams = useSearchParams();
  const attemptedPath = searchParams.get("from") || "/";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center dark:bg-gray-900">
      <div className="w-full max-w-md space-y-6 rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800">
        <div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500 p-4"
          data-testid="warning-icon"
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
              d="M12 8v4m0 4h0"
            />
            <circle cx="12" cy="16" r="1" />
          </svg>
          
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Access Restricted
        </h1>
        <p className="text-xl">
          You must be logged in to access this feature of the website
        </p>
        <p>
          Attempted to access: {decodeURIComponent(attemptedPath)}
        </p>
        <div className="space-x-4">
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
