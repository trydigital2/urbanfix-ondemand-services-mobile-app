import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  evaluateSmartValveLeakEvent,
  getSampleLeakWebhookEvent,
} from '../utils/smartLeakWebhookEngine';

export const SmartValveAlertCard: React.FC = () => {
  const [dispatched, setDispatched] = useState(false);
  const event = getSampleLeakWebhookEvent();
  const evalResult = evaluateSmartValveLeakEvent(event);

  const handleDispatchPlumber = () => {
    setDispatched(true);
    Alert.alert(
      'Emergency Plumber Dispatched 🚰',
      `Express 25-min dispatch triggered for ${event.sensorLocation} (${evalResult.severity}).`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🚰 SMART VALVE WEBHOOK</Text>
        </View>
        <Text style={styles.sevText}>{evalResult.severity.replace(/_/g, ' ')}</Text>
      </View>

      <Text style={styles.title}>{event.sensorLocation}</Text>
      <Text style={styles.subtitle}>
        Abnormal flow: {event.flowRateLitersPerMin} L/min for {event.continuousFlowMinutes} mins
      </Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Valve State</Text>
          <Text style={[styles.metricVal, { color: colors.error }]}>
            {event.valveShutoffTriggered ? 'AUTO-CLOSED' : 'OPEN'}
          </Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Loss Rate</Text>
          <Text style={styles.metricVal}>{evalResult.estimatedWaterLossLitersPerHour} L/hr</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.dispatchBtn, dispatched && styles.dispatchBtnDone]}
        disabled={dispatched}
        onPress={handleDispatchPlumber}
        activeOpacity={0.8}
      >
        <Text style={styles.dispatchBtnText}>
          {dispatched ? '✓ Master Plumber En-Route' : 'Auto-Dispatch Express Plumber'}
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
    backgroundColor: '#FEE2E2',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#DC2626',
  },
  sevText: {
    fontSize: 10,
    color: '#DC2626',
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
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  metricCol: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 9,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  metricVal: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  dispatchBtn: {
    backgroundColor: '#DC2626',
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  dispatchBtnDone: {
    backgroundColor: colors.success,
  },
  dispatchBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
