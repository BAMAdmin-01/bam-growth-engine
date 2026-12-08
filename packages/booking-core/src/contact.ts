export function normalizeEmail(email: string): string | null {
  const value = email.trim().toLowerCase();
  if (value.length > 200) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return null;
  return value;
}

export function normalizePhone(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');
  const ten = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  if (ten.length !== 10) return null;
  return ten;
}

export function normalizeZip(zip: string): string | null {
  const match = zip.trim().match(/^(\d{5})(?:-\d{4})?$/);
  return match?.[1] ?? null;
}

export function normalizePersonName(name: string): string | null {
  const value = name.trim().replace(/\s+/g, ' ');
  if (value.length < 1 || value.length > 80) return null;
  return value;
}
