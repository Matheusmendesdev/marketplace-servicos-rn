import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { WorkHistoryCard, FilterChip } from '../components';
import { mockWorkHistory } from '../data/mockData';
import { WorkStatus } from '../types';
import { colors, spacing, typography } from '../theme/colors';

export const HistoryScreen: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<WorkStatus | null>(null);

  const filteredHistory = useMemo(() => {
    if (!filterStatus) return mockWorkHistory;
    return mockWorkHistory.filter((w) => w.status === filterStatus);
  }, [filterStatus]);

  const filters = [
    { label: 'Todos', value: null },
    { label: 'Concluídos', value: WorkStatus.COMPLETED },
    { label: 'Em Andamento', value: WorkStatus.IN_PROGRESS },
    { label: 'Cancelados', value: WorkStatus.CANCELLED },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>DESEMPENHO</Text>
        <Text style={styles.headerTitle}>Histórico de Trabalhos</Text>
        <Text style={styles.headerSubtitle}>
          {filteredHistory.length} trabalho{filteredHistory.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersContainer}
      >
        {filters.map((filter) => (
          <FilterChip
            key={String(filter.value)}
            label={filter.label}
            isSelected={filterStatus === filter.value}
            onPress={() => setFilterStatus(filter.value)}
          />
        ))}
      </ScrollView>

      <FlatList
        data={filteredHistory}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WorkHistoryCard
            work={item}
            onPress={() => {
              // TODO: Navigate to work detail
            }}
          />
        )}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhum trabalho neste filtro</Text>
          </View>
        }
      />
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
  filtersContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
  },
  emptyText: {
    fontSize: 16,
    color: colors.foregroundSecondary,
  },
});
