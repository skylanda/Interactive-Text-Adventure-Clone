import { render, screen } from "@testing-library/react"; // Import testing utilities for rendering and querying DOM elements.
import Page from "./page"; // Import the Page component to test.

// Mock the SignUp component
jest.mock("@/components/auth/SignUp", () => {
  // Replace the actual SignUp component with a mock implementation for isolated testing.
  return function MockSignUp() {
    return <div data-testid="mock-signup">Mock SignUp Component</div>; // Mocked component with a test identifier for easy querying.
  };
});

// Group tests related to the SignUp Page component
describe("SignUp Page", () => {
  // Test case: Ensures the SignUp Page renders correctly with its expected elements
  it("renders the signup page with title and SignUp component", () => {
    // Render the Page component in the testing environment
    render(<Page />);

    // Check if the title text "Sign Up Page" is present in the document
    expect(screen.getByText("Sign Up Page")).toBeInTheDocument();
    // Verify that the mocked SignUp component is rendered
    expect(screen.getByTestId("mock-signup")).toBeInTheDocument();
  });
});
