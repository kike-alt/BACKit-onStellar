import { getClientIp } from './ip.util';

const req = (headers: Record<string, string | string[]>, ip?: string) =>
  ({ headers, ip, socket: { remoteAddress: '10.0.0.9' } }) as never;

describe('getClientIp', () => {
  it('uses the first X-Forwarded-For entry when the proxy is trusted', () => {
    expect(
      getClientIp(req({ 'x-forwarded-for': '1.2.3.4, 5.6.7.8' }), true),
    ).toBe('1.2.3.4');
  });

  it('ignores X-Forwarded-For when the proxy is not trusted', () => {
    expect(
      getClientIp(req({ 'x-forwarded-for': '1.2.3.4' }, '9.9.9.9'), false),
    ).toBe('9.9.9.9');
  });

  it('falls back to the socket address', () => {
    expect(getClientIp(req({}), false)).toBe('10.0.0.9');
  });
});
