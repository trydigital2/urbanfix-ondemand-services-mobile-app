export type EscrowMilestoneState = 'HELD_IN_ESCROW' | 'INSPECTION_PASSED' | 'RELEASED_TO_ARTISAN' | 'DISPUTED';

export interface EscrowMilestone {
  milestoneId: string;
  label: string;
  amountPaise: number;
  state: EscrowMilestoneState;
}

export interface EscrowSettlementBreakdown {
  bookingId: string;
  totalJobAmountPaise: number;
  platformFeePaise: number;
  artisanNetPayoutPaise: number;
  releasedAmountPaise: number;
  lockedAmountPaise: number;
  milestones: EscrowMilestone[];
}

/**
 * Computes integer-paise escrow milestone hold & artisan payout split (12% platform fee).
 */
export function calculateEscrowSettlement(
  bookingId: string,
  milestones: EscrowMilestone[]
): EscrowSettlementBreakdown {
  const totalJobAmountPaise = milestones.reduce((sum, m) => sum + m.amountPaise, 0);
  const platformFeePaise = Math.round(totalJobAmountPaise * 0.12);
  const artisanNetPayoutPaise = totalJobAmountPaise - platformFeePaise;

  const releasedAmountPaise = milestones
    .filter((m) => m.state === 'RELEASED_TO_ARTISAN')
    .reduce((sum, m) => sum + m.amountPaise, 0);

  const lockedAmountPaise = totalJobAmountPaise - releasedAmountPaise;

  return {
    bookingId,
    totalJobAmountPaise,
    platformFeePaise,
    artisanNetPayoutPaise,
    releasedAmountPaise,
    lockedAmountPaise,
    milestones,
  };
}

export function getSampleEscrowMilestones(): EscrowMilestone[] {
  return [
    { milestoneId: 'MS-1', label: 'Diagnostic & Visit Check-in', amountPaise: 29900, state: 'RELEASED_TO_ARTISAN' },
    { milestoneId: 'MS-2', label: 'Compressor & Coil Deep Clean', amountPaise: 60000, state: 'HELD_IN_ESCROW' },
    { milestoneId: 'MS-3', label: 'Post-Service Cooling Verification', amountPaise: 30000, state: 'HELD_IN_ESCROW' },
  ];
}
