"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function AuthRequired() {
  const searchParams = useSearchParams();
  const attemptedPath = searchParams.get("from") || "/";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold">
          Authentication Required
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
            className="inline-block rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="inline-block rounded-md bg-gray-600 px-6 py-2 text-white hover:bg-gray-700"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
