/// <reference types="cypress" />

describe("Testing Home Page", () => {
  it("Given a user When they visit the home page Then the page should render successfully", () => {
    cy.visit("/");
  });
});
