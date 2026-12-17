import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { petHairDeclineNotice, showPetHairDecline } from '@bam/booking-core/recommend';

describe('pet hair decline notice', () => {
  it('renders the disclosure only after pet hair is reported and the add-on is declined', () => {
    const declined = renderToStaticMarkup(
      createElement(
        'p',
        { role: 'note' },
        showPetHairDecline({ reported: true, declined: true }) ? petHairDeclineNotice : null,
      ),
    );
    expect(declined).toContain(
      'Specialized pet hair removal is not included and residual pet hair may remain.',
    );
    expect(declined.toLowerCase()).not.toMatch(/\bpackages?\b/);
    const kept = renderToStaticMarkup(
      createElement(
        'p',
        { role: 'note' },
        showPetHairDecline({ reported: true, declined: false }) ? petHairDeclineNotice : null,
      ),
    );
    expect(kept).not.toContain('residual pet hair');
  });
});
