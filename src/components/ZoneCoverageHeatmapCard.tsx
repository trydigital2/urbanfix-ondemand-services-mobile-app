import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  evaluateZoneRosterLoad,
  getSampleZoneClusters,
} from '../utils/zoneRosterEngine';

export const ZoneCoverageHeatmapCard: React.FC = () => {
  const zones = getSampleZoneClusters();
  const summary = evaluateZoneRosterLoad(zones);

  const handleRebalance = () => {
    Alert.alert(
      'Shift Rebalance Dispatched',
      `Routing 3 standby technicians toward ${summary.bottleneckZoneName || 'high-demand sectors'}.`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🗺️ ZONE ROSTER COVERAGE</Text>
        </View>
        <Text style={styles.utilText}>{summary.utilizationPercent}% Load</Text>
      </View>

      <Text style={styles.title}>Hyperlocal Technician Shift Roster</Text>
      <Text style={styles.subtitle}>
        {summary.totalArtisans} active technicians • {summary.totalQueue} live service jobs
      </Text>

      <View style={styles.list}>
        {zones.map((z) => (
          <View key={z.zoneId} style={styles.zoneRow}>
            <View style={styles.zoneInfo}>
              <Text style={styles.zoneName}>{z.zoneName}</Text>
              <Text style={styles.zoneMeta}>
                {z.activeArtisansCount} pros • Queue {z.openBookingsQueue}
              </Text>
            </View>
            <Text style={styles.waitText}>{z.avgDispatchWaitMinutes}m wait</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.rebalanceBtn} onPress={handleRebalance} activeOpacity={0.8}>
        <Text style={styles.rebalanceText}>Rebalance Standby Shift Pros</Text>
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
  utilText: {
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
  list: {
    gap: 8,
    marginBottom: spacing.md,
  },
  zoneRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  zoneInfo: {
    flex: 1,
  },
  zoneName: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  zoneMeta: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  waitText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.heavy,
    color: colors.warning,
  },
  rebalanceBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  rebalanceText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
