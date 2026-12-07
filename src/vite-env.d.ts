/// <reference types="vite/client" />

declare module '*.mjs' {
  const value: Record<string, unknown>;
  export default value;
}
