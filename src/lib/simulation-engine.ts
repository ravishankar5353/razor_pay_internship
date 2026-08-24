import { SyntheticPersona, SimulationResult } from '@/types';

export interface RevenueTwinInput {
  basePriceMultiplier: number; // 0.7 to 1.3 (e.g. 1.0 = normal)
  discountRatePercent: number; // 0 to 40%
  campaignSpendINR: number; // 0 to 50,000 INR
  inventoryFillRatePercent: number; // 50 to 100%
  targetSegmentWeight: number; // 1.0 to 2.5
  loyaltyMultiplier: number; // 1.0 to 3.0
}

export interface RevenueTwinProjection {
  projectedOrders: number;
  projectedRevenue: number;
  projectedAOV: number;
  projectedMarginPercent: number;
  projectedConversionRate: number;
  projectedRetentionRate: number;
  confidenceScore: number;
  label: string;
}

export function calculateRevenueTwin(input: RevenueTwinInput): RevenueTwinProjection {
  const baseTraffic = 30000;
  const baseConversion = 0.042; // 4.2%
  const baseAOV = 1800;
  const baseMargin = 0.32; // 32%

  // Price elasticity effect: lower price -> higher conversion, higher price -> lower conversion
  const priceIndex = input.basePriceMultiplier * (1 - input.discountRatePercent / 100);
  const elasticityFactor = Math.pow(1 / Math.max(0.5, priceIndex), 1.35);

  // Marketing spend effect
  const adTrafficMultiplier = 1 + Math.log10(1 + input.campaignSpendINR / 5000) * 0.45;

  // Inventory availability constraint
  const inventoryFactor = input.inventoryFillRatePercent / 100;

  // Loyalty and segment boost
  const loyaltyFactor = 1 + (input.loyaltyMultiplier - 1) * 0.12;
  const segmentFactor = 1 + (input.targetSegmentWeight - 1) * 0.15;

  // Final calculations
  const effectiveTraffic = baseTraffic * adTrafficMultiplier;
  const effectiveConversion = Math.min(
    0.15,
    baseConversion * elasticityFactor * inventoryFactor * segmentFactor
  );
  const projectedOrders = Math.round(effectiveTraffic * effectiveConversion);
  const projectedAOV = Math.round(baseAOV * priceIndex * loyaltyFactor);
  const projectedRevenue = Math.round(projectedOrders * projectedAOV);

  // Margin calculation
  const grossMargin = baseMargin - (input.discountRatePercent / 100) * 0.4;
  const projectedMarginPercent = Math.max(8, +(grossMargin * 100).toFixed(1));
  const projectedRetentionRate = Math.min(88, +(52 + input.loyaltyMultiplier * 8 + (1 - priceIndex) * 15).toFixed(1));

  return {
    projectedOrders,
    projectedRevenue,
    projectedAOV,
    projectedMarginPercent,
    projectedConversionRate: +(effectiveConversion * 100).toFixed(2),
    projectedRetentionRate,
    confidenceScore: 94.6,
    label: 'AI PROJECTION [SIMULATION MODEL v4.2]',
  };
}

export function runSyntheticCustomerSimulation(
  campaignDiscount: number,
  targetCategory: string
): SimulationResult {
  const personas: {
    type: SyntheticPersona['personaType'];
    name: string;
    weight: number;
    baseConv: number;
    baseAOV: number;
    margin: number;
    sens: number;
  }[] = [
    { type: 'budget shopper', name: 'Value Maximizer', weight: 1800, baseConv: 0.038, baseAOV: 850, margin: 22, sens: 1.8 },
    { type: 'premium buyer', name: 'Affluent Organic Buyer', weight: 1200, baseConv: 0.072, baseAOV: 3400, margin: 42, sens: 0.4 },
    { type: 'deal hunter', name: 'Flash Deal Seeker', weight: 1600, baseConv: 0.055, baseAOV: 1200, margin: 18, sens: 2.2 },
    { type: 'frequent buyer', name: 'Weekly Replenisher', weight: 1400, baseConv: 0.088, baseAOV: 1950, margin: 34, sens: 0.9 },
    { type: 'health-focused buyer', name: 'Holistic Wellness Advocate', weight: 1500, baseConv: 0.068, baseAOV: 2400, margin: 38, sens: 0.7 },
    { type: 'occasional buyer', name: 'Curious Explorer', weight: 900, baseConv: 0.024, baseAOV: 1450, margin: 29, sens: 1.1 },
    { type: 'price-sensitive buyer', name: 'Discount Triggered', weight: 800, baseConv: 0.041, baseAOV: 980, margin: 20, sens: 2.4 },
    { type: 'loyal customer', name: 'VIP Brand Advocate', weight: 500, baseConv: 0.125, baseAOV: 2900, margin: 36, sens: 0.5 },
    { type: 'churn-risk customer', name: 'Reactivation Candidate', weight: 300, baseConv: 0.015, baseAOV: 1300, margin: 25, sens: 1.6 },
  ];

  let totalSimUsers = 0;
  let totalSimRevenue = 0;
  let totalSimOrders = 0;
  let weightedMarginSum = 0;

  const personaResults: SyntheticPersona[] = personas.map((p, idx) => {
    totalSimUsers += p.weight;
    const discountMultiplier = 1 + (campaignDiscount / 100) * p.sens;
    const convRate = Math.min(0.25, p.baseConv * discountMultiplier);
    const convertedUsers = Math.round(p.weight * convRate);
    const personaRevenue = convertedUsers * p.baseAOV;
    totalSimOrders += convertedUsers;
    totalSimRevenue += personaRevenue;
    weightedMarginSum += personaRevenue * (p.margin / 100);

    return {
      id: `syn-persona-${idx + 1}`,
      name: p.name,
      personaType: p.type,
      count: p.weight,
      conversionRate: +(convRate * 100).toFixed(1),
      projectedRevenue: personaRevenue,
      projectedAOV: p.baseAOV,
      churnRisk: Math.max(2, Math.round(35 / discountMultiplier)),
      marginPercent: p.margin,
      receptivityScore: Math.min(99, Math.round(50 + (campaignDiscount * p.sens))),
    };
  });

  return {
    personaResults,
    totalSimulatedUsers: totalSimUsers,
    overallConversionRate: +((totalSimOrders / totalSimUsers) * 100).toFixed(2),
    totalProjectedRevenue: totalSimRevenue,
    projectedAOV: Math.round(totalSimRevenue / Math.max(1, totalSimOrders)),
    projectedMargin: Math.round((weightedMarginSum / totalSimRevenue) * 100),
    projectedChurnRate: 8.4,
    timestamp: new Date().toLocaleTimeString(),
  };
}

