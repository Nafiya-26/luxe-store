import { describe, expect, it } from 'vitest';
import { formatCurrency } from '@/utils/formatCurrency';

describe('formatCurrency', () => {
  it('formats a positive number as USD currency', () => {
    expect(formatCurrency(1299)).toBe('$1,299');
  });

  it('formats zero correctly', () => {
    expect(formatCurrency(0)).toBe('$0');
  });

  it('returns $0 for NaN input', () => {
    expect(formatCurrency(Number.NaN)).toBe('$0');
  });

  it('rounds decimals to whole dollars', () => {
    expect(formatCurrency(49.99)).toBe('$50');
  });
});