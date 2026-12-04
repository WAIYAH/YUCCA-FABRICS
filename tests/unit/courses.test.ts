import { describe, expect, it } from 'vitest';
import { PLATFORM_LABELS, platformDetails, platformLabel } from '~/data/courses';
import { TRAINING_PLATFORMS } from '~/db/schema';

describe('class platforms', () => {
  it('offers only Google Meet and Zoom for new bookings', () => {
    expect(TRAINING_PLATFORMS).toEqual(['google_meet', 'zoom']);
    expect(Object.keys(PLATFORM_LABELS)).toEqual([...TRAINING_PLATFORMS]);
  });

  it('labels current platforms by name', () => {
    expect(platformLabel('google_meet')).toBe('Google Meet');
    expect(platformDetails('zoom').icon).toBe('fa6-solid:display');
  });

  it('still shows bookings made while WhatsApp video was offered', () => {
    expect(platformLabel('whatsapp')).toBe('Video call');
    expect(platformDetails('whatsapp')).toEqual({ icon: 'fa6-solid:video', note: 'We email your meeting link before the session.' });
  });
});
