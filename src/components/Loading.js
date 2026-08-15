import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function Loading({ message = 'Carregando...' }) {
  return (
    <View style={styles.centered}>
      <ActivityIndicator size="large" />
      <Text style={styles.loadingText}>{message}</Text>
    </View>
  );
}