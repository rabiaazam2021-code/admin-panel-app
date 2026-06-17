import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, ActivityIndicator, Dimensions } from 'react-native';
import TableGrid from '../components/TableGrid'; 
import * as DocumentPicker from 'expo-document-picker';
import { LineChart } from "react-native-chart-kit"; 
import ArchitectureVisual from '../components/ArchitectureVisual'; 

export default function DashboardScreen({ onNavigateToProfile }) {
  const [syncing, setSyncing] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    try {
      let result = await DocumentPicker.getDocumentAsync({ type: '*/*' });
      if (!result.canceled) {
        setTimeout(() => {
          setSyncing(false);
          alert("Enterprise Data Synced Successfully!");
        }, 2500);
      } else {
        setSyncing(false);
      }
    } catch (e) {
      setSyncing(false);
      alert("Sync Failed");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Enterprise Hub</Text>
          <Text style={styles.headerSub}>Control Panel</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn} onPress={onNavigateToProfile}>
          <Text style={styles.profileBtnText}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* 1. Revenue Graph */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Revenue Trends</Text>
        <LineChart
          data={{ labels: ["Mon", "Tue", "Wed", "Thu", "Fri"], datasets: [{ data: [20, 45, 28, 80, 99] }] }}
          width={Dimensions.get("window").width - 90} 
          height={200}
          chartConfig={{ backgroundColor: "#1E293B", backgroundGradientFrom: "#1E293B", backgroundGradientTo: "#1E293B", color: (opacity = 1) => `rgba(56, 189, 248, ${opacity})` }}
          style={{ borderRadius: 16 }}
        />
      </View>

      {/* 2. Floor Plan */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Real-Time Floor Plan</Text>
        <TableGrid /> 
      </View>

      {/* 3. Inventory Tracking */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Inventory Levels</Text>
        <Text style={styles.statLabel}>Cutlery Set: 85%</Text>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>

      {/* 4. Staff Activity Log */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Staff Activity Log</Text>
        <View style={styles.logItem}><Text style={styles.logText}>• Ahmed logged in at 07:45 AM</Text></View>
        <View style={styles.logItem}><Text style={styles.logText}>• Sara completed Order #102</Text></View>
      </View>

      {/* 5. Financial Payouts */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Financial Payouts</Text>
        <View style={styles.payoutRow}>
          <Text style={styles.payoutText}>Pending: $450.00</Text>
          <TouchableOpacity style={styles.payBtn}><Text style={styles.payBtnText}>Release Payment</Text></TouchableOpacity>
        </View>
      </View>

      {/* 6. Cloud Operations */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Cloud Operations</Text>
        <TouchableOpacity style={styles.syncBtn} onPress={handleSync} disabled={syncing}>
          {syncing ? <ActivityIndicator color="#0F172A" /> : <Text style={styles.syncBtnText}>Sync Inventory to Cloud</Text>}
        </TouchableOpacity>
      </View>

      {/* 7. System Architecture */}
      <ArchitectureVisual />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  header: { padding: 40, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#F1F5F9' },
  headerSub: { color: '#94A3B8', fontSize: 13 },
  profileBtn: { backgroundColor: '#38BDF8', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  profileBtnText: { color: '#0F172A', fontWeight: '700' },
  card: { backgroundColor: '#1E293B', margin: 20, padding: 25, borderRadius: 20, borderWidth: 1, borderColor: '#334155' },
  cardTitle: { color: '#38BDF8', fontSize: 16, fontWeight: '700', marginBottom: 20 },
  syncBtn: { backgroundColor: '#38BDF8', padding: 18, borderRadius: 12, alignItems: 'center' },
  syncBtnText: { color: '#0F172A', fontWeight: '900', fontSize: 15 },
  payoutRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  payoutText: { color: '#F1F5F9', fontSize: 16 },
  payBtn: { backgroundColor: '#10B981', padding: 10, borderRadius: 8 },
  payBtnText: { color: '#0F172A', fontWeight: 'bold' },
  logItem: { paddingVertical: 5 },
  logText: { color: '#94A3B8', fontSize: 13 },
  statLabel: { color: '#94A3B8', fontSize: 12, marginTop: 5 },
  progressBar: { height: 8, backgroundColor: '#334155', borderRadius: 4, marginTop: 5 },
  progressFill: { height: 8, width: '85%', backgroundColor: '#38BDF8', borderRadius: 4 }
});