export interface RiskScenarioResult {
  scenarioName: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  projectedRevenueLossINR: number;
  affectedCustomersCount: number;
  automatedFallbackStrategy: string;
  recoveryEstimateHours: number;
  mitigationConfidenceScore: number;
}

export function simulateRiskScenario(scenarioType: string): RiskScenarioResult {
  switch (scenarioType) {
    case 'PAYMENT_OUTAGE':
      return {
        scenarioName: 'Primary Payment Gateway Disruption',
        severity: 'HIGH',
        projectedRevenueLossINR: 64000,
        affectedCustomersCount: 185,
        automatedFallbackStrategy: 'Auto-route 100% traffic to Secondary Redundant Razorpay UPI Cluster with zero session dropping.',
        recoveryEstimateHours: 0.1,
        mitigationConfidenceScore: 99.2,
      };
    case 'INVENTORY_SHORTAGE':
      return {
        scenarioName: 'Key High-Margin SKU Depletion',
        severity: 'MEDIUM',
        projectedRevenueLossINR: 28000,
        affectedCustomersCount: 92,
        automatedFallbackStrategy: 'Dynamically switch catalog bundles to highest-margin in-stock alternative + dispatch automated supplier PO.',
        recoveryEstimateHours: 4.5,
        mitigationConfidenceScore: 94.8,
      };
    case 'SUPPLIER_DISRUPTION':
      return {
        scenarioName: 'Primary Agro-Logistics Delivery Delay',
        severity: 'HIGH',
        projectedRevenueLossINR: 82000,
        affectedCustomersCount: 310,
        automatedFallbackStrategy: 'Rebalance fulfillment across regional hyper-local dark stores + notify customers with 50 loyalty apology points.',
        recoveryEstimateHours: 12.0,
        mitigationConfidenceScore: 91.5,
      };
    case 'CAMPAIGN_FAILURE':
      return {
        scenarioName: 'Campaign Creative Fatigue / Low CTR',
        severity: 'LOW',
        projectedRevenueLossINR: 15000,
        affectedCustomersCount: 450,
        automatedFallbackStrategy: 'Autonomous Multi-Agent Debate triggers creative copy refresh + audience retargeting tweak.',
        recoveryEstimateHours: 0.5,
        mitigationConfidenceScore: 96.0,
      };
    default:
      return {
        scenarioName: 'General Demand Fluctuation',
        severity: 'LOW',
        projectedRevenueLossINR: 12000,
        affectedCustomersCount: 75,
        automatedFallbackStrategy: 'Dynamic pricing micro-concessions adapt to hourly velocity.',
        recoveryEstimateHours: 1.0,
        mitigationConfidenceScore: 95.0,
      };
  }
}

export interface CrossMerchantComparison {
  merchantName: string;
  reliabilityScore: number;
  totalPrice: number;
  deliveryTimeMins: number;
  bundleCompatibilityScore: number;
  isAISelected: boolean;
  savingsVsMarket: number;
}

export function compareCrossMerchants(cartTotal: number): CrossMerchantComparison[] {
  return [
    {
      merchantName: 'Commerce AI OS Direct (Current Store)',
      reliabilityScore: 99.4,
      totalPrice: cartTotal,
      deliveryTimeMins: 25,
      bundleCompatibilityScore: 100,
      isAISelected: true,
      savingsVsMarket: Math.round(cartTotal * 0.18),
    },
    {
      merchantName: 'HyperMart Express',
      reliabilityScore: 94.2,
      totalPrice: Math.round(cartTotal * 1.12),
      deliveryTimeMins: 45,
      bundleCompatibilityScore: 82,
      isAISelected: false,
      savingsVsMarket: 0,
    },
    {
      merchantName: 'QuickBlink Pantry',
      reliabilityScore: 91.8,
      totalPrice: Math.round(cartTotal * 1.08),
      deliveryTimeMins: 30,
      bundleCompatibilityScore: 78,
      isAISelected: false,
      savingsVsMarket: Math.round(cartTotal * 0.04),
    },
  ];
}
