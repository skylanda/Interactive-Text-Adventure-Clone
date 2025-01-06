import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export const mockRouter: AppRouterInstance = {
  back: jest.fn(),
  forward: jest.fn(),
  push: jest.fn(),
  replace: jest.fn(),
  refresh: jest.fn(),
  prefetch: jest.fn(),
  pathname: "/",
  route: "/",
  asPath: "/",
  query: {},
  isReady: true,
  isFallback: false,
  events: {
    on: jest.fn(),
    off: jest.fn(),
    emit: jest.fn(),
  },
};

// Export a function to reset all mocks
export const resetRouterMocks = () => {
  Object.keys(mockRouter).forEach((key) => {
    if (typeof mockRouter[key] === "function") {
      (mockRouter[key] as jest.Mock).mockClear();
    }
  });
};
