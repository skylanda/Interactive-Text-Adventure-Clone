import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    supportFile: false,
    specPattern: "__test__/**/*.cy.{js,jsx,ts,tsx}",
    experimentalRunAllSpecs: true,
  },
});
