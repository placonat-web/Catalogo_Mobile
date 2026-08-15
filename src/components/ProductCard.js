import React from 'react';
import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from '../styles/globalStyles';

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity
      style={styles.productCard}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: product.thumbnail || product.images?.[0] }}
        style={styles.productImage}
        resizeMode="contain"
      />

      <View style={styles.productInfo}>
        <Text style={styles.productTitle} numberOfLines={2}>
          {product.title}
        </Text>

        <Text style={styles.productCategory}>
          {product.category}
        </Text>

        <Text style={styles.productPrice}>
          R$ {Number(product.price).toFixed(2).replace('.', ',')}
        </Text>

        <Text style={styles.discount}>
          {Number(product.discountPercentage).toFixed(0)}% OFF
        </Text>
      </View>
    </TouchableOpacity>
  );
}