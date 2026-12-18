import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';

const API_URL = 'https://scamguard-backend.onrender.com';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeText = async () => {
    if (!text) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/analyze-text`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `text=${encodeURIComponent(text)}`,
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      Alert.alert('Error', 'Could not connect to backend.');
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛡️ ScamGuard Mobile</Text>
      <Text style={styles.subtitle}>Paste a suspicious message below</Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. Urgent: Your bank account is locked..."
        placeholderTextColor="#999"
        multiline
        value={text}
        onChangeText={setText}
      />

      <TouchableOpacity style={styles.button} onPress={analyzeText} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Analyze Message</Text>}
      </TouchableOpacity>

      {result && (
        <View style={[styles.resultBox, result.scam_score >= 60 ? styles.danger : styles.safe]}>
          <Text style={styles.resultTitle}>Verdict: {result.verdict}</Text>
          <Text style={styles.resultText}>Scam Score: {result.scam_score}%</Text>
          <Text style={styles.resultText}>Patterns found: {result.matches_found}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1e3a8a', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#4b5563', marginBottom: 30 },
  input: { width: '100%', height: 120, backgroundColor: '#fff', borderRadius: 10, padding: 15, fontSize: 16, borderWidth: 1, borderColor: '#d1d5db', marginBottom: 20, textAlignVertical: 'top' },
  button: { backgroundColor: '#2563eb', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultBox: { marginTop: 30, padding: 20, borderRadius: 10, width: '100%', alignItems: 'center' },
  danger: { backgroundColor: '#fee2e2', borderWidth: 1, borderColor: '#ef4444' },
  safe: { backgroundColor: '#d1fae5', borderWidth: 1, borderColor: '#10b981' },
  resultTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  resultText: { fontSize: 16, color: '#374151' },
});