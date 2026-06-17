import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ArchitectureVisual() {
  return (
    <View style={styles.archCard}>
      <Text style={styles.cardTitle}>System Architecture</Text>
      <View style={styles.flowContainer}>
        <Text style={styles.step}>📱 Frontend (UI)</Text>
        <Text style={styles.arrow}>↓</Text>
        <Text style={styles.step}>☁️ Cloud Sync (API)</Text>
        <Text style={styles.arrow}>↓</Text>
        <Text style={styles.step}>🗄️ Secure Database</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  archCard: { backgroundColor: '#1E293B', margin: 20, padding: 25, borderRadius: 20, borderWidth: 1, borderColor: '#38BDF8' },
  cardTitle: { color: '#38BDF8', fontSize: 16, fontWeight: '700', marginBottom: 15 },
  flowContainer: { alignItems: 'center' },
  step: { color: '#F1F5F9', fontWeight: 'bold', fontSize: 14 },
  arrow: { color: '#94A3B8', fontSize: 18, marginVertical: 5 }
});