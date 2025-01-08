declare module 'firebase/database' {
  export function ref(database: any, path: string): any;
  export function set(ref: any, value: any): Promise<void>;
  export function get(ref: any): Promise<any>;
  export function child(ref: any, path: string): any;
} 