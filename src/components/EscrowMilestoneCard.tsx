import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  EscrowMilestone,
  calculateEscrowSettlement,
  getSampleEscrowMilestones,
} from '../utils/escrowPayoutEngine';

export const EscrowMilestoneCard: React.FC = () => {
  const [milestones, setMilestones] = useState<EscrowMilestone[]>(getSampleEscrowMilestones());
  const breakdown = calculateEscrowSettlement('UFX-ESC-7712', milestones);

  const handleReleaseNext = () => {
    const nextLocked = milestones.find((m) => m.state === 'HELD_IN_ESCROW');
    if (!nextLocked) return;

    setMilestones((prev) =>
      prev.map((m) =>
        m.milestoneId === nextLocked.milestoneId ? { ...m, state: 'RELEASED_TO_ARTISAN' } : m
      )
    );
    Alert.alert(
      'Escrow Milestone Released',
      `₹${(nextLocked.amountPaise / 100).toFixed(0)} released for "${nextLocked.label}".`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🔒 ESCROW PAYMENT SHIELD</Text>
        </View>
        <Text style={styles.bookingText}>#{breakdown.bookingId}</Text>
      </View>

      <Text style={styles.title}>Milestone Escrow & Payout Ledger</Text>
      <Text style={styles.subtitle}>
        Locked: ₹{(breakdown.lockedAmountPaise / 100).toFixed(0)} • Released: ₹{(breakdown.releasedAmountPaise / 100).toFixed(0)}
      </Text>

      <View style={styles.list}>
        {milestones.map((m) => (
          <View key={m.milestoneId} style={styles.msRow}>
            <View style={styles.msInfo}>
              <Text style={styles.msLabel}>{m.label}</Text>
              <Text style={styles.msState}>{m.state.replace(/_/g, ' ')}</Text>
            </View>
            <Text style={styles.msAmount}>₹{(m.amountPaise / 100).toFixed(0)}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.releaseBtn, breakdown.lockedAmountPaise === 0 && styles.releaseBtnDone]}
        disabled={breakdown.lockedAmountPaise === 0}
        onPress={handleReleaseNext}
        activeOpacity={0.8}
      >
        <Text style={styles.releaseBtnText}>
          {breakdown.lockedAmountPaise === 0 ? '✓ All Milestones Settled' : 'Approve & Release Next Milestone'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    marginVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  badge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  bookingText: {
    fontSize: typography.fontSize.xs,
    color: colors.textMuted,
  },
  title: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  list: {
    gap: 8,
    marginBottom: spacing.md,
  },
  msRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  msInfo: {
    flex: 1,
  },
  msLabel: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  msState: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  msAmount: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.heavy,
    color: colors.primary,
  },
  releaseBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  releaseBtnDone: {
    backgroundColor: colors.success,
  },
  releaseBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
