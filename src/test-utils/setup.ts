import "@testing-library/jest-dom";
import { mockAuthContext } from "./mock-auth-context";

// Mock the auth context module
jest.mock("@/context/AuthContext", () => ({
  useAuth: () => mockAuthContext,
  AuthContext: {
    Provider: ({ children }) => children,
  },
}));

// Mock window.matchMedia
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

const mockSpeechRecognition = {
  start: jest.fn(),
  stop: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  continuous: false,
  interimResults: false,
  lang: "en-US",
  onresult: null,
  onerror: null,
};

global.SpeechRecognition = jest
  .fn()
  .mockImplementation(() => mockSpeechRecognition);
global.webkitSpeechRecognition = global.SpeechRecognition;

beforeAll(() => {
  // Mock scrollIntoView
  Element.prototype.scrollIntoView = jest.fn();
});

// Export for use in individual tests
export { mockSpeechRecognition };
