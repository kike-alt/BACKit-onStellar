import type { Request } from 'express';

type IpRequest = Pick<Request, 'headers' | 'ip' | 'socket'>;

/**
 * Real client IP. Only honours X-Forwarded-For when the proxy is trusted
 * (TRUST_PROXY=true); otherwise falls back to the socket address so a client
 * cannot spoof its IP.
 */
export function getClientIp(
  req: IpRequest,
  trustProxy = process.env.TRUST_PROXY === 'true',
): string {
  if (trustProxy) {
    const forwarded = req.headers['x-forwarded-for'];
    const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)
      ?.split(',')[0]
      ?.trim();
    if (first) return first;
  }
  return req.ip ?? req.socket?.remoteAddress ?? 'unknown';
}
