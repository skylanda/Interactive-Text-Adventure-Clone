// Enable the "use client" directive to make this file a client-side component.
// This ensures that the component supports interactivity, like event handlers.
"use client";

import React from "react"; // Import React to define and use React components.
import SignUp from "../../components/auth/SignUp"; // Import the SignUp component from the specified directory.

export default function Page() {
  return (
    // Render a full-height container with padding and white text color.
    <div className="min-h-screen p-8 text-white">
      {/* Render the SignUp component */}
      <SignUp />
    </div>
  );
}
