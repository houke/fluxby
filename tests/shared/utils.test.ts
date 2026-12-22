import { describe, it, expect } from 'vitest';
import {
  addDaysToDateOnly,
  addMonthsToDateOnly,
  diffDateOnlyInDays,
  formatCurrency,
  parseEuropeanNumber,
  formatDate,
  formatDateISO,
  formatUTCDateISO,
  parseImportDate,
  parseINGDate,
  parseDateOnly,
  formatPercentage,
  getMonthName,
  generateTransactionHash,
  generateTransactionHashLegacy,
  truncate,
  calculatePercentageChange,
  groupBy,
  isValidUUID,
  areValidUUIDs,
  SECURITY_LIMITS,
} from '@fluxby/shared';

describe('formatCurrency', () => {
  it('honors explicit English formatting and the supplied currency', () => {
    expect(formatCurrency(1234.56, 'EUR', 'en-GB')).toBe('€1,234.56');
    expect(formatCurrency(1234.56, 'USD', 'en-US')).toBe('$1,234.56');
  });
  it('keeps locales and currencies apart when formatters are reused', () => {
    for (let i = 0; i < 2; i++) {
      expect(formatCurrency(1.5, 'EUR', 'en-GB')).toBe('€1.50');
      expect(formatCurrency(1.5, 'USD', 'en-GB')).toBe('US$1.50');
      expect(formatCurrency(1.5, 'EUR', 'nl-NL')).toMatch(/^€\s1,50$/);
      expect(formatDate('2026-09-30', 'en-GB')).toBe('30/09/2026');
      expect(formatDate('2026-09-30', 'nl-NL')).toBe('30-09-2026');
    }
  });
  it('formats positive numbers correctly', () => {
    const result = formatCurrency(1234.56);
    // Uses non-breaking space and nl-NL format
    expect(result).toContain('1.234,56');
    expect(result).toContain('€');
  });

  it('formats negative numbers correctly', () => {
    const result = formatCurrency(-1234.56);
    expect(result).toContain('1.234,56');
    expect(result).toContain('€');
    expect(result).toContain('-');
  });

  it('formats zero correctly', () => {
    const result = formatCurrency(0);
    expect(result).toContain('0,00');
    expect(result).toContain('€');
  });

  it('formats small decimals correctly', () => {
    const result = formatCurrency(0.01);
    expect(result).toContain('0,01');
    expect(result).toContain('€');
  });

  it('formats large numbers correctly', () => {
    const result = formatCurrency(1234567.89);
    expect(result).toContain('1.234.567,89');
    expect(result).toContain('€');
  });
});

describe('parseEuropeanNumber', () => {
  it('parses positive European formatted numbers', () => {
    expect(parseEuropeanNumber('1.234,56')).toBe(1234.56);
  });

  it('parses negative European formatted numbers', () => {
    expect(parseEuropeanNumber('-1.234,56')).toBe(-1234.56);
  });

  it('handles null/undefined', () => {
    expect(parseEuropeanNumber(null)).toBe(0);
    expect(parseEuropeanNumber(undefined)).toBe(0);
  });

  it('handles empty string', () => {
    expect(parseEuropeanNumber('')).toBe(0);
  });

  it('handles numbers without thousand separators', () => {
    expect(parseEuropeanNumber('123,45')).toBe(123.45);
  });
});

describe('formatDate', () => {
  it('uses an explicit locale without shifting date-only values', () => {
    expect(formatDate('2026-09-30', 'en-GB')).toBe('30/09/2026');
  });
  it('formats Date object correctly', () => {
    const date = new Date(2024, 11, 25); // December 25, 2024
    expect(formatDate(date)).toBe('25-12-2024');
  });

  it('formats date string correctly', () => {
    expect(formatDate('2024-12-25')).toBe('25-12-2024');
  });
});

describe('formatDateISO', () => {
  it('formats Date object to ISO format', () => {
    // Use UTC to avoid timezone issues
    const date = new Date(Date.UTC(2024, 0, 5, 12, 0, 0)); // January 5, 2024 at noon UTC
    const result = formatDateISO(date);
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/); // YYYY-MM-DD format
  });

  it('handles today correctly', () => {
    const today = new Date();
    const result = formatDateISO(today);
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    // Should have today's components
    expect(result).toContain(String(today.getFullYear()));
  });
});

