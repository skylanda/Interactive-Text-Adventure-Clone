import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

// This is a temporary test, to be replaced with actual tests once the page is populated properly
describe("Testing Home Page", () => {
  it("Given I visit the Home page When the page loads Then I should see the home page title", () => {
    render(<HomePage />);
    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });
});
