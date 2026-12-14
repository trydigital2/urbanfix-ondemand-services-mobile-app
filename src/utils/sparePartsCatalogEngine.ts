export interface SparePartItem {
  partCode: string;
  name: string;
  oemBrand: string;
  unitPricePaise: number;
  oemWarrantyMonths: number;
  inStockAtHub: boolean;
}

export interface SparePartsQuoteSummary {
  partsSubtotalPaise: number;
  gst18Paise: number;
  installationDiscountPaise: number;
  netPayablePaise: number;
  longestWarrantyMonths: number;
}

/**
 * Calculates itemized OEM spare parts quotation with 18% GST and AMC member installation discount.
 */
export function calculateSparePartsQuote(
  parts: SparePartItem[],
  isAmcMember: boolean = false
): SparePartsQuoteSummary {
  const partsSubtotalPaise = parts.reduce((sum, p) => sum + p.unitPricePaise, 0);
  const installationDiscountPaise = isAmcMember ? Math.round(partsSubtotalPaise * 0.15) : 0;
  const taxableBase = Math.max(0, partsSubtotalPaise - installationDiscountPaise);
  const gst18Paise = Math.round(taxableBase * 0.18);
  const netPayablePaise = taxableBase + gst18Paise;
  const longestWarrantyMonths =
    parts.length > 0 ? Math.max(...parts.map((p) => p.oemWarrantyMonths)) : 0;

  return {
    partsSubtotalPaise,
    gst18Paise,
    installationDiscountPaise,
    netPayablePaise,
    longestWarrantyMonths,
  };
}

export function getSampleOemSpareParts(): SparePartItem[] {
  return [
    {
      partCode: 'OEM-DK-CAP-45',
      name: 'Dual Run Inverter Capacitor (45+5 uF)',
      oemBrand: 'Daikin Genuine Spares',
      unitPricePaise: 68000,
      oemWarrantyMonths: 12,
      inStockAtHub: true,
    },
    {
      partCode: 'OEM-RO-MEM-80',
      name: 'High-Recovery RO TFC Membrane (80 GPD)',
      oemBrand: 'Kent Certified OEM',
      unitPricePaise: 145000,
      oemWarrantyMonths: 6,
      inStockAtHub: true,
    },
  ];
}
