import { expect, test } from 'vitest';
import { cn } from './utils';

test('cn utility merges class names correctly', () => {
  const result = cn('text-red-500', 'bg-blue-500', { 'hidden': false, 'block': true });
  expect(result).toContain('text-red-500');
  expect(result).toContain('bg-blue-500');
  expect(result).toContain('block');
  expect(result).not.toContain('hidden');
});

test('cn utility handles tailwind conflicts', () => {
  // tailwind-merge should resolve this (last one wins)
  const result = cn('p-4', 'p-8');
  expect(result).toBe('p-8');
});
