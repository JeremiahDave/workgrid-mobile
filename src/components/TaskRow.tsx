import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: string;
  priority: string;
  tileName?: string;
};

type Props = { task: Task; onPress: () => void };

const TaskRow = React.memo(function TaskRow({ task, onPress }: Props) {
  const done = task.status === 'completed';
  return (
    <Pressable onPress={onPress} style={styles.task} accessibilityLabel={task.title}>
      <View style={[styles.check, done && styles.checked]}>
        <Text style={styles.checkText}>{done ? '✓' : ''}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskName, done && styles.strike]}>{task.title}</Text>
        <Text style={styles.taskMeta}>
          {task.tileName || 'General'} · {task.status.replace('_', ' ')}
        </Text>
      </View>
      <View style={styles.priority}>
        <Text style={styles.priorityText}>{task.priority}</Text>
      </View>
    </Pressable>
  );
});

TaskRow.displayName = 'TaskRow';

const styles = StyleSheet.create({
  task: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e8ece9',
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#176d5d',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checked: { backgroundColor: '#176d5d' },
  checkText: { color: 'white', fontWeight: '800' },
  taskName: { fontSize: 14, fontWeight: '600', color: '#183a34' },
  strike: { textDecorationLine: 'line-through', color: '#84918b' },
  taskMeta: { fontSize: 11, color: '#84918b', marginTop: 2 },
  priority: { marginLeft: 'auto', alignItems: 'center' },
  priorityText: { fontSize: 11, fontWeight: '700', color: '#176d5d' },
});

export default TaskRow;
