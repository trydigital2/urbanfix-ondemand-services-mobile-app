import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  calculateSparePartsQuote,
  getSampleOemSpareParts,
} from '../utils/sparePartsCatalogEngine';

export const SparePartsQuoteCard: React.FC = () => {
  const [isAmcMember, setIsAmcMember] = useState(false);
  const parts = getSampleOemSpareParts();
  const quote = calculateSparePartsQuote(parts, isAmcMember);

  const handleApproveParts = () => {
    Alert.alert(
      'OEM Parts Approved',
      `Approved genuine spares totaling ₹${(quote.netPayablePaise / 100).toFixed(0)} (incl. 18% GST).`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🧰 OEM GENUINE SPARES</Text>
        </View>
        <Text style={styles.warrantyText}>Up to {quote.longestWarrantyMonths}m warranty</Text>
      </View>

      <Text style={styles.title}>Transparent Spare Parts Estimate</Text>
      <Text style={styles.subtitle}>Sealed factory components with digital serial tracking</Text>

      <View style={styles.partsList}>
        {parts.map((p) => (
          <View key={p.partCode} style={styles.partRow}>
            <View style={styles.partInfo}>
              <Text style={styles.partName}>{p.name}</Text>
              <Text style={styles.partMeta}>{p.oemBrand} • {p.oemWarrantyMonths}m warranty</Text>
            </View>
            <Text style={styles.partPrice}>₹{(p.unitPricePaise / 100).toFixed(0)}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.amcToggle}
        onPress={() => setIsAmcMember(!isAmcMember)}
        activeOpacity={0.8}
      >
        <Text style={styles.amcToggleText}>
          {isAmcMember ? '✓ AMC 15% Spares Discount Applied' : 'Apply 15% AMC Member Discount'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.approveBtn} onPress={handleApproveParts} activeOpacity={0.8}>
        <Text style={styles.approveBtnText}>
          Approve Parts Quote (₹{(quote.netPayablePaise / 100).toFixed(0)})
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
  warrantyText: {
    fontSize: typography.fontSize.xs,
    color: colors.success,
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
  partsList: {
    gap: 8,
    marginBottom: spacing.md,
  },
  partRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  partInfo: {
    flex: 1,
  },
  partName: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  partMeta: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  partPrice: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.heavy,
    color: colors.primary,
  },
  amcToggle: {
    marginBottom: spacing.sm,
    alignItems: 'center',
  },
  amcToggleText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
  },
  approveBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  approveBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
