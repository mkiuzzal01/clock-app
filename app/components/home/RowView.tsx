import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

interface RowViewProps {
  label: string;
  value: string;
}

export default function RowView({ label, value }: RowViewProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  )

  );
}

const styles = {};
