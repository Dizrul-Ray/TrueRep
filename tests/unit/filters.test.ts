import { describe, it, expect } from 'vitest';
import { eventFilterSchema } from '@/lib/validation';

describe('eventFilterSchema', () => {
  it('parses valid filters', () => {
    const parsed = eventFilterSchema.parse({ city: 'Austin', minFee: '10', juried: 'yes', sort: 'deadline' });
    expect(parsed.city).toBe('Austin');
    expect(parsed.minFee).toBe(10);
    expect(parsed.juried).toBe('yes');
    expect(parsed.sort).toBe('deadline');
  });
});
