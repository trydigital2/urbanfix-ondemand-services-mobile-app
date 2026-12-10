export type AmcPlanTier = 'SILVER_ESSENTIAL' | 'GOLD_COMPREHENSIVE' | 'PLATINUM_ZERO_DEDUCTIBLE';

export interface AmcSubscriptionPlan {
  planId: string;
  tier: AmcPlanTier;
  annualFeePaise: number;
  preventiveVisitsIncluded: number;
  completedVisits: number;
  sparesDiscountPercent: number;
  prioritySlaHours: number;
  coveredAppliancesCount: number;
}

export interface AmcRoiSummary {
  annualFeeFormatted: string;
  estimatedStandAloneCostPaise: number;
  netAnnualSavingsPaise: number;
  remainingFreeVisits: number;
  roiMultiplier: number;
}

/**
 * Calculates Annual Maintenance Contract (AMC) savings against pay-per-visit rates.
 */
export function calculateAmcValueSummary(plan: AmcSubscriptionPlan): AmcRoiSummary {
  const avgVisitCostPaise = 79900; // ₹799 per standard visit
  const estimatedStandAloneCostPaise =
    plan.preventiveVisitsIncluded * avgVisitCostPaise * Math.max(1, plan.coveredAppliancesCount);
  const netAnnualSavingsPaise = Math.max(0, estimatedStandAloneCostPaise - plan.annualFeePaise);
  const remainingFreeVisits = Math.max(0, plan.preventiveVisitsIncluded - plan.completedVisits);
  const roiMultiplier =
    Math.round((estimatedStandAloneCostPaise / Math.max(1, plan.annualFeePaise)) * 10) / 10;

  return {
    annualFeeFormatted: `₹${(plan.annualFeePaise / 100).toFixed(0)}`,
    estimatedStandAloneCostPaise,
    netAnnualSavingsPaise,
    remainingFreeVisits,
    roiMultiplier,
  };
}

export function getSampleAmcPlan(): AmcSubscriptionPlan {
  return {
    planId: 'AMC-GOLD-2026',
    tier: 'GOLD_COMPREHENSIVE',
    annualFeePaise: 349900, // ₹3,499/year
    preventiveVisitsIncluded: 4,
    completedVisits: 1,
    sparesDiscountPercent: 20,
    prioritySlaHours: 2,
    coveredAppliancesCount: 2,
  };
}
