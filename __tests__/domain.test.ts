import { completionPercent, filterTaskTitles, formatDate, nextTaskStatus, nextWorkStatus } from '../src/domain';

describe('WorkGrid workflow helpers', () => {
  it('moves tile work through the configured three states', () => {
    expect(nextWorkStatus('Not done')).toBe('Some done');
    expect(nextWorkStatus('Some done')).toBe('All done');
    expect(nextWorkStatus('All done')).toBe('Not done');
  });

  it('cycles task statuses in order', () => {
    expect(nextTaskStatus('pending')).toBe('in_progress');
    expect(nextTaskStatus('in_progress')).toBe('completed');
    expect(nextTaskStatus('completed')).toBe('pending');
  });

  it('calculates progress safely for empty workspaces', () => {
    expect(completionPercent(3, 4)).toBe(75);
    expect(completionPercent(0, 0)).toBe(0);
  });

  it('formats valid dates and rejects invalid ones', () => {
    const result = formatDate('2026-12-25');
    expect(result).not.toBe('Invalid date');
    expect(formatDate('not-a-date')).toBe('Invalid date');
  });

  it('filters task titles without case sensitivity', () => {
    const tasks = [{ title: 'Inspect Panel A' }, { title: 'Clean inverter' }];
    expect(filterTaskTitles(tasks, 'panel')).toEqual([tasks[0]]);
    expect(filterTaskTitles(tasks, '   ')).toEqual(tasks);
  });
});
