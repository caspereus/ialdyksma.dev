export const GITHUB_USERNAMES = ['caspereus', 'ialdyksma'];

export type Contributions = {
  total: string;
  days: { date: string; count: number; level: number }[];
};

async function getDailyCounts(username: string): Promise<Map<string, number>> {
  const response = await fetch(`https://github.com/users/${username}/contributions`, {
    next: { revalidate: 86400 },
  });
  if (!response.ok) throw new Error(`GitHub returned ${response.status} for ${username}`);

  const html = await response.text();
  // The calendar cell holds the date, and its tooltip holds the exact count
  const tooltips = new Map(
    Array.from(
      html.matchAll(/<tool-tip[^>]*for="([\w-]+)"[^>]*>(No|[\d,]+) contributions?/g),
      (match) => [match[1], Number(match[2].replace(/,/g, '')) || 0],
    ),
  );
  const counts = new Map(
    Array.from(html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*id="([\w-]+)"/g), (match) => [
      match[1],
      tooltips.get(match[2]) ?? 0,
    ]),
  );
  if (counts.size === 0) throw new Error(`No contribution calendar found for ${username}`);

  return counts;
}

/**
 * Adds up the public calendars of every account. Returns null if any of them fails,
 * so the page never shows a partial total.
 */
export async function getContributions(): Promise<Contributions | null> {
  try {
    const calendars = await Promise.all(GITHUB_USERNAMES.map(getDailyCounts));
    const merged = new Map<string, number>();
    calendars.forEach((calendar) =>
      calendar.forEach((count, date) => merged.set(date, (merged.get(date) ?? 0) + count)),
    );

    const days = Array.from(merged).sort(([a], [b]) => a.localeCompare(b));
    const max = Math.max(1, ...days.map(([, count]) => count));
    const total = days.reduce((sum, [, count]) => sum + count, 0);

    return {
      total: total.toLocaleString('en-US'),
      days: days.map(([date, count]) => ({ date, count, level: Math.ceil((count / max) * 4) })),
    };
  } catch (error) {
    console.error('Failed to load GitHub contributions:', error);
    return null;
  }
}