describe('date-only helpers', () => {
  it('parses date-only values without local timezone drift', () => {
    const date = parseDateOnly('2025-03-01');

    expect(formatUTCDateISO(date)).toBe('2025-03-01');
    expect(date.toISOString()).toBe('2025-03-01T00:00:00.000Z');
  });

  it('adds calendar days using UTC date-only math', () => {
    expect(addDaysToDateOnly('2025-03-01', 30)).toBe('2025-03-31');
  });

  it('adds calendar months using UTC date-only math', () => {
    expect(addMonthsToDateOnly('2025-03-01', 1)).toBe('2025-04-01');
  });

  it('calculates day differences from date-only strings', () => {
    expect(diffDateOnlyInDays('2025-03-01', '2025-03-31')).toBe(30);
  });
});

describe('parseINGDate', () => {
  it('parses ING date format (YYYYMMDD)', () => {
    const result = parseINGDate('20241225');
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(11); // December = 11
    expect(result.getDate()).toBe(25);
  });

  it('parses beginning of month', () => {
    const result = parseINGDate('20240101');
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(0);
    expect(result.getDate()).toBe(1);
  });
});

describe('formatPercentage', () => {
  it('formats positive percentages with + sign', () => {
    expect(formatPercentage(25.5)).toBe('+25.5%');
  });

  it('formats negative percentages', () => {
    expect(formatPercentage(-15.3)).toBe('-15.3%');
  });

  it('formats zero', () => {
    expect(formatPercentage(0)).toBe('+0.0%');
  });

  it('respects decimal places', () => {
    expect(formatPercentage(33.3333, 2)).toBe('+33.33%');
  });
});

describe('getMonthName', () => {
  it('returns full month name', () => {
    const date = new Date(2024, 0, 1); // January
    expect(getMonthName(date)).toBe('January');
  });

  it('returns short month name', () => {
    const date = new Date(2024, 11, 1); // December
    expect(getMonthName(date, true)).toBe('Dec');
  });
});

describe('generateTransactionHash', () => {
  it('generates consistent hashes for same input', async () => {
    const hash1 = await generateTransactionHash(
      '2024-01-01',
      100,
      'Test',
      'NL00TEST'
    );
    const hash2 = await generateTransactionHash(
      '2024-01-01',
      100,
      'Test',
      'NL00TEST'
    );
    expect(hash1).toBe(hash2);
  });

  it('generates different hashes for different inputs', async () => {
    const hash1 = await generateTransactionHash(
      '2024-01-01',
      100,
      'Test',
      'NL00TEST'
    );
    const hash2 = await generateTransactionHash(
      '2024-01-02',
      100,
      'Test',
      'NL00TEST'
    );
    expect(hash1).not.toBe(hash2);
  });

  it('returns a hex string of 16 characters', async () => {
    const hash = await generateTransactionHash(
      '2024-01-01',
      100,
      'Test',
      'NL00TEST'
    );
    expect(hash).toMatch(/^[0-9a-f]{16}$/);
  });
});

describe('generateTransactionHashLegacy', () => {
  it('generates consistent hashes for same input', () => {
    const hash1 = generateTransactionHashLegacy(
      '2024-01-01',
      100,
      'Test',
      'NL00TEST'
    );
    const hash2 = generateTransactionHashLegacy(
      '2024-01-01',
      100,
      'Test',
      'NL00TEST'
    );
    expect(hash1).toBe(hash2);
  });

  it('returns a hex string', () => {
    const hash = generateTransactionHashLegacy(
      '2024-01-01',
      100,
      'Test',
      'NL00TEST'
    );
    expect(hash).toMatch(/^[0-9a-f]+$/);
  });
});

describe('truncate', () => {
  it('returns original text if shorter than max length', () => {
    expect(truncate('Hello', 10)).toBe('Hello');
  });

  it('truncates with ellipsis if longer than max length', () => {
    expect(truncate('Hello World', 8)).toBe('Hello...');
  });

  it('handles exact length', () => {
    expect(truncate('Hello', 5)).toBe('Hello');
  });
});

describe('calculatePercentageChange', () => {
  it('calculates positive change correctly', () => {
    expect(calculatePercentageChange(150, 100)).toBe(50);
  });

  it('calculates negative change correctly', () => {
    expect(calculatePercentageChange(50, 100)).toBe(-50);
  });

  it('handles zero previous value', () => {
    expect(calculatePercentageChange(100, 0)).toBe(100);
    expect(calculatePercentageChange(0, 0)).toBe(0);
  });

  it('calculates change from negative values', () => {
    // From -100 to -50 is a 50% increase (less negative = improvement)
    expect(calculatePercentageChange(-50, -100)).toBe(50);
  });
});

