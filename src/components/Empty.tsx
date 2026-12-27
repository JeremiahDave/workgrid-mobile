import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = { title: string; body: string };

const Empty = React.memo(function Empty({ title, body }: Props) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>✳</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
    </View>
  );
});

Empty.displayName = 'Empty';

const styles = StyleSheet.create({
  empty: { alignItems: 'center', paddingVertical: 24 },
  emptyIcon: { fontSize: 28, marginBottom: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#183a34' },
  emptyBody: { fontSize: 13, color: '#84918b', textAlign: 'center', marginTop: 4, paddingHorizontal: 24 },
});

export default Empty;
