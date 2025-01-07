import { createContext } from "react";

export const mockAuthContext = {
  user: { uid: "test-uid", email: "test@example.com" },
  loading: false,
  isAuthenticated: true,
  signIn: jest.fn(),
  signOut: jest.fn(),
  signUp: jest.fn(),
};

export const AuthContext = createContext(mockAuthContext);

// Mock the useAuth hook
export const useAuth = () => mockAuthContext;
