/// <reference types="@testing-library/jest-dom" />

declare namespace jest {
  interface Matchers<R> {
    toBeInTheDocument(): R;
    toHaveTextContent(text: string | RegExp): R;
    toHaveAttribute(attr: string, value?: string): R;
    toBe(expected: any): R;
    toBeGreaterThan(n: number): R;
    toHaveBeenCalledWith(...args: any[]): R;
    toHaveBeenCalled(): R;
    toHaveValue(value: string | string[] | number | null): R;
    not: Matchers<R>;
  }
}
