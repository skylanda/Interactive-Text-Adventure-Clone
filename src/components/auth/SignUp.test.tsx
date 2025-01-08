// import React from "react";
// import { render, screen, fireEvent, waitFor } from "@testing-library/react";
// import userEvent from "@testing-library/user-event";
// import SignUp from "./SignUp";
// import {
//   createUserWithEmailAndPassword,
//   updateProfile,
//   sendEmailVerification,
//   Auth,
//   UserCredential,
//   User,
// } from "firebase/auth";
// import { auth } from "../../firebase";
// import { useRouter } from "next/navigation";

// // Mock Firebase and Next.js modules
// jest.mock("../../firebase", () => ({
//   auth: {},
// }));

// jest.mock("firebase/auth", () => ({
//   createUserWithEmailAndPassword: jest.fn(),
//   updateProfile: jest.fn(),
//   sendEmailVerification: jest.fn(),
// }));

// // Mock router with proper type
// const mockRouter = {
//   push: jest.fn(),
// } as const;

// jest.mock("next/navigation", () => ({
//   useRouter: jest.fn(() => mockRouter),
// }));

// // Type assertions for mocked functions
// const mockedCreateUser = createUserWithEmailAndPassword as jest.MockedFunction<
//   typeof createUserWithEmailAndPassword
// >;
// const mockedUpdateProfile = updateProfile as jest.MockedFunction<
//   typeof updateProfile
// >;
// const mockedSendVerification = sendEmailVerification as jest.MockedFunction<
//   typeof sendEmailVerification
// >;
// const mockedUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;

// describe("SignUp Component", () => {
//   beforeEach(() => {
//     jest.clearAllMocks();
//   });

//   const fillForm = async (
//     username = "testuser",
//     email = "test@example.com",
//     password = "password123",
//     confirmPassword = "password123",
//     dateOfBirth = "2000-01-01",
//   ) => {
//     await userEvent.type(
//       screen.getByPlaceholderText(/enter your username/i),
//       username,
//     );
//     await userEvent.type(
//       screen.getByPlaceholderText(/enter your email/i),
//       email,
//     );
//     await userEvent.type(
//       screen.getByPlaceholderText(/^enter your password$/i),
//       password,
//     );
//     await userEvent.type(
//       screen.getByPlaceholderText(/confirm your password/i),
//       confirmPassword,
//     );
//     const dateInput = screen.getByPlaceholderText(/date of birth/i);
//     await userEvent.type(dateInput, dateOfBirth);
//   };

//   it("shows loading state during submission", async () => {
//     const mockUserCredential = {
//       user: {
//         email: "test@example.com",
//       },
//     };

//     mockedCreateUser.mockResolvedValueOnce(
//       mockUserCredential as UserCredential,
//     );
//     mockedUpdateProfile.mockResolvedValueOnce();
//     mockedSendVerification.mockResolvedValueOnce();

//     render(<SignUp />);
//     await fillForm();

//     const submitButton = screen.getByRole("button", { name: /sign up/i });
//     fireEvent.click(submitButton);

//     // Wait for the button text to change and check disabled state
//     await waitFor(() => {
//       const loadingButton = screen.getByRole("button", {
//         name: /creating account/i,
//       });
//       expect(loadingButton).toBeInTheDocument();
//       expect(loadingButton).toBeDisabled();
//     });

//     // Check if inputs are disabled during submission
//     expect(screen.getByPlaceholderText(/enter your username/i)).toBeDisabled();
//     expect(screen.getByPlaceholderText(/enter your email/i)).toBeDisabled();
//     expect(
//       screen.getByPlaceholderText(/^enter your password$/i),
//     ).toBeDisabled();
//     expect(
//       screen.getByPlaceholderText(/confirm your password/i),
//     ).toBeDisabled();
//     expect(screen.getByPlaceholderText(/date of birth/i)).toBeDisabled();
//   });
// });
