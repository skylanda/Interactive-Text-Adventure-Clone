import "@testing-library/jest-dom";

declare global {
  namespace jest {
    interface Matchers<R> {
      toBeInTheDocument(): R;
      toHaveAttribute(attr: string, value?: string): R;
      toHaveTextContent(text: string | RegExp): R;
      toBe(expected: any): R;
      toHaveClass(className: string): R;
      toBeVisible(): R;
      toBeNull(): R;
      toBeDefined(): R;
      toBeUndefined(): R;
      toBeTruthy(): R;
      toBeFalsy(): R;
      toBeGreaterThan(n: number): R;
      toBeLessThan(n: number): R;
      toBeGreaterThanOrEqual(n: number): R;
      toBeLessThanOrEqual(n: number): R;
      toContain(item: any): R;
      toHaveLength(length: number): R;
      toMatch(regexpOrString: string | RegExp): R;
      toMatchObject(object: {}): R;
      toStrictEqual(value: any): R;
      toContainElement(element: HTMLElement | null): R;
      toBeEmpty(): R;
      toBeEmptyDOMElement(): R;
      toHaveValue(value?: string | string[] | number | null): R;
      toBeRequired(): R;
      toBeDisabled(): R;
      toBeEnabled(): R;
      toBeInvalid(): R;
      toBeValid(): R;
      toHaveFocus(): R;
      toHaveStyle(css: string | {}): R;
      toHaveDisplayValue(value: string | RegExp | Array<string | RegExp>): R;
    }
  }
}
