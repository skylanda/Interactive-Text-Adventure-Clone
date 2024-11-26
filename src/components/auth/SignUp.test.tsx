import { render, screen, fireEvent, waitFor } from "@testing-library/react"; // Import testing utilities from React Testing Library.
import userEvent from "@testing-library/user-event"; // Import for simulating user events.
import SignUp from "@/components/auth/SignUp"; // Import the SignUp component to be tested.
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"; // Import Firebase auth functions for mocking and testing.

// Mock the Firebase auth module to simulate its behavior during testing.
jest.mock("firebase/auth", () => ({
  createUserWithEmailAndPassword: jest.fn(), // Mock createUserWithEmailAndPassword as a jest function.
  updateProfile: jest.fn(), // Mock updateProfile as a jest function.
}));

// Mock the Firebase auth object to prevent real interactions during tests.
jest.mock("@/firebase", () => ({
  auth: {}, // Provide a dummy auth object.
}));

// Mock the Next.js Link component to simplify testing (renders children directly).
jest.mock("next/link", () => {
  return ({ children }) => children; // Mocked Link component returns its children directly.
});

// Test suite for the SignUp component
describe("SignUp Component", () => {
  // Clear all mocked functions before each test to ensure clean state.
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test that the signup form renders correctly.
  test("renders signup form", () => {
    render(<SignUp />); // Render the SignUp component.

    // Check that all input fields and the sign-up button are present in the document.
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

  // Test that an error message is displayed when passwords do not match.
  test("shows error when passwords do not match", async () => {
    render(<SignUp />); // Render the SignUp component.

    // Simulate typing different values into the password and confirm password fields.
    await userEvent.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123",
    );
    await userEvent.type(
      screen.getByPlaceholderText("Confirm your password"),
      "password456",
    );

    // Simulate form submission.
    fireEvent.submit(screen.getByRole("button", { name: /sign up/i }));

    // Check that the error message is displayed.
    expect(screen.getByText("Passwords do not match!")).toBeInTheDocument();
  });

  // Test that createUserWithEmailAndPassword is called with correct arguments when the form is submitted.
  test("calls createUserWithEmailAndPassword when form is submitted with matching passwords", async () => {
    // Mock a resolved value for createUserWithEmailAndPassword.
    const mockUserCredential = {
      user: { displayName: null },
    };
    (createUserWithEmailAndPassword as jest.Mock).mockResolvedValueOnce(
      mockUserCredential,
    );
    (updateProfile as jest.Mock).mockResolvedValueOnce();

    render(<SignUp />); // Render the SignUp component.

    // Simulate typing valid input values into all form fields.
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

    // Simulate form submission.
    fireEvent.submit(screen.getByRole("button", { name: /sign up/i }));

    // Wait for the createUserWithEmailAndPassword function to be called with the correct arguments.
    await waitFor(() => {
      expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(
        expect.anything(), // Auth object.
        "test@example.com", // Email.
        "password123", // Password.
      );
    });
  });

  // Test that an error message from Firebase is displayed correctly.
  test("handles firebase error", async () => {
    // Mock a rejected promise with a specific error message.
    const errorMessage = "Firebase error message";
    (createUserWithEmailAndPassword as jest.Mock).mockRejectedValueOnce(
      new Error(errorMessage),
    );

    render(<SignUp />); // Render the SignUp component.

    // Simulate typing valid input values into all form fields.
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

    // Simulate form submission.
    fireEvent.submit(screen.getByRole("button", { name: /sign up/i }));

    // Wait for the error message to be displayed.
    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  // Test that form field values update correctly when typing.
  test("updates form fields when typing", async () => {
    render(<SignUp />); // Render the SignUp component.

    // Simulate typing into the username field and verify the value updates.
    const usernameInput = screen.getByPlaceholderText("Enter your username");
    await userEvent.type(usernameInput, "testuser");
    expect(usernameInput).toHaveValue("testuser");

    // Simulate typing into the email field and verify the value updates.
    const emailInput = screen.getByPlaceholderText("Enter your email");
    await userEvent.type(emailInput, "test@example.com");
    expect(emailInput).toHaveValue("test@example.com");
  });
});
