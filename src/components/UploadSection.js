import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';

export default function UploadSection() {
  const [loading, setLoading] = useState(false);

  // File Picker Logic
  const handleFileUpload = async () => {
    setLoading(true);
    try {
      let result = await DocumentPicker.getDocumentAsync({ type: '*/*' });
      if (!result.canceled) {
        console.log("File Path:", result.assets[0].uri);
        alert("File ready for Cloud Sync: " + result.assets[0].name);
      }
    } finally { setLoading(false); }
  };

  // Image Picker Logic
  const handleImageUpload = async () => {
    setLoading(true);
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) {
      console.log("Image Path:", result.assets[0].uri);
      alert("Image uploaded to Enterprise Storage!");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn} onPress={handleFileUpload}>
        <Text style={styles.btnText}>📁 Upload Documents/Files</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.btn, styles.imgBtn]} onPress={handleImageUpload}>
        <Text style={styles.btnText}>🖼️ Upload Layout Images</Text>
      </TouchableOpacity>
      
      {loading && <ActivityIndicator color="#38BDF8" style={{marginTop: 10}} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10 },
  btn: { backgroundColor: '#1E293B', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#38BDF8' },
  imgBtn: { backgroundColor: '#38BDF8' },
  btnText: { color: '#F1F5F9', fontWeight: '700', textAlign: 'center' }
});