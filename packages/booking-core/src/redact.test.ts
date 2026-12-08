import { describe, expect, it } from 'vitest';
import { redact } from './redact';

describe('redact', () => {
  it('removes emails and phone numbers from log text', () => {
    const cleaned = redact('Mail bailey@bam.example or call (859) 710-1320 about booking.');
    expect(cleaned).not.toContain('bailey@bam.example');
    expect(cleaned).not.toContain('710-1320');
    expect(cleaned).toContain('[redacted-email]');
    expect(cleaned).toContain('[redacted-phone]');
  });
});
