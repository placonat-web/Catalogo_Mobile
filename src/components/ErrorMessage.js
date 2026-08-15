import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <View style={styles.centered}>
      <Text style={styles.errorTitle}>Ops! Algo deu errado.</Text>
      <Text style={styles.errorText}>{message}</Text>

      {onRetry && (
        <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
          <Text style={styles.retryButtonText}>Tentar novamente</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}