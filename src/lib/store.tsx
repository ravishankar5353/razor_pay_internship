'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Product,
  Cart,
  CartItem,
  Order,
  CustomerDigitalTwin,
  AIAgent,
  SpendingPolicy,
  ApprovalRequest,
  DecisionLedgerEntry,
  MerchantKPIs,
  AIInsight,
  AICampaign,
  MultiAgentDebate,
  FairnessMetric,
  SelfHealingEvent,
  KnowledgeGraphNode,
  KnowledgeGraphLink,
  AIExperiment,
  AuthUser,
  UserRole,
} from '@/types';
import { ALL_PRODUCTS } from '@/data/mock-products';
import { ALL_CUSTOMERS, PRIMARY_DEMO_CUSTOMER } from '@/data/mock-customers';
import { MOCK_AGENTS } from '@/data/mock-agents';
import {
  INITIAL_POLICY,
  INITIAL_APPROVALS,
  INITIAL_DECISION_LEDGER,
  INITIAL_MERCHANT_KPIS,
  INITIAL_AI_INSIGHTS,
  INITIAL_CAMPAIGNS,
  INITIAL_DEBATE,
  INITIAL_FAIRNESS_REPORT,
  INITIAL_SELF_HEALING_EVENTS,
  INITIAL_EXPERIMENT,
  INITIAL_KNOWLEDGE_GRAPH_NODES,
  INITIAL_KNOWLEDGE_GRAPH_LINKS,
} from '@/data/mock-governance';

