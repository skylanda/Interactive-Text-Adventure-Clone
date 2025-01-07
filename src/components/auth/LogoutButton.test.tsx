import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LogoutButton } from "./LogoutButton";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/firebase";

// Mock Firebase auth
jest.mock("firebase/auth", () => ({
  signOut: jest.fn(),
}));

// Mock Firebase auth object
jest.mock("@/firebase", () => ({
  auth: {
    currentUser: null,
  },
}));

// Mock Next.js router
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

describe("LogoutButton", () => {
  const mockRouter = {
    push: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
  });

  it("renders logout button", () => {
    render(<LogoutButton />);
    expect(screen.getByRole("button", { name: /logout/i })).toBeInTheDocument();
  });

  it("shows error and redirects when user is not logged in", async () => {
    // Mock user not logged in
    (auth.currentUser as any) = null;

    render(<LogoutButton />);

    // Click the logout button
    fireEvent.click(screen.getByRole("button", { name: /logout/i }));

    // Check if error message is shown
    expect(screen.getByText("You must be logged in first")).toBeInTheDocument();

    // Check if router.push was called with logout message path and error reason
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/logout-message?reason=error",
    );

    // Verify signOut was not called
    expect(signOut).not.toHaveBeenCalled();
  });

  it("calls signOut and redirects to logout message page when user is logged in", async () => {
    // Mock user logged in
    (auth.currentUser as any) = { uid: "test-uid" };

    // Mock successful signOut
    (signOut as jest.Mock).mockResolvedValueOnce();

    render(<LogoutButton />);

    // Click the logout button
    fireEvent.click(screen.getByRole("button", { name: /logout/i }));

    // Wait for signOut to be called
    await waitFor(() => {
      expect(signOut).toHaveBeenCalled();
    });

    // Check if router.push was called with logout message path
    expect(mockRouter.push).toHaveBeenCalledWith("/logout-message");
  });

  it("handles signOut error gracefully", async () => {
    // Mock user logged in
    (auth.currentUser as any) = { uid: "test-uid" };

    // Mock console.error to prevent error output in tests
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();

    // Mock failed signOut
    const mockError = new Error("Failed to sign out");
    (signOut as jest.Mock).mockRejectedValueOnce(mockError);

    render(<LogoutButton />);

    // Click the logout button
    fireEvent.click(screen.getByRole("button", { name: /logout/i }));

    // Wait for error message to be shown
    await waitFor(() => {
      expect(
        screen.getByText("An error occurred while logging out"),
      ).toBeInTheDocument();
    });

    // Check that error was logged
    expect(consoleSpy).toHaveBeenCalledWith("Error logging out:", mockError);

    // Cleanup
    consoleSpy.mockRestore();
  });

  it("clears error message after timeout", async () => {
    // Mock user not logged in
    (auth.currentUser as any) = null;

    // Mock setTimeout
    jest.useFakeTimers();

    render(<LogoutButton />);

    // Click the logout button
    fireEvent.click(screen.getByRole("button", { name: /logout/i }));

    // Check if error message is shown
    expect(screen.getByText("You must be logged in first")).toBeInTheDocument();

    // Fast-forward timeout
    jest.advanceTimersByTime(3000);

    // Check if error message is removed
    await waitFor(() => {
      expect(
        screen.queryByText("You must be logged in first"),
      ).not.toBeInTheDocument();
    });

    // Cleanup
    jest.useRealTimers();
  });
});
