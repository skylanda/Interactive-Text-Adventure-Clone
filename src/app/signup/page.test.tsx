import { render, screen } from "@testing-library/react";
import Page from "./page";

// Mock the SignUp component
jest.mock("@/components/auth/SignUp", () => {
  return function MockSignUp() {
    return <div data-testid="mock-signup">Mock SignUp Component</div>;
  };
});

describe("SignUp Page", () => {
  it("renders the signup page with title and SignUp component", () => {
    render(<Page />);

    expect(screen.getByText("Sign Up Page")).toBeInTheDocument();
    expect(screen.getByTestId("mock-signup")).toBeInTheDocument();
  });
});
