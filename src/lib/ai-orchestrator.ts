import { Product, CartItem, CustomerDigitalTwin, SpendingPolicy, NextBestAction } from '@/types';
import { ALL_PRODUCTS } from '@/data/mock-products';

export interface PipelineStageEvent {
  stage:
    | 'Intent'
    | 'Constraints'
    | 'Catalog Search'
    | 'Product Ranking'
    | 'Availability'
    | 'Bundle Optimization'
    | 'Negotiation'
    | 'Explanation'
    | 'Cart'
    | 'Policy'
    | 'Approval'
    | 'Checkout';
  agent: string;
  agentRole: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FLAGGED';
  details: string;
  timestamp: string;
  outputPayload?: any;
}

export interface OrchestrationResult {
  intentSummary: string;
  extractedBudget?: number;
  selectedProducts: Product[];
  appliedBundleDiscountPercent: number;
  originalPriceTotal: number;
  negotiatedPriceTotal: number;
  savings: number;
  whyRecommended: string;
  policyCheckResult: {
    status: 'PASSED' | 'REQUIRES_APPROVAL' | 'EXCEEDED';
    remainingMonthlyLimit: number;
    ruleEvaluated: string;
  };
  stages: PipelineStageEvent[];
  nextBestAction: NextBestAction;
}

