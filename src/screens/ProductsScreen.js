import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';

import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import {
  FEMALE_CATEGORIES,
  getProductsByCategories,
  MALE_CATEGORIES,
} from '../services/api';
import { logout } from '../store/userSlice';
import { styles } from '../styles/globalStyles';

const tabs = [
  {
    key: 'male',
    label: 'Masculino',
    categories: MALE_CATEGORIES,
  },
  {
    key: 'female',
    label: 'Feminino',
    categories: FEMALE_CATEGORIES,
  },
];

export default function ProductsScreen({ navigation }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);

  const [activeTab, setActiveTab] = useState('male');
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const activeConfig = tabs.find((tab) => tab.key === activeTab);

  const loadProducts = useCallback(
    async (isRefresh = false) => {
      try {
        setError('');
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const data = await getProductsByCategories(activeConfig.categories);
        setProducts(data);
      } catch (err) {
        setError(
          'Não foi possível carregar os produtos. Verifique sua conexão e tente novamente.'
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [activeConfig.categories]
  );

  useEffect(() => {
    setSelectedCategory('all');
    loadProducts();
  }, [activeTab, loadProducts]);

  useFocusEffect(
    useCallback(() => {
      return undefined;
    }, [])
  );

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;

    return products.filter(
      (product) => product.category === selectedCategory
    );
  }, [products, selectedCategory]);

  const categoryOptions = ['all', ...activeConfig.categories];

  function handleLogout() {
    dispatch(logout());
  }

  if (loading) {
    return <Loading message="Buscando produtos..." />;
  }

  if (error && products.length === 0) {
    return <ErrorMessage message={error} onRetry={() => loadProducts()} />;
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Olá, {user?.name || 'usuário'}!</Text>
          <Text style={styles.headerTitle}>Nosso catálogo</Text>
        </View>

        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[
              styles.tab,
              activeTab === tab.key && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.key && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadProducts(true)}
          />
        }
        ListHeaderComponent={
          <View>
            <Text style={styles.sectionTitle}>
              Categorias
            </Text>

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={categoryOptions}
              keyExtractor={(item) => item}
              contentContainerStyle={styles.categoryList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => setSelectedCategory(item)}
                  style={[
                    styles.categoryChip,
                    selectedCategory === item &&
                      styles.categoryChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryChipText,
                      selectedCategory === item &&
                        styles.categoryChipTextActive,
                    ]}
                  >
                    {item === 'all' ? 'Todos' : item}
                  </Text>
                </TouchableOpacity>
              )}
            />

            {error ? (
              <Text style={styles.refreshWarning}>{error}</Text>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('ProductDetails', {
                productId: item.id,
              })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              Nenhum produto encontrado nesta categoria.
            </Text>
          </View>
        }
      />
    </View>
  );
}