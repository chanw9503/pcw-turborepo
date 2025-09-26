import { describe, it, expect } from 'vitest';
import isExpiringSoon from '../utils/is-expiring-soon';

function createMockJwt(expInSeconds: number): string {
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = {
    exp: Math.floor(Date.now() / 1000) + expInSeconds,
  };

  const encode = (obj: object) => Buffer.from(JSON.stringify(obj)).toString('base64url');

  return `${encode(header)}.${encode(payload)}.signature`;
}

describe('isExpiringSoon', () => {
  it('should return false for undefined token', () => {
    const result = isExpiringSoon(undefined);
    expect(result).toBe(false);
  });

  it('should return false for empty token', () => {
    const result = isExpiringSoon('');
    expect(result).toBe(false);
  });

  it('should return false for invalid token', () => {
    const result = isExpiringSoon('invalid.token');
    expect(result).toBe(false);
  });

  it('should return true for token expiring in less than 10 minutes', () => {
    const token = createMockJwt(5 * 60);
    const result = isExpiringSoon(token);
    expect(result).toBe(true);
  });

  it('should return false for token expiring in more than 10 minutes', () => {
    const token = createMockJwt(15 * 60);
    const result = isExpiringSoon(token);
    expect(result).toBe(false);
  });
});
