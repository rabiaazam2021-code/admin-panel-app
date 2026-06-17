// src/screens/floorplanscreen.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/theme';

const initialTables = [
  { id: '1', name: 'Table 01', status: 'available', capacity: '2 Seats' },
  { id: '2', name: 'Table 02', status: 'available', capacity: '4 Seats' },
  { id: '3', name: 'Table 03', status: 'occupied', capacity: '2 Seats' },
  { id: '4', name: 'Table 04', status: 'leaving', capacity: '6 Seats' },
  { id: '5', name: 'Table 05', status: 'available', capacity: '4 Seats' },
  { id: '6', name: 'Table 06', status: 'occupied', capacity: '8 Seats' },
];

export default function FloorPlanScreen({ onNavigateBack }) {
  const [tables, setTables] = useState(initialTables);

  // Status Change Logic on Click (Smooth State Toggle)
  const toggleTableStatus = (id) => {
    setTables(prevTables =>
      prevTables.map(table => {
        if (table.id === id) {
          const nextStatus = table.status === 'available' ? 'occupied' : table.status === 'occupied' ? 'leaving' : 'available';
          return { ...table, status: nextStatus };
        }
        return table;
      })
    );
  };

  const getColors = (status) => {
    switch (status) {
      case 'available': return { bg: COLORS.availableBg, text: COLORS.available };
      case 'occupied': return { bg: COLORS.occupiedBg, text: COLORS.occupied };
      case 'leaving': return { bg: COLORS.leavingBg, text: COLORS.leaving };
      default: return { bg: '#f1f5f9', text: COLORS.textDark };
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.restaurantTag}>LIVE FLOOR PLAN MAP</Text>
          <Text style={styles.headerTitle}>Table Matrix Grid</Text>
        </View>
        <Text style={styles.hintBadge}>Click card to change status</Text>
      </View>

      <View style={styles.contentWrapper}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={onNavigateBack}>
          <Text style={styles.backButtonText}>← Back to Dashboard</Text>
        </TouchableOpacity>

        {/* 2-Column Responsive Matrix */}
        <FlatList
          data={tables}
          numColumns={2}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={styles.rowGap}
          contentContainerStyle={styles.gridContainer}
          renderItem={({ item }) => {
            const cardColors = getColors(item.status);
            return (
              <TouchableOpacity 
                style={[styles.tableCard, { backgroundColor: cardColors.bg }]}
                onPress={() => toggleTableStatus(item.id)}
                activeOpacity={0.7}
              >
                <View>
                  <Text style={[styles.tableName, { color: cardColors.text }]}>{item.name}</Text>
                  <Text style={styles.capacityText}>{item.capacity}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: cardColors.text }]}>
                  <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9', paddingTop: 20 },
  header: { padding: 24, backgroundColor: COLORS.background, borderBottomWidth: 1, borderColor: '#e2e8f0', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  restaurantTag: { fontSize: 11, fontWeight: '800', color: COLORS.primary, letterSpacing: 1.5 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: COLORS.textDark, marginTop: 2 },
  hintBadge: { fontSize: 11, color: COLORS.primary, backgroundColor: COLORS.availableBg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, fontWeight: '600' },
  contentWrapper: { padding: 16, maxWidth: 650, alignSelf: 'center', width: '100%', flex: 1 },
  backButton: { marginBottom: 16, alignSelf: 'flex-start' },
  backButtonText: { color: COLORS.primary, fontSize: 14, fontWeight: '600' },
  gridContainer: { paddingBottom: 20 },
  rowGap: { justifyContent: 'space-between', marginBottom: 16 },
  tableCard: {
    width: '48%',
    padding: 20,
    borderRadius: 16,
    height: 130,
    justifyContent: 'space-between',
    boxShadow: '0px 4px 10px rgba(15, 23, 42, 0.02)',
    cursor: 'pointer' // Web friendly pointer
  },
  tableName: { fontSize: 18, fontWeight: 'bold' },
  capacityText: { fontSize: 13, color: '#475569', marginTop: 4, fontWeight: '500' },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 6, alignSelf: 'flex-start' },
  statusText: { color: '#fff', fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5 }
});