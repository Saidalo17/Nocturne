// Простое ограничение попыток в памяти процесса.
const attempts = new Map<string, number[]>();

/** true, если для ключа ещё можно сделать попытку в пределах окна. */
export function allowAttempt(
  key: string,
  limit: number,
  windowMs: number,
): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((at) => now - at < windowMs);
  if (recent.length >= limit) {
    attempts.set(key, recent);
    return false;
  }
  attempts.set(key, [...recent, now]);
  return true;
}
