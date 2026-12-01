import { describe, expect, it } from 'vitest';

import { greet } from '../src/index.js';

describe('greet', () => {
  it('greets the world by default', () => {
    expect(greet()).toBe('Hello, World!');
  });

  it('greets the given name', () => {
    expect(greet('Famiglio')).toBe('Hello, Famiglio!');
  });
});
