
const requests = new Map<string, number[]>();

export function rateLimit(
  key: string,
  limit = 5,
  windowMs = 60_000
): boolean {
  const now = Date.now();

  const recentRequests = (requests.get(key) || []).filter(
    (timestamp) => now - timestamp < windowMs
  );

  if (recentRequests.length >= limit) {
    requests.set(key, recentRequests);
    return false;
  }

  recentRequests.push(now);
  requests.set(key, recentRequests);

  return true;
}