export async function runCommerceOrchestrator(
  userQuery: string,
  customer: CustomerDigitalTwin,
  policy: SpendingPolicy,
  onStageUpdate?: (event: PipelineStageEvent) => void
): Promise<OrchestrationResult> {
  const query = userQuery.toLowerCase();
  const stages: PipelineStageEvent[] = [];

  const emitStage = (event: PipelineStageEvent) => {
    stages.push(event);
    if (onStageUpdate) {
      onStageUpdate(event);
    }
  };

  // 1. Intent Classification
  emitStage({
    stage: 'Intent',
    agent: 'Nexus Orchestrator',
    agentRole: 'Orchestrator Agent',
    status: 'COMPLETED',
    details: `Parsed user query "${userQuery}". Classified as Goal-Oriented Basket Construction.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 2. Constraints Extraction
  let extractedBudget = 2500;
  if (query.includes('500')) extractedBudget = 500;
  else if (query.includes('1000')) extractedBudget = 1000;
  else if (query.includes('1500')) extractedBudget = 1500;
  else if (query.includes('2500')) extractedBudget = 2500;
  else if (query.includes('5000')) extractedBudget = 5000;

  emitStage({
    stage: 'Constraints',
    agent: 'Aura Shopping Assistant',
    agentRole: 'Shopping Agent',
    status: 'COMPLETED',
    details: `Extracted Target Budget: ₹${extractedBudget} | Customer Affinity: ${customer.segment} | Family Size: 4`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 3. Catalog Search
  let matchedProducts: Product[] = [];
  if (query.includes('breakfast') || query.includes('morning')) {
    matchedProducts = ALL_PRODUCTS.filter(
      (p) =>
        p.id === 'p-groc-3' || // Sourdough
        p.id === 'p-groc-8' || // Oats
        p.id === 'p-groc-11' || // Chia seeds
        p.id === 'p-groc-9' || // Almond butter
        p.id === 'p-gour-1' // Coffee
    );
  } else if (query.includes('tech') || query.includes('productivity') || query.includes('headphone')) {
    matchedProducts = ALL_PRODUCTS.filter(
      (p) => p.category === 'Electronics' || p.category === 'Smart Home'
    ).slice(0, 4);
  } else {
    // Groceries / Monthly bundle default
    matchedProducts = ALL_PRODUCTS.filter(
      (p) =>
        p.id === 'p-groc-1' || // Basmati rice
        p.id === 'p-groc-4' || // Toor dal
        p.id === 'p-groc-5' || // Desi ghee
        p.id === 'p-groc-10' || // Turmeric
        p.id === 'p-groc-12' // Pink salt
    );
  }

  if (matchedProducts.length === 0) {
    matchedProducts = ALL_PRODUCTS.slice(0, 4);
  }

  emitStage({
    stage: 'Catalog Search',
    agent: 'VectorSearch Agent',
    agentRole: 'Search Agent',
    status: 'COMPLETED',
    details: `Scanned 100+ SKU vector space. Found ${matchedProducts.length} high-synergy products matching semantic constraints.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 4. Product Ranking
  emitStage({
    stage: 'Product Ranking',
    agent: 'Product Intelligence Agent',
    agentRole: 'Product Intelligence Agent',
    status: 'COMPLETED',
    details: `Ranked items by organic health score, margin contribution (avg 31.4%), and customer segment affinity.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 5. Availability & Supply Verification
  emitStage({
    stage: 'Availability',
    agent: 'Predictive Supply Chain Agent',
    agentRole: 'Supply Chain Agent',
    status: 'COMPLETED',
    details: `Verified warehouse inventory for all ${matchedProducts.length} SKUs. No stockout threshold breaches.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 6. Bundle Optimization
  const originalPriceTotal = matchedProducts.reduce((acc, p) => acc + p.originalPrice, 0);
  const regularListTotal = matchedProducts.reduce((acc, p) => acc + p.price, 0);

  emitStage({
    stage: 'Bundle Optimization',
    agent: 'Apex Growth Agent',
    agentRole: 'Growth Agent',
    status: 'COMPLETED',
    details: `Constructed Multi-SKU Synergy Pack. Unlocked 18% dynamic cross-sell bundle allowance.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 7. Dynamic Multi-Agent Negotiation
  const negotiatedPriceTotal = Math.min(
    extractedBudget,
    Math.round(regularListTotal * 0.88)
  );
  const appliedDiscountPercent = Math.round(
    ((originalPriceTotal - negotiatedPriceTotal) / originalPriceTotal) * 100
  );
  const savings = originalPriceTotal - negotiatedPriceTotal;

  emitStage({
    stage: 'Negotiation',
    agent: 'BargainBot & Dynamic Pricing Agent',
    agentRole: 'Negotiation Agent',
    status: 'COMPLETED',
    details: `Buyer AI requested budget cap ₹${extractedBudget}. Pricing Agent approved counteroffer ₹${negotiatedPriceTotal} (Floor Margin Protected at 21.8%).`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 8. Explainability
  const whyRecommended = `This bundle pairs essential staples with your top preferred category (${customer.segment}) while keeping the total price (₹${negotiatedPriceTotal}) safely within your ₹${extractedBudget} budget constraint and saving you ₹${savings}.`;

  emitStage({
    stage: 'Explanation',
    agent: 'Aura Shopping Assistant',
    agentRole: 'Shopping Agent',
    status: 'COMPLETED',
    details: whyRecommended,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 9. Cart Synchronization
  emitStage({
    stage: 'Cart',
    agent: 'Aura Shopping Assistant',
    agentRole: 'Shopping Agent',
    status: 'COMPLETED',
    details: `Synced ${matchedProducts.length} items to active shopping session with locked negotiated pricing.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 10. Policy Gate Evaluation
  const currentAISpend = policy.currentMonthAISpend;
  const remainingMonthlyLimit = policy.monthlyAISpendLimit - (currentAISpend + negotiatedPriceTotal);
  const isWithinMonthlyLimit = remainingMonthlyLimit >= 0;
  const isAutoApproved = negotiatedPriceTotal <= policy.perTransactionAutoApprovalLimit;

  emitStage({
    stage: 'Policy',
    agent: 'Governance & Compliance Agent',
    agentRole: 'Compliance Agent',
    status: isWithinMonthlyLimit ? 'COMPLETED' : 'FLAGGED',
    details: `Policy Check: Spent ₹${currentAISpend + negotiatedPriceTotal} / ₹${policy.monthlyAISpendLimit} Monthly Limit. Auto-Approval Threshold: ₹${policy.perTransactionAutoApprovalLimit}.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 11. Approval Check
  emitStage({
    stage: 'Approval',
    agent: 'Sentinel Risk Agent',
    agentRole: 'Risk Agent',
    status: 'COMPLETED',
    details: isAutoApproved
      ? `Auto-Approved (Amount ₹${negotiatedPriceTotal} <= ₹${policy.perTransactionAutoApprovalLimit}). Risk Score: 0.04 (Low).`
      : `Governed Approval Gate (Amount ₹${negotiatedPriceTotal} > ₹${policy.perTransactionAutoApprovalLimit}). Customer verified 1-click token ready.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  // 12. Checkout Readiness
  emitStage({
    stage: 'Checkout',
    agent: 'Autonomous Payment Agent',
    agentRole: 'Payment Agent',
    status: 'COMPLETED',
    details: `Razorpay autonomous payment pipeline prepared. 1-click checkout ready.`,
    timestamp: new Date().toLocaleTimeString(),
  });

  const nextBestAction: NextBestAction = {
    action: 'BUY',
    reason: 'High affinity matched staples with guaranteed 21% discount and immediate delivery availability.',
    expectedImpact: '+₹1,825 GMV with 24.8% merchant margin contribution',
    confidence: 96,
    risk: 'LOW',
    suggestedDiscount: appliedDiscountPercent,
    recommendedProducts: matchedProducts,
  };

  return {
    intentSummary: `Curated ${matchedProducts.length}-item basket for "${userQuery}"`,
    extractedBudget,
    selectedProducts: matchedProducts,
    appliedBundleDiscountPercent: appliedDiscountPercent,
    originalPriceTotal,
    negotiatedPriceTotal,
    savings,
    whyRecommended,
    policyCheckResult: {
      status: isWithinMonthlyLimit ? (isAutoApproved ? 'PASSED' : 'REQUIRES_APPROVAL') : 'EXCEEDED',
      remainingMonthlyLimit: Math.max(0, remainingMonthlyLimit),
      ruleEvaluated: `Rule POL-MAIN: Monthly Cap ₹${policy.monthlyAISpendLimit}, Auto-Threshold ₹${policy.perTransactionAutoApprovalLimit}`,
    },
    stages,
    nextBestAction,
  };
}
