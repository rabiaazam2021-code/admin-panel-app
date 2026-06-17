import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.loginCard}>
        {/* Logo Container */}
        <View style={styles.proLogoContainer}>
          <View style={styles.proLogo}>
            <View style={styles.logoPulse} />
          </View>
          <Text style={styles.brandTitle}>Serve-Ease</Text>
          <Text style={styles.subTitle}>ENTERPRISE HUB</Text>
        </View>

        {/* Input Form */}
        <View style={styles.form}>
          <Text style={styles.inputLabel}>Administrator Email</Text>
          <TextInput 
            style={styles.input} 
            placeholder="admin@serveease.com" 
            placeholderTextColor="#94a3b8"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <Text style={styles.inputLabel}>Security Password</Text>
          <TextInput 
            style={styles.input} 
            placeholder="••••••••••••" 
            placeholderTextColor="#94a3b8"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.loginButton} onPress={onLoginSuccess}>
            <Text style={styles.buttonText}>Authenticate & Launch</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', justifyContent: 'center', alignItems: 'center' },
  loginCard: { 
    width: '90%', 
    maxWidth: 400, 
    backgroundColor: '#1E293B', 
    borderRadius: 20, 
    padding: 30,
    borderWidth: 1,
    borderColor: '#334155'
  },
  proLogoContainer: { alignItems: 'center', marginBottom: 30 },
  proLogo: {
    width: 60, height: 60,
    backgroundColor: '#38BDF8',
    borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#38BDF8',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  logoPulse: { width: 30, height: 12, backgroundColor: '#fff', borderRadius: 3 },
  brandTitle: { fontSize: 22, fontWeight: '800', color: '#F1F5F9' },
  subTitle: { fontSize: 11, color: '#38BDF8', fontWeight: '600', letterSpacing: 2, marginTop: 4 },
  form: { width: '100%' },
  inputLabel: { fontSize: 13, color: '#94A3B8', fontWeight: '600', marginBottom: 8 },
  input: { 
    height: 48, 
    borderColor: '#334155', 
    borderWidth: 1, 
    borderRadius: 10, 
    paddingHorizontal: 15, 
    marginBottom: 20, 
    backgroundColor: '#0F172A',
    color: '#F1F5F9'
  },
  loginButton: { 
    height: 50, 
    backgroundColor: '#38BDF8', 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  buttonText: { color: '#0F172A', fontSize: 15, fontWeight: '700' }
});