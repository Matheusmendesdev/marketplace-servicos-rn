import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { ServiceCard, Button } from '../components';
import { mockServices } from '../data/mockData';
import { colors, spacing, typography } from '../theme/colors';

export const ServicesScreen: React.FC = () => {
  const [services] = useState(mockServices);

  const handleAddService = () => {
    // TODO: Navigate to add service screen
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>MEUS SERVIÇOS</Text>
        <Text style={styles.headerTitle}>Serviços Cadastrados</Text>
        <Text style={styles.headerSubtitle}>{services.length} serviço(s)</Text>
      </View>

      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ServiceCard
            service={item}
            onPress={() => {
              // TODO: Navigate to service detail
            }}
          />
        )}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />

      <View style={styles.footer}>
        <Button
          title="+ Adicionar Novo Serviço"
          onPress={handleAddService}
          variant="primary"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    backgroundColor: colors.background,
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.foregroundSecondary,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
