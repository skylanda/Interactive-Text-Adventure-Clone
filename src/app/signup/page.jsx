// Enable the "use client" directive to make this file a client-side component.
// This ensures that the component supports interactivity, like event handlers.
"use client";

import React from "react";
import SignUp from "../../components/auth/SignUp";

export default function Page() {
  return (
    <div className="min-h-screen p-8 text-white">
      {/* <h1>Sign Up Page</h1> */}
      <SignUp />
    </div>
  );
}
