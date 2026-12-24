import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export function isChunkLoadError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = `${err.name} ${err.message}`;
  return /Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk|ChunkLoadError|error loading dynamically imported module/i.test(
    msg,
  );
}

export async function importWithRetry<T>(
  factory: () => Promise<T>,
  retries = 2,
  baseDelayMs = 280,
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await factory();
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        const delay = baseDelayMs * (attempt + 1);
        await new Promise((resolve) => {
          globalThis.setTimeout(resolve, delay);
        });
      }
    }
  }
  throw lastError;
}

export function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  retries = 2,
): LazyExoticComponent<T> {
  return lazy(() => importWithRetry(factory, retries));
}
