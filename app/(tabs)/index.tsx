import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Alert,
  RefreshControl,
} from 'react-native';
import { useServicesViewModel } from '@/src/viewmodels';
import { ServiceCard, Button } from '@/src/components';
import { colors, spacing } from '@/src/theme/colors';

export default function ServicesScreen() {
  const { services, loading, error, toggleServiceStatus, deleteService, clearError } =
    useServicesViewModel();
  const [refreshing, setRefreshing] = useState(false);

  const handleToggleStatus = async (serviceId: string) => {
    await toggleServiceStatus(serviceId);
  };

  const handleDeleteService = (serviceId: string, title: string) => {
    Alert.alert(
      'Deletar Serviço',
      `Tem certeza que deseja deletar "${title}"?`,
      [
        { text: 'Cancelar', onPress: () => {}, style: 'cancel' },
        {
          text: 'Deletar',
          onPress: () => deleteService(serviceId),
          style: 'destructive',
        },
      ]
    );
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setRefreshing(false);
  };

  const handleAddService = () => {
    Alert.alert('Novo Serviço', 'Funcionalidade em desenvolvimento');
  };

  return (
    <SafeAreaView style={styles.container}>
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <FlatList
        data={services}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ServiceCard
            service={item}
            onToggleStatus={() => handleToggleStatus(item.id)}
            onDelete={() => handleDeleteService(item.id, item.title)}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Meus Serviços</Text>
            <Text style={styles.subtitle}>{services.length} serviço(s) cadastrado(s)</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Nenhum serviço cadastrado</Text>
            <Button
              title="+ Adicionar Serviço"
              onPress={handleAddService}
              variant="primary"
              style={styles.addButton}
            />
          </View>
        }
        ListFooterComponent={
          services.length > 0 ? (
            <View style={styles.footer}>
              <Button
                title="+ Adicionar Novo Serviço"
                onPress={handleAddService}
                variant="secondary"
                style={styles.footerButton}
              />
            </View>
          ) : null
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        scrollEnabled={true}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  errorBanner: {
    backgroundColor: colors.error,
    padding: spacing.md,
  },
  errorText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: '500',
  },
  listContent: {
    padding: spacing.md,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: colors.foregroundSecondary,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  emptyText: {
    fontSize: 16,
    color: colors.foregroundSecondary,
    marginBottom: spacing.md,
  },
  addButton: {
    marginTop: spacing.md,
  },
  footer: {
    paddingVertical: spacing.lg,
  },
  footerButton: {
    marginBottom: spacing.md,
  },
});
