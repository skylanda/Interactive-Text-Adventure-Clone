import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ResetPassword from "./ResetPassword";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase";

// Mock Firebase auth
jest.mock("../../firebase", () => ({
  auth: {},
}));

jest.mock("firebase/auth", () => ({
  sendPasswordResetEmail: jest.fn(),
}));

describe("ResetPassword Component", () => {
  beforeEach(() => {
    // Clear mocks before each test
    jest.clearAllMocks();
  });

  it("renders reset password form", () => {
    render(<ResetPassword />);

    expect(screen.getByText("Reset Password")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email address")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /send reset link/i }),
    ).toBeInTheDocument();
  });

  it("validates empty email", async () => {
    render(<ResetPassword />);

    const form = screen.getByRole("form");
    fireEvent.submit(form);

    await waitFor(() => {
      expect(
        screen.getByText("Please enter your email address"),
      ).toBeInTheDocument();
    });
  });

  it("validates invalid email format", async () => {
    render(<ResetPassword />);

    const emailInput = screen.getByPlaceholderText("Email address");
    await userEvent.type(emailInput, "invalid-email");

    const form = screen.getByRole("form");
    fireEvent.submit(form);

    await waitFor(() => {
      expect(
        screen.getByText("Please enter a valid email address"),
      ).toBeInTheDocument();
    });
  });

  it("handles successful password reset request", async () => {
    (sendPasswordResetEmail as jest.Mock).mockResolvedValueOnce(undefined);

    render(<ResetPassword />);

    const emailInput = screen.getByPlaceholderText("Email address");
    await userEvent.type(emailInput, "test@example.com");

    const form = screen.getByRole("form");
    fireEvent.submit(form);

    expect(
      await screen.findByText(
        /Password reset link has been sent to your email/i,
      ),
    ).toBeInTheDocument();
    expect(emailInput).toHaveValue("");
    expect(sendPasswordResetEmail).toHaveBeenCalledWith(
      auth,
      "test@example.com",
      expect.any(Object),
    );
  });

  it("handles user not found error", async () => {
    (sendPasswordResetEmail as jest.Mock).mockRejectedValueOnce({
      code: "auth/user-not-found",
    });

    render(<ResetPassword />);

    const emailInput = screen.getByPlaceholderText("Email address");
    await userEvent.type(emailInput, "nonexistent@example.com");

    const form = screen.getByRole("form");
    fireEvent.submit(form);

    expect(
      await screen.findByText("No account found with this email address"),
    ).toBeInTheDocument();
  });

  it("handles network error", async () => {
    (sendPasswordResetEmail as jest.Mock).mockRejectedValueOnce({
      code: "auth/network-request-failed",
    });

    render(<ResetPassword />);

    const emailInput = screen.getByPlaceholderText("Email address");
    await userEvent.type(emailInput, "test@example.com");

    const form = screen.getByRole("form");
    fireEvent.submit(form);

    expect(await screen.findByText(/Network error/i)).toBeInTheDocument();
  });

  it("shows loading state during submission", async () => {
    (sendPasswordResetEmail as jest.Mock).mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 100)),
    );

    render(<ResetPassword />);

    const emailInput = screen.getByPlaceholderText("Email address");
    await userEvent.type(emailInput, "test@example.com");

    const form = screen.getByRole("form");
    fireEvent.submit(form);

    expect(screen.getByText("Sending...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sending..." })).toBeDisabled();
    expect(emailInput).toBeDisabled();

    await waitFor(() => {
      expect(screen.getByText(/send reset link/i)).toBeInTheDocument();
    });
  });
});
