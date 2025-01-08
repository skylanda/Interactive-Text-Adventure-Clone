"use client";

import Link from "next/link";
import { redirect, useSearchParams, useRouter } from "next/navigation";

import {
  signInWithPopup,
  GoogleAuthProvider,
  signInWithRedirect,
  getRedirectResult,
} from "firebase/auth";
import { auth } from "@/firebase";
import { getRedirectError } from "next/dist/client/components/redirect";
import { useEffect } from "react";

export default function AuthRequired() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const attemptedPath = searchParams.get("from") || "/";

  useEffect(() => {
    getRedirectResult(auth).then((result) => {
      if (result) router.push("/");
    });
  }, [router]);

  const googleHandler = (e: any) => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((result) => {
        if (result) router.push("/");
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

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
        <p>Attempted to access: {decodeURIComponent(attemptedPath)}</p>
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

        <div className="max-w-sm px-6 sm:px-0">
          <button
            onClick={googleHandler}
            id="google-signIn"
            type="button"
            className="mb-2 mr-2 inline-flex w-full items-center justify-between rounded-lg bg-[#4285F4] px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-[#4285F4]/90 focus:outline-none focus:ring-4 focus:ring-[#4285F4]/50"
          >
            <svg
              className="-ml-1 mr-2 h-4 w-4"
              aria-hidden="true"
              focusable="false"
              data-prefix="fab"
              data-icon="google"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 488 512"
            >
              <path
                fill="currentColor"
                d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"
              ></path>
            </svg>
            Log in with Google<div></div>
          </button>
        </div>
      </div>
    </div>
  );
}
