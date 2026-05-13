import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme/colors';
import { Service, Proposal, WorkHistory } from '../types';

interface ServiceCardProps {
  service: Service;
  onPress: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <Text style={styles.category}>{service.category}</Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: service.isActive ? colors.statusAccepted : colors.statusRejected },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              { color: service.isActive ? colors.statusAcceptedText : colors.statusRejectedText },
            ]}
          >
            {service.isActive ? 'Ativo' : 'Inativo'}
          </Text>
        </View>
      </View>

      <Text style={styles.title}>{service.title}</Text>

      <View style={styles.cardFooter}>
        <View>
          <Text style={styles.priceLabel}>R$ {service.pricePerHour}/h</Text>
          <Text style={styles.proposalsLabel}>{service.proposalsCount} propostas</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

interface ProposalCardProps {
  proposal: Proposal;
  onPress: () => void;
}

export const ProposalCard: React.FC<ProposalCardProps> = ({ proposal, onPress }) => {
  const getStatusColor = () => {
    switch (proposal.status) {
      case 'PENDING':
        return { bg: colors.statusPending, text: colors.statusPendingText };
      case 'ACCEPTED':
        return { bg: colors.statusAccepted, text: colors.statusAcceptedText };
      case 'REJECTED':
        return { bg: colors.statusRejected, text: colors.statusRejectedText };
      case 'NEGOTIATING':
        return { bg: colors.statusNegotiating, text: colors.statusNegotiatingText };
    }
  };

  const statusColor = getStatusColor();
  const statusLabel = {
    PENDING: 'Pendente',
    ACCEPTED: 'Aceita',
    REJECTED: 'Recusada',
    NEGOTIATING: 'Negociando',
  }[proposal.status];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <Text style={styles.category}>{proposal.serviceName}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor.bg }]}>
          <Text style={[styles.statusText, { color: statusColor.text }]}>{statusLabel}</Text>
        </View>
      </View>

      <Text style={styles.title}>{proposal.client.name}</Text>

      <View style={styles.cardFooter}>
        <Text style={styles.value}>R$ {proposal.offeredValue}</Text>
      </View>
    </TouchableOpacity>
  );
};

interface WorkHistoryCardProps {
  work: WorkHistory;
  onPress: () => void;
}

export const WorkHistoryCard: React.FC<WorkHistoryCardProps> = ({ work, onPress }) => {
  const getStatusColor = () => {
    switch (work.status) {
      case 'COMPLETED':
        return { bg: colors.statusAccepted, text: colors.statusAcceptedText };
      case 'IN_PROGRESS':
        return { bg: colors.statusNegotiating, text: colors.statusNegotiatingText };
      case 'CANCELLED':
        return { bg: colors.statusRejected, text: colors.statusRejectedText };
    }
  };

  const statusColor = getStatusColor();
  const statusLabel = {
    COMPLETED: 'Concluído',
    IN_PROGRESS: 'Em Andamento',
    CANCELLED: 'Cancelado',
  }[work.status];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <Text style={styles.category}>{work.serviceName}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor.bg }]}>
          <Text style={[styles.statusText, { color: statusColor.text }]}>{statusLabel}</Text>
        </View>
      </View>

      <Text style={styles.title}>{work.client.name}</Text>

      <View style={styles.ratingRow}>
        <Text style={styles.stars}>{'★'.repeat(Math.floor(work.rating))}{'☆'.repeat(5 - Math.floor(work.rating))}</Text>
        <Text style={styles.ratingValue}>{work.rating.toFixed(1)}</Text>
      </View>

      <Text style={styles.comment}>"{work.comment}"</Text>

      <View style={styles.cardFooter}>
        <Text style={styles.value}>R$ {work.value}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.md,
  },
  cardFooter: {
    marginTop: spacing.md,
  },
  priceLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.success,
  },
  proposalsLabel: {
    fontSize: 12,
    color: colors.foregroundSecondary,
    marginTop: spacing.xs,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.success,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.sm,
  },
  stars: {
    fontSize: 14,
    color: colors.warning,
    marginRight: spacing.xs,
  },
  ratingValue: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.foregroundSecondary,
  },
  comment: {
    fontSize: 12,
    color: colors.foregroundSecondary,
    fontStyle: 'italic',
    marginVertical: spacing.sm,
  },
});
