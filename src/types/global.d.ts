interface Window {
  SpeechRecognition: typeof SpeechRecognition;
  webkitSpeechRecognition: typeof SpeechRecognition;
}

interface SpeechRecognitionEvent extends Event {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

declare global {
  namespace jest {
    interface Matchers<R> {
      toBeInTheDocument(): R;
      toHaveTextContent(text: string | RegExp): R;
      toHaveAttribute(attr: string, value?: string): R;
      toBe(expected: any): R;
      toBeGreaterThan(n: number): R;
      toHaveBeenCalledWith(...args: any[]): R;
      toHaveValue(value: string | string[] | number | null): R;
      not: Matchers<R>;
    }
  }

  var SpeechRecognition: {
    new (): SpeechRecognition;
    prototype: SpeechRecognition;
  };
  var webkitSpeechRecognition: typeof SpeechRecognition;
  var mockStart: jest.Mock;
  var mockStop: jest.Mock;
  var mockOnResult: jest.Mock;
  var mockOnError: jest.Mock;
}
