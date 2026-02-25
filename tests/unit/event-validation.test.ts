import { describe, it, expect } from 'vitest';
import { createEventSchema } from '@/lib/validation';

describe('createEventSchema', () => {
  it('rejects invalid url when external', () => {
    const result = createEventSchema.safeParse({
      title: 'Event',
      description: 'This description is long enough',
      startDate: '2026-01-01',
      endDate: '2026-01-02',
      deadline: '2025-12-20',
      fee: 10,
      city: 'Austin',
      state: 'TX',
      addressLine1: '1 Main',
      postalCode: '12345',
      lat: 1,
      lng: 1,
      categories: ['artisan'],
      amenities: [],
      applicationType: 'EXTERNAL',
      externalApplyUrl: 'not-url'
    });
    expect(result.success).toBe(false);
  });
});
