export type UserRole = 'visitor' | 'customer' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  loyaltyTier?: string;
}

export type ProductCategory =
  | 'Groceries'
  | 'Electronics'
  | 'Fashion'
  | 'Wellness & Fitness'
  | 'Gourmet Pantry'
  | 'Smart Home';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  stock: number;
  margin: number; // percentage (e.g. 35%)
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  useCases: string[];
  customerSegments: string[];
  preferences: string[];
  alternatives: string[]; // Product IDs or names
  complements: string[]; // Product IDs or names
  bundleOpportunities: string[];
  priceSensitivity: 'Low' | 'Medium' | 'High';
  aiMetadata: {
    organicRank: number;
    trendingScore: number;
    sustainabilityScore: number;
    healthScore?: number;
    recommendedReason: string;
    seasonalRelevance: number;
    marginContribution: number;
  };
  discountPercent?: number;
  isAIRecommended?: boolean;
  isTrending?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  appliedDiscountPercent: number;
  negotiatedPrice?: number;
  bundleId?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discountTotal: number;
  tax: number;
  total: number;
  appliedPromo?: string;
  negotiationActive?: boolean;
  savings: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  category: ProductCategory;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
  discountApplied: number;
  status: 'Processing' | 'Completed' | 'Out for Delivery' | 'Pending Approval' | 'Cancelled';
  paymentMethod: 'Razorpay UPI' | 'Razorpay Card' | 'Autonomous AI Wallet';
  paymentId: string;
  createdAt: string;
  aiOrchestrated: boolean;
  agentId?: string;
  policyValidationStatus: 'PASSED' | 'FLAGGED' | 'EXEMPT';
}

export interface CustomerDigitalTwin {
  id: string;
  name: string;
  email: string;
  avatar: string;
  segment: 'Budget Shopper' | 'Premium Buyer' | 'Deal Hunter' | 'Health-Focused' | 'Loyal Customer' | 'Churn-Risk';
  purchaseHistoryCount: number;
  totalSpend: number;
  averageOrderValue: number;
  budgetMonthly: number;
  currentMonthSpend: number;
  purchaseFrequencyDays: number;
  categoryAffinity: Record<string, number>; // 0-100 score
  priceSensitivity: 'High' | 'Medium' | 'Low';
  churnProbability: number; // 0-100%
  nextPurchasePredictionDays: number;
  loyaltyTier: 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  loyaltyPoints: number;
  recentSearches: string[];
  cartActivityScore: number;
  viewedProductIds: string[];
}

export type AgentRole =
  | 'Shopping Agent'
  | 'Search Agent'
  | 'Product Intelligence Agent'
  | 'Pricing Agent'
  | 'Negotiation Agent'
  | 'Growth Agent'
  | 'Revenue Agent'
  | 'Campaign Agent'
  | 'Retention Agent'
  | 'Loyalty Agent'
  | 'Supply Chain Agent'
  | 'Payment Agent'
  | 'Risk Agent'
  | 'Compliance Agent'
  | 'Fairness Agent'
  | 'Simulation Agent'
  | 'External Signal Agent'
  | 'Orchestrator Agent';

export interface AIAgent {
  id: string;
  name: string;
  role: AgentRole;
  description: string;
  status: 'ACTIVE' | 'BUSY' | 'IDLE' | 'PAUSED';
  icon: string;
  permissions: string[];
  allowedActions: string[];
  spendingLimit: number; // e.g. 500 INR
  approvalRequirement: 'Automatic' | 'Threshold-based' | 'Always Manual';
  dataAccess: string[];
  performanceRating: number; // 0-100%
  tasksCompleted: number;
  successRate: number; // 0-100%
  revenueImpact: number; // Total INR generated/optimized
  recoveryRate: number; // 0-100%
  policyViolationsPrevented: number;
  avgResponseTimeMs: number;
  recentActions: {
    timestamp: string;
    action: string;
    target: string;
    status: 'SUCCESS' | 'WARNING' | 'FAILED';
  }[];
}

export interface SpendingPolicy {
  id: string;
  monthlyAISpendLimit: number; // Default 5000 INR
  currentMonthAISpend: number;
  perTransactionAutoApprovalLimit: number; // Default 500 INR
  manualApprovalRequiredAbove: number; // Default 500 INR
  maximumTransactionLimit: number; // Default 1500 INR
  maxAllowedDiscountPercent: number; // Default 25%
  minProductMarginPercent: number; // Default 15%
  categoryRestrictions: ProductCategory[];
  merchantRestrictions: string[];
  isActive: boolean;
  lastUpdated: string;
}

