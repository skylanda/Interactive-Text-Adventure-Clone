import { jest } from "@jest/globals";

export const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
  forward: jest.fn(),
  refresh: jest.fn(),
  prefetch: jest.fn(),
  pathname: "/",
  route: "/",
  asPath: "/",
  query: {},
  events: {
    on: jest.fn(),
    off: jest.fn(),
    emit: jest.fn(),
  },
};

export const resetRouterMocks = () => {
  Object.values(mockRouter).forEach((mock) => {
    if (typeof mock === "function") {
      mock.mockReset();
    }
  });
};

// Mock next/navigation
jest.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
  usePathname: () => mockRouter.pathname,
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
  redirect: jest.fn(),
}));

// Mock next/router for compatibility
jest.mock("next/router", () => ({
  useRouter: () => mockRouter,
}));
