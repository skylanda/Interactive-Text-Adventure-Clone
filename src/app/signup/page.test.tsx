import { render, screen } from "@testing-library/react";
import Page from "./page";

// Mock the SignUp component
jest.mock("@/components/auth/SignUp", () => {
  return function MockSignUp() {
    return <div data-testid="mock-signup">Mock SignUp Component</div>;
  };
});

describe("SignUp Page", () => {
  it("renders the signup component", () => {
    render(<Page />);

    // Only verify that the SignUp component is rendered
    expect(screen.getByTestId("mock-signup")).toBeInTheDocument();
  });
});
