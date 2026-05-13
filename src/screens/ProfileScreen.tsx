import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components';
import { mockWorkHistory } from '../data/mockData';
import { colors, spacing, typography, borderRadius } from '../theme/colors';

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const profile = user.profile;
  const completedJobs = mockWorkHistory.filter((w) => w.status === 'COMPLETED').length;
  const averageRating =
    mockWorkHistory.length > 0
      ? mockWorkHistory.reduce((sum, w) => sum + w.rating, 0) / mockWorkHistory.length
      : 0;

  const handleLogout = () => {
    Alert.alert(
      'Sair da Conta',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Sair',
          onPress: logout,
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerLabel}>PERFIL</Text>
          <Text style={styles.headerTitle}>Meu Perfil Profissional</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile.name.charAt(0).toUpperCase()}</Text>
          </View>

          <Text style={styles.profileName}>{profile.name}</Text>
          <Text style={styles.profileSpecialty}>{profile.specialty}</Text>

          <View style={styles.ratingContainer}>
            <Text style={styles.stars}>★★★★★</Text>
            <Text style={styles.ratingValue}>{profile.rating.toFixed(1)}</Text>
          </View>

          <Text style={styles.bio}>{profile.bio}</Text>
        </View>

        {/* Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Estatísticas</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{profile.totalJobs}</Text>
              <Text style={styles.statLabel}>Trabalhos</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>{averageRating.toFixed(1)}</Text>
              <Text style={styles.statLabel}>Avaliação Média</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>{Math.round(profile.acceptanceRate * 100)}%</Text>
              <Text style={styles.statLabel}>Taxa Aceita</Text>
            </View>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações de Contato</Text>

          <View style={styles.contactCard}>
            <Text style={styles.contactLabel}>E-mail</Text>
            <Text style={styles.contactValue}>{profile.email}</Text>
          </View>

          {profile.phone && (
            <View style={styles.contactCard}>
              <Text style={styles.contactLabel}>Telefone</Text>
              <Text style={styles.contactValue}>{profile.phone}</Text>
            </View>
          )}
        </View>

        {/* Actions */}
        <View style={styles.actionsSection}>
          <Button
            title="Editar Perfil"
            onPress={() => Alert.alert('Em desenvolvimento', 'Edição de perfil em breve')}
            variant="primary"
          />

          <Button
            title="Alterar Foto"
            onPress={() => Alert.alert('Em desenvolvimento', 'Alteração de foto em breve')}
            variant="secondary"
          />

          <Button
            title="Sair da Conta"
            onPress={handleLogout}
            variant="danger"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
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
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  profileSpecialty: {
    fontSize: 14,
    color: colors.foregroundSecondary,
    marginBottom: spacing.md,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  stars: {
    fontSize: 16,
    color: colors.warning,
    marginRight: spacing.xs,
  },
  ratingValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.foreground,
  },
  bio: {
    fontSize: 13,
    color: colors.foregroundSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: 11,
    color: colors.foregroundSecondary,
    textAlign: 'center',
  },
  contactCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  contactLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.foregroundSecondary,
    marginBottom: spacing.xs,
  },
  contactValue: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.foreground,
  },
  actionsSection: {
    marginBottom: spacing.xl,
  },
});
