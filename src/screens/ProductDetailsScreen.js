import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  Text,
  View,
} from 'react-native';

import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { getProductById } from '../services/api';
import { styles } from '../styles/globalStyles';

export default function ProductDetailsScreen({ route }) {
  const { productId } = route.params;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadProduct() {
    try {
      setLoading(true);
      setError('');

      const data = await getProductById(productId);
      setProduct(data);
    } catch (err) {
      setError(
        'Não foi possível carregar os detalhes deste produto.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProduct();
  }, [productId]);

  if (loading) {
    return <Loading message="Carregando detalhes..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadProduct} />;
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.detailsContainer}
    >
      <View style={styles.detailsImageBox}>
        <Image
          source={{ uri: product.images?.[0] || product.thumbnail }}
          style={styles.detailsImage}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.detailsCategory}>
        {product.category}
      </Text>

      <Text style={styles.detailsTitle}>
        {product.title}
      </Text>

      <Text style={styles.detailsDescription}>
        {product.description}
      </Text>

      <View style={styles.priceBox}>
        <Text style={styles.detailsPrice}>
          R$ {Number(product.price).toFixed(2).replace('.', ',')}
        </Text>

        <Text style={styles.detailsDiscount}>
          {Number(product.discountPercentage).toFixed(0)}% de desconto
        </Text>
      </View>

      <View style={styles.infoRow}>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Avaliação</Text>
          <Text style={styles.infoValue}>
            ⭐ {Number(product.rating).toFixed(1)}
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Estoque</Text>
          <Text style={styles.infoValue}>
            {product.stock} unidades
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}