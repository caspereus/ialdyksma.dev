export function formatBookDate(date: string): string {
  const target = new Date(date.includes('T') ? date : `${date}T00:00:00`);
  return target.toLocaleString('en-us', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateRange(startedAt: string | undefined, finishedAt: string): string {
  const finished = formatBookDate(finishedAt);
  if (!startedAt) return finished;
  const started = formatBookDate(startedAt);
  if (started === finished) return finished;
  return `${started} to ${finished}`;
}

export function formatRating(rating?: string): string | undefined {
  if (!rating?.trim()) return undefined;
  const normalized = rating.replace(/-?\s*star(s)?$/i, '').trim();
  return `${normalized} star`;
}

export function fictionLabel(fiction: boolean): string {
  return fiction ? 'Fiction' : 'Non fiction';
}
