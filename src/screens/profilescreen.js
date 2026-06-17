import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from 'react-native';

export default function ProfileScreen({ onNavigateBack }) {
  const [skills, setSkills] = useState(['Operational Logistics', 'Team Management']);
  const [newSkill, setNewSkill] = useState('');

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack}><Text style={styles.backBtn}>← Back</Text></TouchableOpacity>
        <Text style={styles.title}>My Profile</Text>
        <TouchableOpacity><Text style={styles.saveBtn}>Save</Text></TouchableOpacity>
      </View>

      {/* Profile Card */}
      <View style={styles.card}>
        <View style={styles.avatar}><Text style={styles.avatarText}>A</Text></View>
        <Text style={styles.name}>Administrator</Text>
        <Text style={styles.role}>Lead Operations Manager</Text>
      </View>

      {/* Skills Section */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Skills & Expertise</Text>
        {skills.map((skill, i) => (
          <View key={i} style={styles.skillRow}>
            <Text style={styles.skillText}>{skill}</Text>
            <TouchableOpacity onPress={() => setSkills(skills.filter((_, idx) => idx !== i))}>
              <Text style={styles.delBtn}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))}
        
        <View style={styles.addSection}>
          <TextInput 
            style={styles.input} 
            placeholder="Add skill..." 
            placeholderTextColor="#64748b"
            value={newSkill} 
            onChangeText={setNewSkill} 
          />
          <TouchableOpacity style={styles.addBtn} onPress={() => { setSkills([...skills, newSkill]); setNewSkill(''); }}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  header: { padding: 40, backgroundColor: '#1E293B', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#F1F5F9' },
  backBtn: { color: '#38BDF8', fontSize: 16 },
  saveBtn: { color: '#38BDF8', fontWeight: 'bold' },
  card: { backgroundColor: '#1E293B', padding: 20, margin: 15, borderRadius: 20, borderWidth: 1, borderColor: '#334155' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#38BDF8', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  avatarText: { color: '#0F172A', fontSize: 30, fontWeight: 'bold' },
  name: { fontSize: 22, fontWeight: 'bold', color: '#F1F5F9' },
  role: { color: '#94A3B8', marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#38BDF8', marginBottom: 15 },
  skillRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#334155' },
  skillText: { color: '#E2E8F0', fontSize: 16 },
  delBtn: { color: '#F43F5E', fontWeight: 'bold' },
  addSection: { flexDirection: 'row', marginTop: 20, gap: 10 },
  input: { flex: 1, backgroundColor: '#0F172A', color: '#F1F5F9', borderRadius: 10, paddingHorizontal: 15, paddingVertical: 10, borderColor: '#334155', borderWidth: 1 },
  addBtn: { backgroundColor: '#38BDF8', padding: 12, borderRadius: 10, justifyContent: 'center' },
  addBtnText: { color: '#0F172A', fontWeight: 'bold' }
});