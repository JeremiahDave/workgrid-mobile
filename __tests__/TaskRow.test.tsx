import { render, fireEvent } from '@testing-library/react-native';
import React from 'react';
import TaskRow from '../src/components/TaskRow';
import Empty from '../src/components/Empty';

const task = {
  id: 't-1',
  title: 'Inspect Panel A',
  status: 'pending',
  priority: 'High',
  tileName: 'Solar Array 1',
};

describe('TaskRow component', () => {
  it('renders the task title, tile, and priority', async () => {
    const { getByText } = await render(<TaskRow task={task} onPress={jest.fn()} />);
    expect(getByText('Inspect Panel A')).toBeTruthy();
    expect(getByText('Solar Array 1 · pending')).toBeTruthy();
    expect(getByText('High')).toBeTruthy();
  });

  it('shows a check mark when completed', async () => {
    const { getByText, queryByText } = await render(
      <TaskRow task={{ ...task, status: 'completed' }} onPress={jest.fn()} />
    );
    expect(getByText('✓')).toBeTruthy();
    expect(queryByText('Solar Array 1 · pending')).toBeNull();
  });

  it('calls onPress when pressed', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(<TaskRow task={task} onPress={onPress} />);
    fireEvent.press(getByText('Inspect Panel A'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is memoized (React.memo)', () => {
    expect(TaskRow.$$typeof).toBeTruthy();
    expect(TaskRow.displayName).toBe('TaskRow');
  });
});

describe('Empty component', () => {
  it('renders title and body', async () => {
    const { getByText } = await render(<Empty title="Nothing on your list" body="Assigned tasks will appear here." />);
    expect(getByText('Nothing on your list')).toBeTruthy();
    expect(getByText('Assigned tasks will appear here.')).toBeTruthy();
  });
});
