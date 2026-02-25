export type Role = 'VENDOR' | 'ORGANIZER' | 'ADMIN';

export function canAccess(role: string | undefined, area: 'admin'|'organizer'|'vendor') {
  if (role === 'ADMIN') return true;
  if (area === 'vendor') return role === 'VENDOR';
  if (area === 'organizer') return role === 'ORGANIZER';
  return false;
}
