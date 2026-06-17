// src/screens/payoutsscreen.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/theme';

const initialVendors = [
  { id: 'v1', name: 'Downtown Fine Dining', totalSales: '$1,240.00', commission: '15%', netPayout: '$1,054.00', status: 'Pending' },
  { id: 'v2', name: 'Le Bistro Continental', totalSales: '$850.00', commission: '12%', netPayout: '$748.00', status: 'Paid' },
  { id: 'v3', name: 'Saffron Spice Catering', totalSales: '$2,100.00', commission: '15%', netPayout: '$1,785.00', status: 'Pending' },
];

export default function PayoutsScreen({ onNavigateBack }) {
  const [vendors, setVendors] = useState(initialVendors);

  // Smooth State Change for Financial Ledger
  const handleReleasePayout = (id, name) => {
    alert(`⚡ Payout released successfully to ${name}!`);
    setVendors(prevVendors => 
      prevVendors.map(vendor => 
        vendor.id === id ? { ...vendor, status: 'Paid' } : vendor
      )
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Header Panel */}
      <View style={styles.header}>
        <View>
          <Text style={styles.restaurantTag}>FINANCIAL CLEARING HOUSE</Text>
          <Text style={styles.headerTitle}>Vendor Ledger & Payouts</Text>
        </View>
        <Text style={styles.headerSubtitle}>Live Settlement Gateway</Text>
      </View>

      <View style={styles.contentWrapper}>
        {/* Navigation Control */}
        <TouchableOpacity style={styles.backButton} onPress={onNavigateBack}>
          <Text style={styles.backButtonText}>← Back to Dashboard</Text>
        </TouchableOpacity>

        {/* Financial Mini Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={styles.miniCard}>
            <Text style={styles.miniLabel}>Total Net Ledger</Text>
            <Text style={styles.miniValue}>$3,587.00</Text>
          </View>
          <View style={[styles.miniCard, { borderLeftColor: COLORS.occupied }]}>
            <Text style={styles.miniLabel}>Pending Release</Text>
            <Text style={[styles.miniValue, { color: COLORS.occupied }]}>$2,839.00</Text>
          </View>
        </View>

        {/* Ledger List */}
        <FlatList
          data={vendors}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => {
            const isPaid = item.status === 'Paid';
            return (
              <View style={styles.vendorCard}>
                <View style={styles.vendorMainInfo}>
                  <Text style={styles.vendorName}>{item.name}</Text>
                  <View style={styles.financialBreakdown}>
                    <Text style={styles.breakdownText}>Sales: <Text style={styles.darkText}>{item.totalSales}</Text></Text>
                    <Text style={styles.breakdownText}>• Cut: <Text style={styles.darkText}>{item.commission}</Text></Text>
                    <Text style={styles.breakdownText}>• Net: <Text style={styles.primaryText}>{item.netPayout}</Text></Text>
                  </View>
                </View>

                {/* Dynamic Button Status Interaction */}
                <TouchableOpacity 
                  style={[styles.statusActionBtn, isPaid ? styles.btnPaid : styles.btnPending]}
                  onPress={() => !isPaid && handleReleasePayout(item.id, item.name)}
                  disabled={isPaid}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.statusBtnText, { color: isPaid ? COLORS.available : COLORS.occupied }]}>
                    {isPaid ? '✓ PAID' : 'Release'}
                  </Text>
                </TouchableOpacity>
              </View>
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
  headerSubtitle: { fontSize: 12, color: COLORS.textMuted },
  contentWrapper: { padding: 16, maxWidth: 650, alignSelf: 'center', width: '100%', flex: 1 },
  backButton: { marginBottom: 16, alignSelf: 'flex-start' },
  backButtonText: { color: COLORS.primary, fontSize: 14, fontWeight: '600' },
  
  // Financial Summary Cards Styling
  summaryRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  miniCard: { flex: 1, backgroundColor: '#fff', padding: 16, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: COLORS.primary, boxShadow: '0px 2px 8px rgba(15, 23, 42, 0.02)' },
  miniLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  miniValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.textDark, marginTop: 4 },

  listContainer: { paddingBottom: 20 },
  vendorCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 18, borderRadius: 16, marginBottom: 12, boxShadow: '0px 4px 10px rgba(15, 23, 42, 0.02)' },
  vendorMainInfo: { flex: 1, paddingRight: 10 },
  vendorName: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark },
  financialBreakdown: { flexDirection: 'row', gap: 8, marginTop: 6, flexWrap: 'wrap' },
  breakdownText: { fontSize: 12, color: COLORS.textMuted },
  darkText: { color: COLORS.textDark, fontWeight: '600' },
  primaryText: { color: COLORS.primary, fontWeight: '700' },
  
  // Status Button Styling
  statusActionBtn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, minWidth: 90, alignItems: 'center', justifyContent: 'center' },
  btnPending: { backgroundColor: COLORS.occupiedBg, cursor: 'pointer' },
  btnPaid: { backgroundColor: COLORS.availableBg },
  statusBtnText: { fontSize: 13, fontWeight: 'bold' }
});