import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  calculateAmcValueSummary,
  getSampleAmcPlan,
} from '../utils/amcSubscriptionEngine';

export const AmcMembershipCard: React.FC = () => {
  const [plan, setPlan] = useState(getSampleAmcPlan());
  const roi = calculateAmcValueSummary(plan);

  const handleSchedulePreventive = () => {
    if (roi.remainingFreeVisits <= 0) return;
    setPlan((prev) => ({ ...prev, completedVisits: prev.completedVisits + 1 }));
    Alert.alert(
      'Preventive Visit Booked',
      `Booked 1 of your remaining free AMC inspections (${plan.prioritySlaHours}h priority SLA).`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>⭐ {plan.tier.replace(/_/g, ' ')}</Text>
        </View>
        <Text style={styles.planText}>{roi.roiMultiplier}x Value</Text>
      </View>

      <Text style={styles.title}>Annual Home Care Membership</Text>
      <Text style={styles.subtitle}>
        {plan.coveredAppliancesCount} appliances covered • {plan.sparesDiscountPercent}% off OEM spares
      </Text>

      <View style={styles.statsBox}>
        <View style={styles.statCol}>
          <Text style={styles.statLabel}>Free Visits Left</Text>
          <Text style={[styles.statVal, { color: colors.primary }]}>{roi.remainingFreeVisits}</Text>
        </View>
        <View style={styles.statCol}>
          <Text style={styles.statLabel}>Annual Savings</Text>
          <Text style={[styles.statVal, { color: colors.success }]}>
            ₹{(roi.netAnnualSavingsPaise / 100).toFixed(0)}
          </Text>
        </View>
        <View style={styles.statCol}>
          <Text style={styles.statLabel}>Priority SLA</Text>
          <Text style={styles.statVal}>{plan.prioritySlaHours} Hours</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.bookBtn, roi.remainingFreeVisits === 0 && styles.bookBtnDisabled]}
        disabled={roi.remainingFreeVisits === 0}
        onPress={handleSchedulePreventive}
        activeOpacity={0.8}
      >
        <Text style={styles.bookBtnText}>
          {roi.remainingFreeVisits === 0 ? 'All Annual Visits Used' : 'Schedule Free Preventive Visit (₹0)'}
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
    backgroundColor: '#FEF3C7',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#D97706',
  },
  planText: {
    fontSize: typography.fontSize.xs,
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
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
  statsBox: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  statCol: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 9,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  statVal: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.heavy,
    color: colors.textPrimary,
    marginTop: 2,
  },
  bookBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  bookBtnDisabled: {
    backgroundColor: colors.textMuted,
  },
  bookBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
