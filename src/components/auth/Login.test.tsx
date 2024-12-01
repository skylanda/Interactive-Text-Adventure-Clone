import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "./Login";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";

// Mock next/navigation to control routing in tests
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

// Mock Firebase authentication to prevent actual auth calls
jest.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: jest.fn(),
}));

// Mock Firebase configuration to provide a dummy auth object
jest.mock("@/firebase", () => ({
  auth: {},
}));

// Mock Next.js Link component to simplify rendering
jest.mock("next/link", () => {
  return ({ children }) => children;
});

describe("Login Component", () => {
  // Setup mock router for testing navigation
  const mockRouter = {
    push: jest.fn(),
  };

  // Reset all mocks before each test to ensure clean state
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
  });

  // Test 1: Verify basic form rendering
  test("renders login form", () => {
    render(<Login />);
    // Check if all essential form elements are present
    expect(screen.getByPlaceholderText("Email address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign in/i }),
    ).toBeInTheDocument();
  });

  // Test 2: Verify email validation
  test("validates email format", async () => {
    render(<Login />);
    // Simulate typing an invalid email and a valid password
    const emailInput = screen.getByPlaceholderText("Email address");
    const passwordInput = screen.getByPlaceholderText("Password");

    await userEvent.type(emailInput, "invalid-email");
    await userEvent.type(passwordInput, "password123");

    // Submit form and check for validation message
    fireEvent.submit(screen.getByRole("button", { name: /sign in/i }));
    expect(
      screen.getByText("Please enter a valid email address"),
    ).toBeInTheDocument();
  });

  // Test 3: Verify password length validation
  test("validates password length", async () => {
    render(<Login />);
    // Simulate typing valid email but short password
    const emailInput = screen.getByPlaceholderText("Email address");
    const passwordInput = screen.getByPlaceholderText("Password");

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "12345");

    // Submit form and check for validation message
    fireEvent.submit(screen.getByRole("button", { name: /sign in/i }));
    expect(
      screen.getByText("Password must be at least 6 characters long"),
    ).toBeInTheDocument();
  });

  // Test 4: Verify empty form validation
  test("handles empty form submission", async () => {
    render(<Login />);
    // Submit empty form and check for validation message
    fireEvent.submit(screen.getByRole("button", { name: /sign in/i }));
    expect(screen.getByText("Please fill in all fields")).toBeInTheDocument();
  });

  // Test 5: Verify successful login flow
  test("handles successful login", async () => {
    // Mock successful authentication
    (signInWithEmailAndPassword as jest.Mock).mockResolvedValueOnce({});
    render(<Login />);

    // Fill in form with valid credentials
    await userEvent.type(
      screen.getByPlaceholderText("Email address"),
      "test@example.com",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Password"),
      "password123",
    );

    // Submit form and verify success message and navigation
    fireEvent.submit(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(
        screen.getByText("Successfully logged in! Redirecting..."),
      ).toBeInTheDocument();
    });

    // Verify navigation after successful login
    await waitFor(
      () => {
        expect(mockRouter.push).toHaveBeenCalledWith("/");
      },
      { timeout: 2000 }, // Allow time for redirect
    );
  });

  // Test 6: Verify Firebase error handling
  test("handles firebase authentication errors", async () => {
    // Mock Firebase authentication error
    const errorMessage = "auth/user-not-found";
    (signInWithEmailAndPassword as jest.Mock).mockRejectedValueOnce({
      code: errorMessage,
    });

    render(<Login />);

    // Fill in form with credentials that will trigger error
    await userEvent.type(
      screen.getByPlaceholderText("Email address"),
      "test@example.com",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Password"),
      "password123",
    );

    // Submit form and verify error message
    fireEvent.submit(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(
        screen.getByText(
          "No account found with this email address. Please check your email or sign up.",
        ),
      ).toBeInTheDocument();
    });
  });

  // Test 7: Verify form input functionality
  test("updates form fields when typing", async () => {
    render(<Login />);

    // Test that input fields update correctly
    const emailInput = screen.getByPlaceholderText("Email address");
    const passwordInput = screen.getByPlaceholderText("Password");

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    // Verify input values are updated
    expect(emailInput).toHaveValue("test@example.com");
    expect(passwordInput).toHaveValue("password123");
  });
});
