'use client';

import { useEffect } from 'react';

export function AttributionCapture() {
  useEffect(() => {
    const payload = {
      pageUrl: window.location.href,
      referrer: document.referrer || null,
    };
    void fetch('/api/attribution', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
  }, []);
  return null;
}
