import "@testing-library/jest-dom";
import { mockRouter } from "./router-mock";
import * as React from "react";

// Mock Radix UI Dialog
jest.mock("@radix-ui/react-dialog", () => {
  const createComponent = (name: string) => {
    const Component = ({ children }: { children: React.ReactNode }) =>
      React.createElement("div", { "data-testid": `dialog-${name}` }, children);
    Component.displayName = `Dialog.${name}`;
    return Component;
  };

  return {
    Root: createComponent("root"),
    Trigger: createComponent("trigger"),
    Portal: createComponent("portal"),
    Overlay: createComponent("overlay"),
    Content: createComponent("content"),
    Title: createComponent("title"),
    Description: createComponent("description"),
    Close: createComponent("close"),
  };
});

// Mock next/navigation
jest.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

// Mock Firebase auth
jest.mock("firebase/auth", () => ({
  ...jest.requireActual("firebase/auth"),
  createUserWithEmailAndPassword: jest.fn(),
  getAuth: jest.fn(() => ({
    currentUser: { uid: "test-uid", email: "test@example.com" },
  })),
  updateProfile: jest.fn(),
}));

// Mock Firebase config and database
jest.mock("@/firebase", () => {
  const mockDb = {
    ref: jest.fn().mockImplementation(() => ({
      get: jest.fn().mockResolvedValue({
        exists: () => true,
        val: () => ({
          1: {
            id: "1",
            scene: 1,
            audio: "/test.mp3",
            transcription: "Test scene",
          },
        }),
      }),
      set: jest.fn().mockResolvedValue(undefined),
      on: jest.fn().mockImplementation((event, callback) => {
        callback({
          val: () => ({
            1: {
              id: "1",
              scene: 1,
              audio: "/test.mp3",
              transcription: "Test scene",
            },
          }),
        });
        return () => {};
      }),
      off: jest.fn(),
    })),
  };

  return {
    database: mockDb,
    auth: {
      currentUser: { uid: "test-uid", email: "test@example.com" },
    },
  };
});
