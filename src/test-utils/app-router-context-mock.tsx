import { createContext } from "react";

const defaultRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  refresh: jest.fn(),
  prefetch: jest.fn(),
  back: jest.fn(),
  forward: jest.fn(),
  pathname: "/",
};

export const AppRouterContext = createContext(defaultRouter);

export const AppRouterProvider = ({ children }) => (
  <AppRouterContext.Provider value={defaultRouter}>
    {children}
  </AppRouterContext.Provider>
);
