export interface ServiceZoneCluster {
  zoneId: string;
  zoneName: string;
  activeArtisansCount: number;
  openBookingsQueue: number;
  avgDispatchWaitMinutes: number;
}

export interface ZoneLoadSummary {
  totalArtisans: number;
  totalQueue: number;
  utilizationPercent: number;
  bottleneckZoneName?: string;
}

/**
 * Evaluates hyperlocal artisan shift utilization and detects overloaded service zones.
 */
export function evaluateZoneRosterLoad(zones: ServiceZoneCluster[]): ZoneLoadSummary {
  const totalArtisans = zones.reduce((s, z) => s + z.activeArtisansCount, 0);
  const totalQueue = zones.reduce((s, z) => s + z.openBookingsQueue, 0);
  const capacity = Math.max(1, totalArtisans * 2);
  const utilizationPercent = Math.min(100, Math.round((totalQueue / capacity) * 100));

  const bottleneck = [...zones].sort(
    (a, b) => b.avgDispatchWaitMinutes - a.avgDispatchWaitMinutes
  )[0];

  return {
    totalArtisans,
    totalQueue,
    utilizationPercent,
    bottleneckZoneName: bottleneck?.avgDispatchWaitMinutes > 25 ? bottleneck.zoneName : undefined,
  };
}

export function getSampleZoneClusters(): ServiceZoneCluster[] {
  return [
    { zoneId: 'ZN-GGN-DLF', zoneName: 'DLF Phase 1-4 & CyberCity', activeArtisansCount: 18, openBookingsQueue: 22, avgDispatchWaitMinutes: 14 },
    { zoneId: 'ZN-GGN-SOH', zoneName: 'Sohna Road & Golf Course Ext', activeArtisansCount: 11, openBookingsQueue: 21, avgDispatchWaitMinutes: 29 },
  ];
}
