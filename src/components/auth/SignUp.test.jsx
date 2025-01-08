import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SignUp from "./SignUp";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
} from "firebase/auth";
import { auth } from "../../firebase";
import { useRouter } from "next/navigation";

// Mock Firebase and Next.js modules
jest.mock("../../firebase", () => ({
  auth: {},
}));

jest.mock("firebase/auth", () => ({
  createUserWithEmailAndPassword: jest.fn(),
  updateProfile: jest.fn(),
  sendEmailVerification: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

describe("SignUp Component", () => {
  const mockRouter = {
    push: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useRouter.mockReturnValue(mockRouter);
  });

  const fillForm = async (
    username = "testuser",
    email = "test@example.com",
    password = "password123",
    confirmPassword = "password123",
    dateOfBirth = "2000-01-01",
  ) => {
    await userEvent.type(
      screen.getByPlaceholderText(/enter your username/i),
      username,
    );
    await userEvent.type(
      screen.getByPlaceholderText(/enter your email/i),
      email,
    );
    await userEvent.type(
      screen.getByPlaceholderText(/^enter your password$/i),
      password,
    );
    await userEvent.type(
      screen.getByPlaceholderText(/confirm your password/i),
      confirmPassword,
    );
    const dateInput = screen.getByPlaceholderText(/date of birth/i);
    await userEvent.type(dateInput, dateOfBirth);
  };

  it("renders signup form correctly", () => {
    render(<SignUp />);

    // Use heading role to specifically find the title
    expect(
      screen.getByRole("heading", { name: "Sign Up" }),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/enter your username/i),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/enter your email/i),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/^enter your password$/i),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/confirm your password/i),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/date of birth/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign up/i }),
    ).toBeInTheDocument();
  });

  it("handles successful signup with email verification", async () => {
    const mockUserCredential = {
      user: {
        email: "test@example.com",
      },
    };

    createUserWithEmailAndPassword.mockResolvedValueOnce(mockUserCredential);
    updateProfile.mockResolvedValueOnce();
    sendEmailVerification.mockResolvedValueOnce();

    render(<SignUp />);
    await fillForm();

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(
        auth,
        "test@example.com",
        "password123",
      );
      expect(updateProfile).toHaveBeenCalled();
      expect(sendEmailVerification).toHaveBeenCalled();
      expect(
        screen.getByText(/account created successfully/i),
      ).toBeInTheDocument();
      expect(
        screen.getByText(/verification email has been sent/i),
      ).toBeInTheDocument();
    });

    // Check if router.push is called after timeout
    await waitFor(
      () => {
        expect(mockRouter.push).toHaveBeenCalledWith("/");
      },
      { timeout: 2500 },
    );
  });

  it("shows error for password mismatch", async () => {
    render(<SignUp />);
    await fillForm(
      "testuser",
      "test@example.com",
      "password123",
      "differentpassword",
    );

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });
  });

  it("handles email already in use error", async () => {
    createUserWithEmailAndPassword.mockRejectedValueOnce({
      code: "auth/email-already-in-use",
    });

    render(<SignUp />);
    await fillForm();

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/email is already registered/i),
      ).toBeInTheDocument();
    });
  });

  it("handles weak password error", async () => {
    createUserWithEmailAndPassword.mockRejectedValueOnce({
      code: "auth/weak-password",
    });

    render(<SignUp />);
    await fillForm();

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/choose a stronger password/i),
      ).toBeInTheDocument();
    });
  });

  it("handles email verification failure gracefully", async () => {
    const mockUserCredential = {
      user: {
        email: "test@example.com",
      },
    };

    createUserWithEmailAndPassword.mockResolvedValueOnce(mockUserCredential);
    updateProfile.mockResolvedValueOnce();
    sendEmailVerification.mockRejectedValueOnce(
      new Error("Verification failed"),
    );

    render(<SignUp />);
    await fillForm();

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    // Should still show success message even if verification email fails
    await waitFor(() => {
      expect(
        screen.getByText(/account created successfully/i),
      ).toBeInTheDocument();
    });
  });

  it("disables form during submission", async () => {
    const mockUserCredential = {
      user: {
        email: "test@example.com",
      },
    };

    createUserWithEmailAndPassword.mockResolvedValueOnce(mockUserCredential);
    updateProfile.mockResolvedValueOnce();
    sendEmailVerification.mockResolvedValueOnce();

    render(<SignUp />);
    await fillForm();

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    // Check if inputs and button are disabled during submission
    expect(screen.getByPlaceholderText(/enter your username/i)).toBeDisabled();
    expect(screen.getByPlaceholderText(/enter your email/i)).toBeDisabled();
    expect(
      screen.getByPlaceholderText(/^enter your password$/i),
    ).toBeDisabled();
    expect(
      screen.getByPlaceholderText(/confirm your password/i),
    ).toBeDisabled();
    expect(screen.getByPlaceholderText(/date of birth/i)).toBeDisabled();

    // Wait for the button text to change
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /creating account/i }),
      ).toBeInTheDocument();
    });
  });
});
