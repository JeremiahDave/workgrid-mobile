export type WorkStatus = 'Not done' | 'Some done' | 'All done';

export function nextWorkStatus(current: string): WorkStatus {
  if (current === 'Not done') return 'Some done';
  if (current === 'Some done') return 'All done';
  return 'Not done';
}

export function nextTaskStatus(current: string) {
  if (current === 'pending') return 'in_progress';
  if (current === 'in_progress') return 'completed';
  return 'pending';
}

export function completionPercent(completed: number, total: number) {
  if (total <= 0) return 0;
  return Math.round((100 * completed) / total);
}

export function filterTaskTitles<T extends { title: string }>(items: T[], query: string) {
  const normalized = query.trim().toLocaleLowerCase();
  return normalized ? items.filter((item) => item.title.toLocaleLowerCase().includes(normalized)) : items;
}

export function formatDate(input: string | number | Date): string {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return 'Invalid date';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}
