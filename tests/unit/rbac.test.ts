import { describe, it, expect } from 'vitest';
import { canAccess } from '@/lib/rbac';

describe('canAccess', () => {
  it('allows admin everywhere', () => {
    expect(canAccess('ADMIN', 'admin')).toBe(true);
    expect(canAccess('ADMIN', 'organizer')).toBe(true);
    expect(canAccess('ADMIN', 'vendor')).toBe(true);
  });

  it('limits vendor and organizer routes', () => {
    expect(canAccess('VENDOR', 'vendor')).toBe(true);
    expect(canAccess('VENDOR', 'admin')).toBe(false);
    expect(canAccess('ORGANIZER', 'organizer')).toBe(true);
    expect(canAccess('ORGANIZER', 'vendor')).toBe(false);
  });
});
