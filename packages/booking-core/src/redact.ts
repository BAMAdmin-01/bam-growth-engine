const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE = /\b(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g;

export function redact(value: string): string {
  return value.replace(EMAIL, '[redacted-email]').replace(PHONE, '[redacted-phone]');
}

export function logInfo(message: string, detail?: unknown): void {
  const extra = detail === undefined ? '' : ` ${redact(safeString(detail))}`;
  console.info(redact(message) + extra);
}

function safeString(detail: unknown): string {
  try {
    return JSON.stringify(detail);
  } catch {
    return '[unserializable]';
  }
}
