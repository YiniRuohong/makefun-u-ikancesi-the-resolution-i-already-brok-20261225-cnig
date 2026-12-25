// Small formatting helpers used by main.ts when reporting results.
export function formatLength(n: number): string {
  return `length: ${n}`;
}

export function banner(text: string): string {
  return `== ${text} ==`;
}

export function padLabel(label: string, width: number): string {
  return label.padEnd(width, ".");
}
