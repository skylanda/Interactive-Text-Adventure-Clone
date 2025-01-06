import "@testing-library/jest-dom";
import { mockRouter } from "./router-mock";

// Mock next/navigation
jest.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

// Mock Firebase auth
jest.mock("firebase/auth", () => {
  const auth = {
    currentUser: null,
  };

  return {
    getAuth: jest.fn(() => auth),
    onAuthStateChanged: jest.fn((auth, callback) => {
      callback(null);
      return () => {};
    }),
    signInWithEmailAndPassword: jest.fn(() =>
      Promise.resolve({
        user: { email: "test@example.com" },
      }),
    ),
    createUserWithEmailAndPassword: jest.fn(() =>
      Promise.resolve({
        user: { email: "test@example.com" },
      }),
    ),
    signOut: jest.fn(() => Promise.resolve()),
    updateProfile: jest.fn(() => Promise.resolve()),
  };
});

// Mock Firebase config
jest.mock("@/firebase", () => ({
  auth: {},
  db: {},
}));