export interface ApprovalRequest {
  id: string;
  actionId: string;
  agentId: string;
  agentName: string;
  agentRole: AgentRole;
  type: 'CAMPAIGN_LAUNCH' | 'PRICE_DISCOUNT' | 'LARGE_PURCHASE' | 'POLICY_OVERRIDE' | 'SUPPLY_REORDER';
  title: string;
  description: string;
  amount: number;
  discountPercent?: number;
  customerId?: string;
  customerName?: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  riskReason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface DecisionLedgerEntry {
  id: string;
  actionId: string;
  timestamp: string;
  agentId: string;
  agentName: string;
  agentRole: AgentRole;
  userId?: string;
  intent: string;
  actionTaken: string;
  dataSignals: Record<string, any>;
  policyResult: 'PASS' | 'WARNING' | 'REJECTED' | 'MANUAL_APPROVAL';
  riskScore: number; // 0-100
  approvalStatus: 'AUTO_APPROVED' | 'MANUALLY_APPROVED' | 'PENDING' | 'DENIED';
  executionResult: 'SUCCESS' | 'SIMULATED' | 'FAILED' | 'RECOVERED';
  amount?: number;
  explainabilityReason: string;
  failureReason?: string;
}

export interface NextBestAction {
  action: 'BUY' | 'UPSELL' | 'CROSS-SELL' | 'DISCOUNT' | 'REMINDER' | 'RETENTION' | 'LOYALTY' | 'RECOMMENDATION' | 'DO NOTHING';
  reason: string;
  expectedImpact: string;
  confidence: number; // percentage
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
  recommendedProducts?: Product[];
  suggestedDiscount?: number;
}

export interface MerchantKPIs {
  revenue: number;
  revenueChangePercent: number;
  orders: number;
  ordersChangePercent: number;
  conversionRate: number; // e.g. 4.8%
  conversionChangePercent: number;
  averageOrderValue: number;
  aovChangePercent: number;
  activeCustomers: number;
  repeatCustomers: number;
  aiGeneratedRevenue: number;
  aiGeneratedRevenuePercent: number;
  campaignRevenue: number;
  recoveryRevenue: number;
  inventoryRiskIndex: number; // 0-100 (lower is better)
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  category: 'REVENUE' | 'CHURN' | 'INVENTORY' | 'CAMPAIGN' | 'ANOMALY';
  metricImpact: string;
  confidence: number;
  actionType: 'CREATE_CAMPAIGN' | 'REORDER_INVENTORY' | 'RETENTION_TRIGGER' | 'RESOLVE_ANOMALY';
  actionPayload?: any;
  timestamp: string;
  isRead: boolean;
}

export interface AICampaign {
  id: string;
  name: string;
  prompt: string;
  targetSegment: string;
  products: string[];
  offer: string;
  discountPercent: number;
  message: string;
  expectedOrders: number;
  expectedRevenue: number;
  expectedMargin: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'DRAFT' | 'SIMULATED' | 'PENDING_APPROVAL' | 'ACTIVE' | 'COMPLETED';
  launchedAt?: string;
  actualOrders?: number;
  actualRevenue?: number;
}

export interface SyntheticPersona {
  id: string;
  name: string;
  personaType:
    | 'budget shopper'
    | 'premium buyer'
    | 'deal hunter'
    | 'frequent buyer'
    | 'health-focused buyer'
    | 'occasional buyer'
    | 'price-sensitive buyer'
    | 'loyal customer'
    | 'churn-risk customer';
  count: number;
  conversionRate: number;
  projectedRevenue: number;
  projectedAOV: number;
  churnRisk: number;
  marginPercent: number;
  receptivityScore: number;
}

export interface SimulationResult {
  personaResults: SyntheticPersona[];
  totalSimulatedUsers: number;
  overallConversionRate: number;
  totalProjectedRevenue: number;
  projectedAOV: number;
  projectedMargin: number;
  projectedChurnRate: number;
  timestamp: string;
}

export interface ExperimentVariant {
  id: 'A' | 'B' | 'Control';
  name: string;
  trafficSplit: number; // percentage
  conversionRate: number;
  revenue: number;
  aov: number;
  marginPercent: number;
  retentionScore: number;
  confidenceScore: number;
  status: 'RUNNING' | 'WINNER' | 'BASELINE';
}

export interface AIExperiment {
  id: string;
  name: string;
  objective: 'MAX_REVENUE' | 'MAX_MARGIN' | 'MAX_CONVERSION' | 'MAX_RETENTION';
  variants: ExperimentVariant[];
  recommendedVariantId: 'A' | 'B' | 'Control';
  recommendationReason: string;
}

export interface MultiAgentDebateProposal {
  agentName: string;
  agentRole: AgentRole;
  strategy: string;
  expectedImpact: string;
  projectedRevenue: number;
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
  confidence: number;
  evidence: string;
}

export interface MultiAgentDebate {
  id: string;
  topic: string;
  proposals: MultiAgentDebateProposal[];
  orchestratorSynthesis: {
    selectedStrategy: string;
    winningAgent: string;
    rationale: string;
    consensusScore: number;
  };
}

export interface FairnessMetric {
  fairnessScore: number; // 0-100
  recommendationBias: {
    premiumUpsellBias: number; // %
    discountDistributionScore: number; // %
    segmentImbalanceScore: number; // %
    suspiciousTargetingScore: number; // %
  };
  detectedIssues: {
    id: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH';
    description: string;
    affectedSegment: string;
    recommendedCorrection: string;
  }[];
}

export interface SelfHealingEvent {
  id: string;
  timestamp: string;
  failureType: 'PAYMENT_GATEWAY_TIMEOUT' | 'INVENTORY_STOCKOUT' | 'POLICY_OVER_BUDGET' | 'AI_SERVICE_UNAVAILABLE' | 'DEMAND_SPIKE_CONGESTION';
  detectionDetails: string;
  diagnosis: string;
  recoveryPlan: string;
  policyCheck: 'APPROVED' | 'AUTO_EXECUTED';
  fallbackStrategyExecuted: string;
  resultStatus: 'RECOVERED_SUCCESS' | 'ESCALATED_MERCHANT';
  executionTimeMs: number;
}

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  type: 'Customer' | 'Product' | 'Category' | 'Campaign' | 'Order' | 'Payment' | 'Revenue' | 'Agent';
  metrics?: Record<string, string | number>;
  status?: string;
}

export interface KnowledgeGraphLink {
  source: string;
  target: string;
  relation: string;
  weight?: number;
}
