import { signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const handleLogout = async () => {
    try {
      // Check if user is logged in
      if (!auth.currentUser) {
        setError("You must be logged in first");
        // Clear error message after 3 seconds
        setTimeout(() => setError(null), 3000);
        router.push("/logout-message?reason=error");
        return;
      }

      await signOut(auth);
      // Redirect to logout message page
      router.push("/logout-message");
    } catch (error) {
      console.error("Error logging out:", error);
      setError("An error occurred while logging out");
      // Clear error message after 3 seconds
      setTimeout(() => setError(null), 3000);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleLogout}
        className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:hover:bg-red-800"
      >
        Logout
      </button>
      {error && (
        <div className="absolute right-0 top-full mt-2 w-48 rounded-md bg-red-500 p-2 text-xs text-white shadow-lg">
          {error}
        </div>
      )}
    </div>
  );
}
