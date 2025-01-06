import { ReactNode, createContext } from "react";

// Create a mock auth context with the same shape as your real AuthContext
export const MockAuthContext = createContext({
  user: null,
  loading: false,
  isAuthenticated: false,
  login: async () => {},
  logout: async () => {},
  signup: async () => {},
  resetPassword: async () => {},
  updateUserProfile: async () => {},
  setLoading: () => {},
  setUser: () => {},
});

export const MockAuthProvider = ({ children }: { children: ReactNode }) => {
  const mockAuthValue = {
    user: null,
    loading: false,
    isAuthenticated: false,
    login: jest.fn(() => Promise.resolve()),
    logout: jest.fn(() => Promise.resolve()),
    signup: jest.fn(() => Promise.resolve()),
    resetPassword: jest.fn(() => Promise.resolve()),
    updateUserProfile: jest.fn(() => Promise.resolve()),
    setLoading: jest.fn(),
    setUser: jest.fn(),
  };

  return (
    <MockAuthContext.Provider value={mockAuthValue}>
      {children}
    </MockAuthContext.Provider>
  );
};
