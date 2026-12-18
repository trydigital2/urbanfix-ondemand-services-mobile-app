export interface SmartValveWebhookEvent {
  eventId: string;
  sensorLocation: string;
  flowRateLitersPerMin: number;
  continuousFlowMinutes: number;
  valveShutoffTriggered: boolean;
  recommendedTrade: 'MASTER_PLUMBER' | 'WATERPROOFING_SPECIALIST';
}

export interface LeakSeverityEvaluation {
  severity: 'NORMAL' | 'SLOW_DRIP_WARNING' | 'BURST_PIPE_CRITICAL';
  estimatedWaterLossLitersPerHour: number;
  autoDispatchEligible: boolean;
}

/**
 * Evaluates smart home water-valve telemetry webhooks to trigger emergency plumber dispatch.
 */
export function evaluateSmartValveLeakEvent(event: SmartValveWebhookEvent): LeakSeverityEvaluation {
  const estimatedWaterLossLitersPerHour = Math.round(event.flowRateLitersPerMin * 60);
  let severity: LeakSeverityEvaluation['severity'] = 'NORMAL';

  if (event.flowRateLitersPerMin >= 8.0 || event.valveShutoffTriggered) {
    severity = 'BURST_PIPE_CRITICAL';
  } else if (event.flowRateLitersPerMin >= 0.4 && event.continuousFlowMinutes >= 20) {
    severity = 'SLOW_DRIP_WARNING';
  }

  return {
    severity,
    estimatedWaterLossLitersPerHour,
    autoDispatchEligible: severity !== 'NORMAL',
  };
}

export function getSampleLeakWebhookEvent(): SmartValveWebhookEvent {
  return {
    eventId: 'WHK-VALVE-9041',
    sensorLocation: 'Utility Balcony Main Inlet Valve',
    flowRateLitersPerMin: 2.4,
    continuousFlowMinutes: 35,
    valveShutoffTriggered: true,
    recommendedTrade: 'MASTER_PLUMBER',
  };
}
