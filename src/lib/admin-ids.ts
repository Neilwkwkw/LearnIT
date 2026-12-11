let fallbackCounter = 0;

export function createAdminId(prefix: string): string {
  fallbackCounter += 1;
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return `${prefix}-${globalThis.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${fallbackCounter}`;
}
