import { describe, expect, it } from 'vitest';
import { addRecent, parseRecent } from '~/lib/recently-viewed';

describe('parseRecent', () => {
  it('reads product ids newest first', () => {
    expect(parseRecent('12-5-9')).toEqual([12, 5, 9]);
  });

  it('ignores a missing cookie, junk, duplicates and anything past eight ids', () => {
    expect(parseRecent(undefined)).toEqual([]);
    expect(parseRecent('abc-0--7-1.5-7-x')).toEqual([7]);
    expect(parseRecent('1-2-3-4-5-6-7-8-9-10')).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});

describe('addRecent', () => {
  it('puts the viewed fabric first without repeating it', () => {
    expect(addRecent([5, 9, 12], 9)).toEqual([9, 5, 12]);
  });

  it('drops the oldest fabric once eight are remembered', () => {
    expect(addRecent([1, 2, 3, 4, 5, 6, 7, 8], 20)).toEqual([20, 1, 2, 3, 4, 5, 6, 7]);
  });
});
