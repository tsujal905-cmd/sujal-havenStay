import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Automatically clean up DOM after each test case
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// Provide safe default mock for window.scrollTo in jsdom
Object.defineProperty(window, 'scrollTo', {
  value: vi.fn(),
  writable: true,
});
