import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { ProposalCard, FilterChip } from '../components';
import { mockProposals } from '../data/mockData';
import { ProposalStatus } from '../types';
import { colors, spacing, typography } from '../theme/colors';

export const ProposalsScreen: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<ProposalStatus | null>(null);

  const filteredProposals = useMemo(() => {
    if (!filterStatus) return mockProposals;
    return mockProposals.filter((p) => p.status === filterStatus);
  }, [filterStatus]);

  const filters = [
    { label: 'Todas', value: null },
    { label: 'Pendentes', value: ProposalStatus.PENDING },
    { label: 'Aceitas', value: ProposalStatus.ACCEPTED },
    { label: 'Recusadas', value: ProposalStatus.REJECTED },
    { label: 'Negociando', value: ProposalStatus.NEGOTIATING },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>OPORTUNIDADES</Text>
        <Text style={styles.headerTitle}>Propostas Recebidas</Text>
        <Text style={styles.headerSubtitle}>
          {filteredProposals.length} proposta{filteredProposals.length !== 1 ? 's' : ''}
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
        data={filteredProposals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProposalCard
            proposal={item}
            onPress={() => {
              // TODO: Navigate to proposal detail
            }}
          />
        )}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhuma proposta neste filtro</Text>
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
