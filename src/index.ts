/**
 * @file Entry point of the package.
 */

/**
 * Builds a greeting for the given name.
 * @param name - The name to greet.
 * @returns The greeting.
 */
export function greet(name = 'World'): string {
  return `Hello, ${name}!`;
}