interface AppContextType {
  // Authentication & RBAC
  currentUser: AuthUser | null;
  loginCustomer: (email: string, password?: string) => boolean;
  loginAdmin: (email: string, password?: string) => boolean;
  signupCustomer: (name: string, email: string, password?: string) => boolean;
  logout: () => void;
  // Products & Catalog
  products: Product[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Cart & Checkout
  cart: Cart;
  addToCart: (product: Product, quantity?: number, customDiscount?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyNegotiatedPrice: (productId: string, newPrice: number) => void;

  // Customer & Digital Twin
  currentCustomer: CustomerDigitalTwin;
  setCurrentCustomer: (c: CustomerDigitalTwin) => void;
  updateCustomerAffinity: (category: string, score: number) => void;

  // Orders
  orders: Order[];
  createOrder: (paymentMethod: Order['paymentMethod']) => Promise<Order>;

  // Agents & Studio
  agents: AIAgent[];
  updateAgentStatus: (id: string, status: AIAgent['status']) => void;

  // Governance & Policies
  policy: SpendingPolicy;
  updatePolicy: (newPolicy: Partial<SpendingPolicy>) => void;
  approvals: ApprovalRequest[];
  resolveApproval: (id: string, status: 'APPROVED' | 'REJECTED') => void;
  decisionLedger: DecisionLedgerEntry[];
  addLedgerEntry: (entry: Omit<DecisionLedgerEntry, 'id' | 'timestamp'>) => void;

  // Merchant KPIs & Insights
  kpis: MerchantKPIs;
  insights: AIInsight[];
  dismissInsight: (id: string) => void;
  campaigns: AICampaign[];
  createCampaign: (campaign: Omit<AICampaign, 'id'>) => void;
  activeDebate: MultiAgentDebate;

  // Simulations & Risk
  fairnessReport: FairnessMetric;
  selfHealingEvents: SelfHealingEvent[];
  triggerSelfHealingFailure: (failureType: SelfHealingEvent['failureType']) => Promise<SelfHealingEvent>;
  experiment: AIExperiment;

  // Knowledge Graph
  kgNodes: KnowledgeGraphNode[];
  kgLinks: KnowledgeGraphLink[];

  // Demo Mode & Controls
  isDemoMode: boolean;
  setIsDemoMode: (val: boolean) => void;
  demoStep: number;
  setDemoStep: (step: number) => void;
  isDemoPanelOpen: boolean;
  setIsDemoPanelOpen: (val: boolean) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (val: boolean) => void;

  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Toast / System notifications
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Authentication & RBAC State
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    try {
      const savedUser = typeof window !== 'undefined' ? localStorage.getItem('commerce_ai_user') : null;
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const loginCustomer = (email: string, password?: string): boolean => {
    const user: AuthUser = {
      id: 'USR-1048',
      name: email.split('@')[0]?.replace('.', ' ').toUpperCase() || 'Aarav Sharma',
      email: email || 'aarav.sharma@example.com',
      role: 'customer',
      loyaltyTier: 'Platinum',
    };
    setCurrentUser(user);
    try {
      localStorage.setItem('commerce_ai_user', JSON.stringify(user));
    } catch (e) {}
    showToast(`Welcome back, ${user.name}! Logged in as Customer.`);
    return true;
  };

  const loginAdmin = (email: string, password?: string): boolean => {
    const user: AuthUser = {
      id: 'ADM-001',
      name: 'Admin Merchant',
      email: email || 'admin@commerceai.os',
      role: 'admin',
    };
    setCurrentUser(user);
    try {
      localStorage.setItem('commerce_ai_user', JSON.stringify(user));
    } catch (e) {}
    showToast(`Authenticated as Administrator. Welcome to Command Center.`);
    return true;
  };

  const signupCustomer = (name: string, email: string, password?: string): boolean => {
    const user: AuthUser = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name || 'New Customer',
      email: email || 'user@example.com',
      role: 'customer',
      loyaltyTier: 'Silver',
    };
    setCurrentUser(user);
    try {
      localStorage.setItem('commerce_ai_user', JSON.stringify(user));
    } catch (e) {}
    showToast(`Account created successfully! Welcome, ${user.name}.`);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('commerce_ai_user');
    } catch (e) {}
    showToast('Logged out successfully.');
  };

  const [products, setProducts] = useState<Product[]>(ALL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [currentCustomer, setCurrentCustomer] = useState<CustomerDigitalTwin>(PRIMARY_DEMO_CUSTOMER);
  const [cart, setCart] = useState<Cart>({
    items: [],
    subtotal: 0,
    discountTotal: 0,
    tax: 0,
    total: 0,
    savings: 0,
  });

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-7720',
      customerId: 'USR-1048',
      customerName: 'Aarav Sharma',
      items: [
        {
          productId: 'p-groc-1',
          productName: 'Organic Royal Basmati Rice (5kg)',
          category: 'Groceries',
          price: 499,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80',
        },
        {
          productId: 'p-groc-5',
          productName: 'Pure Desi A2 Cow Ghee (500ml)',
          category: 'Groceries',
          price: 599,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600&auto=format&fit=crop&q=80',
        }
      ],
      totalAmount: 1098,
      discountApplied: 220,
      status: 'Completed',
      paymentMethod: 'Razorpay UPI',
      paymentId: 'pay_Nzo82bZ831',
      createdAt: 'Yesterday at 4:30 PM',
      aiOrchestrated: true,
      policyValidationStatus: 'PASSED',
    }
  ]);

  const [agents, setAgents] = useState<AIAgent[]>(MOCK_AGENTS);
  const [policy, setPolicy] = useState<SpendingPolicy>(INITIAL_POLICY);
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(INITIAL_APPROVALS);
  const [decisionLedger, setDecisionLedger] = useState<DecisionLedgerEntry[]>(INITIAL_DECISION_LEDGER);
  const [kpis, setKpis] = useState<MerchantKPIs>(INITIAL_MERCHANT_KPIS);
  const [insights, setInsights] = useState<AIInsight[]>(INITIAL_AI_INSIGHTS);
  const [campaigns, setCampaigns] = useState<AICampaign[]>(INITIAL_CAMPAIGNS);
  const [activeDebate, setActiveDebate] = useState<MultiAgentDebate>(INITIAL_DEBATE);
  const [fairnessReport, setFairnessReport] = useState<FairnessMetric>(INITIAL_FAIRNESS_REPORT);
  const [selfHealingEvents, setSelfHealingEvents] = useState<SelfHealingEvent[]>(INITIAL_SELF_HEALING_EVENTS);
  const [experiment, setExperiment] = useState<AIExperiment>(INITIAL_EXPERIMENT);

  const [kgNodes, setKgNodes] = useState<KnowledgeGraphNode[]>(INITIAL_KNOWLEDGE_GRAPH_NODES);
  const [kgLinks, setKgLinks] = useState<KnowledgeGraphLink[]>(INITIAL_KNOWLEDGE_GRAPH_LINKS);

  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(1);
  const [isDemoPanelOpen, setIsDemoPanelOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Recalculate Cart totals whenever items change
  useEffect(() => {
    let subtotal = 0;
    let discountTotal = 0;

    cart.items.forEach((item) => {
      const regularItemPrice = item.product.price * item.quantity;
      const effectivePrice = item.negotiatedPrice ? item.negotiatedPrice * item.quantity : regularItemPrice;
      const itemDiscount = regularItemPrice - effectivePrice + ((item.product.originalPrice - item.product.price) * item.quantity);

      subtotal += item.product.originalPrice * item.quantity;
      discountTotal += itemDiscount;
    });

    const tax = Math.round((subtotal - discountTotal) * 0.05); // 5% GST on groceries/goods
    const total = Math.max(0, subtotal - discountTotal + tax);

    setCart((prev) => ({
      ...prev,
      subtotal,
      discountTotal,
      tax,
      total,
      savings: discountTotal,
    }));
  }, [cart.items]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        if (next) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      return next;
    });
  };

  const addToCart = (product: Product, quantity = 1, customDiscount = 0) => {
    setCart((prev) => {
      const existing = prev.items.find((i) => i.product.id === product.id);
      if (existing) {
        return {
          ...prev,
          items: prev.items.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          ),
        };
      }
      return {
        ...prev,
        items: [
          ...prev.items,
          {
            product,
            quantity,
            appliedDiscountPercent: customDiscount || product.discountPercent || 0,
            negotiatedPrice: customDiscount ? Math.round(product.price * (1 - customDiscount / 100)) : undefined,
          },
        ],
      };
    });
    showToast(`Added ${product.name} to cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.product.id !== productId),
    }));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      ),
    }));
  };

  const clearCart = () => {
    setCart({
      items: [],
      subtotal: 0,
      discountTotal: 0,
      tax: 0,
      total: 0,
      savings: 0,
    });
  };

  const applyNegotiatedPrice = (productId: string, newPrice: number) => {
    setCart((prev) => ({
      ...prev,
      negotiationActive: true,
      items: prev.items.map((i) =>
        i.product.id === productId
          ? {
              ...i,
              negotiatedPrice: newPrice,
              appliedDiscountPercent: Math.round(((i.product.price - newPrice) / i.product.price) * 100),
            }
          : i
      ),
    }));
  };

  const updateCustomerAffinity = (category: string, scoreDelta: number) => {
    setCurrentCustomer((prev) => ({
      ...prev,
      categoryAffinity: {
        ...prev.categoryAffinity,
        [category]: Math.min(100, Math.max(0, (prev.categoryAffinity[category] || 50) + scoreDelta)),
      },
    }));
  };

  const updateAgentStatus = (id: string, status: AIAgent['status']) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  const updatePolicy = (newPolicy: Partial<SpendingPolicy>) => {
    setPolicy((prev) => ({
      ...prev,
      ...newPolicy,
      lastUpdated: new Date().toISOString(),
    }));
    showToast('Spending Policy updated and signed by Compliance Agent');
  };

  const resolveApproval = (id: string, status: 'APPROVED' | 'REJECTED') => {
    setApprovals((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              status,
              resolvedAt: 'Just now',
              resolvedBy: 'Merchant Administrator',
            }
          : app
      )
    );
    showToast(`Approval request ${id} marked as ${status}`);
  };

  const addLedgerEntry = (entry: Omit<DecisionLedgerEntry, 'id' | 'timestamp'>) => {
    const newEntry: DecisionLedgerEntry = {
      ...entry,
      id: `LEDG-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: 'Just now',
    };
    setDecisionLedger((prev) => [newEntry, ...prev]);
  };

  const dismissInsight = (id: string) => {
    setInsights((prev) => prev.map((i) => (i.id === id ? { ...i, isRead: true } : i)));
  };

  const createCampaign = (campaignData: Omit<AICampaign, 'id'>) => {
    const newCamp: AICampaign = {
      ...campaignData,
      id: `CMP-${Math.floor(100 + Math.random() * 900)}`,
      launchedAt: new Date().toISOString(),
    };
    setCampaigns((prev) => [newCamp, ...prev]);
    setKpis((prev) => ({
      ...prev,
      campaignRevenue: prev.campaignRevenue + newCamp.expectedRevenue * 0.4,
      aiGeneratedRevenue: prev.aiGeneratedRevenue + newCamp.expectedRevenue * 0.4,
    }));
    showToast(`Campaign "${newCamp.name}" launched autonomously under governed policy!`);
  };

  const createOrder = async (paymentMethod: Order['paymentMethod']): Promise<Order> => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(7000 + Math.random() * 2000)}`,
      customerId: currentCustomer.id,
      customerName: currentCustomer.name,
      items: cart.items.map((i) => ({
        productId: i.product.id,
        productName: i.product.name,
        category: i.product.category,
        price: i.negotiatedPrice || i.product.price,
        quantity: i.quantity,
        image: i.product.image,
      })),
      totalAmount: cart.total,
      discountApplied: cart.discountTotal,
      status: 'Completed',
      paymentMethod,
      paymentId: `pay_rzp_${Math.random().toString(36).substring(2, 9)}`,
      createdAt: 'Just now',
      aiOrchestrated: true,
      policyValidationStatus: 'PASSED',
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Update Customer Digital Twin metrics
    setCurrentCustomer((prev) => ({
      ...prev,
      purchaseHistoryCount: prev.purchaseHistoryCount + 1,
      totalSpend: prev.totalSpend + newOrder.totalAmount,
      currentMonthSpend: prev.currentMonthSpend + newOrder.totalAmount,
      loyaltyPoints: prev.loyaltyPoints + Math.round(newOrder.totalAmount / 10),
    }));

    // Update Policy spend
    setPolicy((prev) => ({
      ...prev,
      currentMonthAISpend: prev.currentMonthAISpend + newOrder.totalAmount,
    }));

    // Update Merchant KPIs
    setKpis((prev) => ({
      ...prev,
      revenue: prev.revenue + newOrder.totalAmount,
      orders: prev.orders + 1,
      aiGeneratedRevenue: prev.aiGeneratedRevenue + newOrder.totalAmount,
    }));

    // Append to immutable Decision Ledger
    addLedgerEntry({
      actionId: `ACT-${newOrder.id}`,
      agentId: 'agent-pay-13',
      agentName: 'Autonomous Payment Agent',
      agentRole: 'Payment Agent',
      userId: currentCustomer.id,
      intent: 'Order Checkout & Settlement',
      actionTaken: `Executed ₹${newOrder.totalAmount} checkout via ${paymentMethod}`,
      dataSignals: {
        cartItems: newOrder.items.length,
        discountGiven: newOrder.discountApplied,
        policyCompliance: 'PASSED_MONTHLY_LIMIT',
      },
      policyResult: 'PASS',
      riskScore: 3,
      approvalStatus: 'AUTO_APPROVED',
      executionResult: 'SUCCESS',
      amount: newOrder.totalAmount,
      explainabilityReason: `Verified within monthly spending policy limit (₹${policy.currentMonthAISpend + newOrder.totalAmount} <= ₹${policy.monthlyAISpendLimit}). Zero fraud markers.`,
    });

    clearCart();
    return newOrder;
  };

  const triggerSelfHealingFailure = async (
    failureType: SelfHealingEvent['failureType']
  ): Promise<SelfHealingEvent> => {
    const failureDescriptions = {
      PAYMENT_GATEWAY_TIMEOUT: {
        details: 'Simulated primary Razorpay payment webhook latency spike (4200ms).',
        diagnosis: 'Upstream gateway network throttling detected on mobile UPI route.',
        plan: 'Hot-failover to secondary redundant payment gateway + retry authorization token.',
        fallback: 'Switched gateway to Route #B with zero checkout friction.',
      },
      INVENTORY_STOCKOUT: {
        details: 'Simulated critical inventory shortage on high-velocity SKU.',
        diagnosis: 'Sunday breakfast surge depleted warehouse units below buffer minimum.',
        plan: 'Catalog auto-substitute to highest affinity in-stock complement + generate emergency PO.',
        fallback: 'Replaced with Organic Himalayan Superfood SKU + PO dispatched to supplier.',
      },
      POLICY_OVER_BUDGET: {
        details: 'Simulated customer AI attempt to exceed monthly ₹5000 spend cap.',
        diagnosis: 'Autonomous purchase would push total monthly spend to ₹5,450.',
        plan: 'Enforce hard policy brake; prompt customer approval for policy threshold increase.',
        fallback: 'Split basket into urgent essentials (₹480 auto-cleared) and held remainder.',
      },
      AI_SERVICE_UNAVAILABLE: {
        details: 'Simulated cloud LLM latency degradation (> 5000ms).',
        diagnosis: 'External AI inference rate limit reached.',
        plan: 'Instant failover to local deterministic heuristic commerce intelligence engine.',
        fallback: 'Activated deterministic agent ruleset [DEMO FALLBACK]. System fully functional.',
      },
      DEMAND_SPIKE_CONGESTION: {
        details: 'Simulated 10x concurrent AI shopping agents traffic surge.',
        diagnosis: 'High cart concurrency queue depth.',
        plan: 'Auto-scale elastic cache and prioritize high-LTV checkout queues.',
        fallback: 'Prioritized queue active; latency normalized to 90ms.',
      }
    };

    const scenario = failureDescriptions[failureType];
    const newEvent: SelfHealingEvent = {
      id: `HEAL-${Math.floor(800 + Math.random() * 200)}`,
      timestamp: 'Just now',
      failureType,
      detectionDetails: scenario.details,
      diagnosis: scenario.diagnosis,
      recoveryPlan: scenario.plan,
      policyCheck: 'AUTO_EXECUTED',
      fallbackStrategyExecuted: scenario.fallback,
      resultStatus: 'RECOVERED_SUCCESS',
      executionTimeMs: Math.floor(120 + Math.random() * 200),
    };

    setSelfHealingEvents((prev) => [newEvent, ...prev]);

    // Update Decision Ledger for audit transparency
    addLedgerEntry({
      actionId: `ACT-${newEvent.id}`,
      agentId: 'agent-orch-01',
      agentName: 'Nexus Orchestrator & Self-Healing Engine',
      agentRole: 'Orchestrator Agent',
      intent: `Automated Incident Mitigation: ${failureType}`,
      actionTaken: newEvent.fallbackStrategyExecuted,
      dataSignals: {
        failureType,
        executionTimeMs: newEvent.executionTimeMs,
      },
      policyResult: 'PASS',
      riskScore: 15,
      approvalStatus: 'AUTO_APPROVED',
      executionResult: 'RECOVERED',
      explainabilityReason: `Detected fault condition and executed pre-governed recovery strategy in ${newEvent.executionTimeMs}ms without merchant downtime.`,
    });

    showToast(`Self-Healing triggered: Recovered from ${failureType.replace(/_/g, ' ')} in ${newEvent.executionTimeMs}ms`);
    return newEvent;
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        loginCustomer,
        loginAdmin,
        signupCustomer,
        logout,
        products,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyNegotiatedPrice,
        currentCustomer,
        setCurrentCustomer,
        updateCustomerAffinity,
        orders,
        createOrder,
        agents,
        updateAgentStatus,
        policy,
        updatePolicy,
        approvals,
        resolveApproval,
        decisionLedger,
        addLedgerEntry,
        kpis,
        insights,
        dismissInsight,
        campaigns,
        createCampaign,
        activeDebate,
        fairnessReport,
        selfHealingEvents,
        triggerSelfHealingFailure,
        experiment,
        kgNodes,
        kgLinks,
        isDemoMode,
        setIsDemoMode,
        demoStep,
        setDemoStep,
        isDemoPanelOpen,
        setIsDemoPanelOpen,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isDarkMode,
        toggleDarkMode,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
