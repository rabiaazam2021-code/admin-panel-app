import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, TextInput } from 'react-native';

export default function TableGrid() {
  const [tables, setTables] = useState([{ id: '1', status: 'available' }]);

  const addTable = () => {
    const newId = (tables.length + 1).toString();
    setTables([...tables, { id: newId, status: 'available' }]);
  };

  return (
    <View>
      <TouchableOpacity style={styles.addBtn} onPress={addTable}>
        <Text style={styles.addBtnText}>+ Add New Table</Text>
      </TouchableOpacity>
      <FlatList
        data={tables}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={[styles.tableBox, { backgroundColor: item.status === 'available' ? '#10B981' : '#EF4444' }]}>
            <Text style={styles.tableText}>Table {item.id}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  addBtn: { backgroundColor: '#38BDF8', padding: 10, borderRadius: 8, marginBottom: 10 },
  addBtnText: { color: '#0F172A', fontWeight: 'bold', textAlign: 'center' },
  tableBox: { width: 140, height: 80, margin: 10, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  tableText: { color: '#fff', fontWeight: 'bold' }
});