describe('groupBy', () => {
  it('groups array by key', () => {
    const data = [
      { category: 'A', value: 1 },
      { category: 'B', value: 2 },
      { category: 'A', value: 3 },
    ];
    const result = groupBy(data, 'category');
    expect(result.A).toHaveLength(2);
    expect(result.B).toHaveLength(1);
  });

  it('handles empty array', () => {
    const result = groupBy([], 'key' as never);
    expect(result).toEqual({});
  });
});

// ============= Security Utilities =============

describe('isValidUUID', () => {
  it('accepts valid UUIDs', () => {
    expect(isValidUUID('12345678-1234-1234-1234-123456789abc')).toBe(true);
    expect(isValidUUID('ABCDEFAB-ABCD-ABCD-ABCD-ABCDEFABCDEF')).toBe(true);
    expect(isValidUUID('00000000-0000-0000-0000-000000000001')).toBe(true); // Demo profile ID
    expect(isValidUUID('a1b2c3d4-e5f6-7890-abcd-ef1234567890')).toBe(true);
  });

  it('rejects invalid UUID formats', () => {
    expect(isValidUUID('invalid-id')).toBe(false);
    expect(isValidUUID('12345')).toBe(false);
    expect(isValidUUID('')).toBe(false);
    expect(isValidUUID('tx-1')).toBe(false);
    expect(isValidUUID('account-1')).toBe(false);
    // Missing segments
    expect(isValidUUID('12345678-1234-1234-1234')).toBe(false);
    // Too many segments
    expect(isValidUUID('12345678-1234-1234-1234-123456789abc-extra')).toBe(
      false
    );
    // Wrong segment length
    expect(isValidUUID('1234567-1234-1234-1234-123456789abc')).toBe(false);
    // Invalid characters
    expect(isValidUUID('1234567g-1234-1234-1234-123456789abc')).toBe(false);
  });

  it('rejects SQL injection attempts', () => {
    expect(isValidUUID("'; DROP TABLE transactions; --")).toBe(false);
    expect(isValidUUID('1 OR 1=1')).toBe(false);
    expect(isValidUUID('12345678-1234-1234-1234-123456789abc; DELETE')).toBe(
      false
    );
  });

  it('rejects non-string values', () => {
    expect(isValidUUID(null)).toBe(false);
    expect(isValidUUID(undefined)).toBe(false);
    expect(isValidUUID(123)).toBe(false);
    expect(isValidUUID({})).toBe(false);
    expect(isValidUUID([])).toBe(false);
  });
});

describe('areValidUUIDs', () => {
  it('accepts arrays of valid UUIDs', () => {
    expect(
      areValidUUIDs([
        '12345678-1234-1234-1234-123456789abc',
        'abcdefab-abcd-abcd-abcd-abcdefabcdef',
      ])
    ).toBe(true);
    expect(areValidUUIDs([])).toBe(true); // Empty array is technically valid
  });

  it('rejects arrays with any invalid UUID', () => {
    expect(
      areValidUUIDs(['12345678-1234-1234-1234-123456789abc', 'invalid-id'])
    ).toBe(false);
    expect(areValidUUIDs(['12345678-1234-1234-1234-123456789abc', ''])).toBe(
      false
    );
  });

  it('rejects non-array values', () => {
    expect(areValidUUIDs('12345678-1234-1234-1234-123456789abc' as never)).toBe(
      false
    );
    expect(areValidUUIDs(null as never)).toBe(false);
  });
});

describe('parseImportDate', () => {
  it.each([
    ['20241231', '2024-12-31'],
    ['2024-2-9', '2024-02-09'],
    ['31-12-2024', '2024-12-31'],
    [' 1/2/2024 ', '2024-02-01'],
    ['29-02-2024', '2024-02-29'],
  ])('parses %s', (value, expected) => {
    expect(parseImportDate(value)).toBe(expected);
  });

  it('reads month-first dates without shifting the day', () => {
    expect(parseImportDate('12/31/2024', 'mdy')).toBe('2024-12-31');
    expect(parseImportDate('01/02/2024', 'mdy')).toBe('2024-01-02');
  });

  it.each([
    '31-02-2024',
    '29-02-2023',
    '99999999',
    '12/31/2024',
    'x',
    '',
    null,
  ])('rejects %s', (value) => {
    expect(parseImportDate(value)).toBeNull();
  });
});

describe('SECURITY_LIMITS', () => {
  it('has correct bulk delete limit', () => {
    expect(SECURITY_LIMITS.MAX_BULK_DELETE_IDS).toBe(1000);
  });

  it('has correct restore limit', () => {
    expect(SECURITY_LIMITS.MAX_RESTORE_IDS).toBe(1000);
  });

  it('has correct date range limit', () => {
    expect(SECURITY_LIMITS.MAX_DATE_RANGE_YEARS).toBe(10);
  });
});
