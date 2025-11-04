import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking
} from 'react-native';

export default function CardItem({ item }) {
  async function openUrl() {
    try {
      const supported = await Linking.canOpenURL(item.url);
      if (supported) await Linking.openURL(item.url);
      else console.warn('URL non supportée:', item.url);
    } catch (e) {
      console.warn('Erreur ouverture URL:', e);
    }
  }

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.desc}>{item.description}</Text>

        <View style={styles.row}>
          <TouchableOpacity
            onPress={openUrl}
            style={styles.button}
            accessibilityLabel={`Ouvrir ${item.title}`}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.buttonText}>Ouvrir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4
  },
  image: { width: 88, height: 88 },
  body: { flex: 1, padding: 10 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  desc: { color: '#555', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center' },
  button: {
    backgroundColor: '#3366ff',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginRight: 8
  },
  buttonText: { color: '#fff', fontWeight: '600' }
});