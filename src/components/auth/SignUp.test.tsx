import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SignUp from "@/components/auth/SignUp";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

// Mock the firebase modules
jest.mock("firebase/auth", () => ({
  createUserWithEmailAndPassword: jest.fn(),
  updateProfile: jest.fn(),
}));

// Mock the auth object
jest.mock("@/firebase", () => ({
  auth: {},
}));

// Mock Next.js Link component
jest.mock("next/link", () => {
  return ({ children }) => children;
});

describe("SignUp Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders signup form", () => {
    render(<SignUp />);

    expect(
      screen.getByPlaceholderText("Enter your username"),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Enter your password"),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Confirm your password"),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Date of Birth")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign up/i }),
    ).toBeInTheDocument();
  });

  test("shows error when passwords do not match", async () => {
    render(<SignUp />);

    await userEvent.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Confirm your password"),
      "password456",
    );

    fireEvent.submit(screen.getByRole("button", { name: /sign up/i }));

    expect(screen.getByText("Passwords do not match!")).toBeInTheDocument();
  });

  test("calls createUserWithEmailAndPassword when form is submitted with matching passwords", async () => {
    const mockUserCredential = {
      user: { displayName: null },
    };
    (createUserWithEmailAndPassword as jest.Mock).mockResolvedValueOnce(
      mockUserCredential,
    );
    (updateProfile as jest.Mock).mockResolvedValueOnce();

    render(<SignUp />);

    await userEvent.type(
      screen.getByPlaceholderText("Enter your username"),
      "testuser",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Enter your email"),
      "test@example.com",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Confirm your password"),
      "password123",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Date of Birth"),
      "2000-01-01",
    );

    fireEvent.submit(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(),
        "test@example.com",
        "password123",
      );
    });
  });

  test("handles firebase error", async () => {
    const errorMessage = "Firebase error message";
    (createUserWithEmailAndPassword as jest.Mock).mockRejectedValueOnce(
      new Error(errorMessage),
    );

    render(<SignUp />);

    await userEvent.type(
      screen.getByPlaceholderText("Enter your username"),
      "testuser",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Enter your email"),
      "test@example.com",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Confirm your password"),
      "password123",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Date of Birth"),
      "2000-01-01",
    );

    fireEvent.submit(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  test("updates form fields when typing", async () => {
    render(<SignUp />);

    const usernameInput = screen.getByPlaceholderText("Enter your username");
    await userEvent.type(usernameInput, "testuser");
    expect(usernameInput).toHaveValue("testuser");

    const emailInput = screen.getByPlaceholderText("Enter your email");
    await userEvent.type(emailInput, "test@example.com");
    expect(emailInput).toHaveValue("test@example.com");
  });
});
