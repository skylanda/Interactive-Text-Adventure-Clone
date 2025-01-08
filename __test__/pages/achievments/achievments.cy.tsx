describe("Testing Achievments Page", () => {
  it("Given a user When they visit the achievments page Then the page should render successfully", () => {
    cy.visit("/achievements");
  });
});
