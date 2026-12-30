# COMMERCE AI OS — Autonomous Multi-Agent Commerce & Revenue Intelligence Platform
live url:
https://razorpayinternship.vercel.app/

> **Track 1: AI Growth & Agentic Commerce**  
> *The operating system for AI-native commerce: AI buyers discover. AI agents decide. Merchants grow. Every important action stays governed.*

---

## 🌟 Executive Summary

**COMMERCE AI OS** is a 2026+ multi-agent autonomous commerce and revenue operating system. It bridges the gap between conversational consumer purchasing and autonomous merchant revenue management. Instead of disconnected chatbots or static dashboards, COMMERCE AI OS coordinates **18 specialized AI agents** across the entire commerce lifecycle—from multimodal intent discovery and multi-agent price negotiation to financial policy governance, Monte Carlo revenue simulation twins, and self-healing zero-downtime failure recovery.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph CustomerLayer["1. Customer & Multimodal AI Buyer"]
        UI[Customer AI Store UI / Voice / Vision] --> Intent[Intent & Constraints Parser]
        Intent --> DigitalTwin[Customer Digital Twin Engine]
    end

    subgraph OrchestrationLayer["2. Multi-Agent Orchestrator"]
        DigitalTwin --> Orchestrator[Nexus Commerce Orchestrator]
        Orchestrator --> SearchAgent[VectorSearch Agent]
        Orchestrator --> ProdAgent[Product Intelligence Agent]
        Orchestrator --> PricingAgent[Dynamic Pricing Agent]
        Orchestrator --> NegoAgent[BargainBot Negotiation Agent]
        Orchestrator --> SupplyAgent[Predictive Supply Chain Agent]
    end

    subgraph GovernanceLayer["3. Adaptive Policy & Risk Engine"]
        NegoAgent --> PolicyGate[Governance & Compliance Agent]
        PolicyGate --> RiskAgent[Sentinel Risk Agent]
        RiskAgent --> ApprovalQueue[Merchant Approval Gate]
    end

    subgraph ExecutionLayer["4. Commerce Settlement & Healing"]
        ApprovalQueue --> PaymentAgent[Autonomous Payment Agent]
        PaymentAgent --> Razorpay[Razorpay UPI / Card / Wallet]
        Razorpay --> Ledger[Cryptographic Decision Ledger]
        Razorpay -. Failure .-> Healing[Self-Healing Recovery Engine]
    end

    subgraph MerchantLayer["5. Merchant Brain & Simulation Lab"]
        Ledger --> RevIntel[Revenue Intelligence Loop]
        RevIntel --> RevTwin[Revenue Digital Twin Simulator]
        RevTwin --> SynCust[10,000 Synthetic Buyer Personas]
        RevIntel --> Debate[Multi-Agent Debate Arena]
        Debate --> CampaignOrch[AI Campaign Orchestrator]
    end
```

---

## 🤖 The 18 Specialized AI Agents

| Agent Name | Role | Scope & Permissions | Key Governance Boundary |
| :--- | :--- | :--- | :--- |
| **Nexus Orchestrator** | Orchestrator Agent | Central coordinator routing user intent and resolving agent debate | Full system delegation |
| **Aura Shopping Assistant** | Shopping Agent | Multimodal conversational discovery and basket builder | ₹2,500 spending threshold |
| **VectorSearch Agent** | Search Agent | Semantic vector embedding ranking and visual attribute matching | Catalog read access |
| **Product Intelligence Agent** | Product Intelligence Agent | Cross-sell affinity graphs, margin calculation, and substitute ranking | Minimum 15% margin rule |
| **Dynamic Pricing Agent** | Pricing Agent | Price elasticity estimation and margin safety enforcement | Max 25% discount ceiling |
| **BargainBot Negotiation Agent** | Negotiation Agent | Real-time multi-turn bargaining with AI buyers | Floor price limit |
| **Apex Growth Agent** | Growth Agent | Churn opportunity detection and basket expansion | Requires merchant approval |
| **Revenue Intelligence Agent** | Revenue Agent | GMV velocity monitoring, attribution, and anomaly root-cause diagnosis | Read-only analytics |
| **Campaign Orchestrator** | Campaign Agent | Autonomous multi-channel copy and target audience dispatch | ₹20,000 campaign spend cap |
| **Retention Guardian** | Retention Agent | Churn probability prediction and proactive reward triggers | ₹3,000 retention credit cap |
| **Loyalty & Gamification Agent** | Loyalty Agent | Purchase streaks, dynamic tiers, and multiplier awards | Rule-governed tier table |
| **Predictive Supply Chain Agent** | Supply Chain Agent | Stockout forecasting, promo dampening, and supplier PO dispatch | Reorder threshold limit |
| **Autonomous Payment Agent** | Payment Agent | Razorpay checkout, tokenized transactions, and failovers | Auto-approve ≤ ₹500 |
| **Sentinel Risk Agent** | Risk Agent | Anti-fraud scoring and transaction anomaly prevention | Instant halt authority |
| **Governance & Compliance Agent** | Compliance Agent | Policy fence verification and cryptographic audit logging | Hard brake authority |
| **AI Fairness & Ethics Agent** | Fairness Agent | Recommendation bias auditing and discount parity monitoring | Disparity threshold ≤ 5% |
| **Simulation Lab Engine** | Simulation Agent | 10,000 synthetic customer runs and Monte Carlo revenue twins | Deterministic simulation |
| **External Signal Aggregator** | External Signal Agent | Macro trends, weather alerts, and festive surge integration | Normalized signal bus |

---

## 🚀 6 Primary Product Surfaces

### 1. AI Store (`/store`)
- **100+ Product Catalog**: 6 major categories (Groceries, Electronics, Smart Home, Wellness & Fitness, Gourmet Pantry, Fashion).
- **Rich AI Metadata**: Margin contribution, organic health score, sustainability rating, price sensitivity, and bundle opportunities.
- **Smart Bundle Attachment**: 1-click dynamic discounts on complementary baskets.
- **Multi-faceted Filtering & Comparison**: Filter by rating, price slider, AI recommendation badge, and 4-product side-by-side comparison.

### 2. AI Buyer — Hero Feature (`/ai-buyer`)
- **Multimodal Shopping**: Conversational Natural Language, Simulated Speech-to-Text (STT), and Computer Vision Image Attribute Scanner.
- **12-Stage Visual Pipeline**:
  $$\text{Intent} \to \text{Constraints} \to \text{Search} \to \text{Ranking} \to \text{Availability} \to \text{Bundle} \to \text{Negotiation} \to \text{Explanation} \to \text{Cart} \to \text{Policy} \to \text{Approval} \to \text{Checkout}$$
- **Dynamic Bargaining Arena**: Multi-turn dialogue between Customer AI and Pricing/Growth Agents settling on win-win pricing.

### 3. Merchant Brain (`/merchant`)
- **10 Real-Time KPIs**: Total GMV, Orders, Conversion Rate, AOV, Active/Repeat Customers, AI Revenue Share, Campaign GMV, Recovery GMV, and Inventory Risk Index.
- **Natural Language Merchant OS**: Step-by-step diagnostic workflow:
  1. *"Why did revenue drop today?"* $\to$ Root-cause analysis.
  2. *"What is the biggest issue?"* $\to$ Metric breakdown.
  3. *"Simulate the best solution."* $\to$ Revenue Twin calculation.
  4. *"Prepare a campaign."* $\to$ Targeted campaign draft.
  5. *"Submit it for approval."* $\to$ 1-click governed launch.
- **Autonomous Revenue Loop**: Continuous feedback loop from customer behavior to learning signals.

### 4. Agent Studio (`/agent-studio`)
- **18 Agent Registry**: Detailed permissions, data access matrices, spending caps, and verified action ledgers.
- **Multi-Agent Debate Arena**: Competing proposals from Growth, Pricing, Retention, and Supply Chain Agents synthesized by the Orchestrator.
- **Interactive Knowledge Graph**: Clickable SVG entity node graph linking Customer $\leftrightarrow$ Product $\leftrightarrow$ Category $\leftrightarrow$ Campaign $\leftrightarrow$ Order $\leftrightarrow$ Payment $\leftrightarrow$ Revenue $\leftrightarrow$ Agent.

### 5. Simulation Lab & Digital Twins (`/simulation-lab`)
- **Revenue Digital Twin**: Interactive sliders (Price Elasticity, Campaign Spend, Inventory Fill Rate, Loyalty Multiplier) with live mathematical projections.
- **10,000 Synthetic Customer Simulation**: 9 personas (*budget shopper, premium buyer, deal hunter, frequent buyer, health-focused, occasional, price-sensitive, loyal, churn-risk*) simulated across elasticity curves.
- **AI Experiment Engine**: A/B/n test generator (Campaign A vs Campaign B vs Control).
- **Revenue Risk Simulator**: Stress tests for Payment Outages, SKU Depletion, Logistics Delays, and Campaign Fatigue.

### 6. Trust Center & Governance (`/trust-center`)
- **Policy Center**: Configurable spending caps (Monthly Limit: ₹5,000, Auto-Approval Threshold: ≤ ₹500, Max Transaction: ₹1,500, Max Discount: 25%).
- **Approval Queue**: Merchant gate for high-value actions with 1-click Approve/Reject.
- **Immutable Decision Ledger**: Cryptographic audit entries logging every single decision with explainability reasons.
- **AI Fairness Center**: Recommendation bias and discount distribution parity scores.
- **Self-Healing Engine**: Fault detection and 340ms automated hot-failover on payment/inventory latency.

---

## ⚡ Hackathon Demo Guide (14-Step Complete Journey)

Click the **"Hackathon Tour"** button in the top navigation bar to run the guided walkthrough:
1. **Customer enters AI Store**: Browse 100+ catalog items with AI margin tags.
2. **AI Buyer receives natural-language request**: *"I need groceries for a family of four under ₹2500"*.
3. **Vector search & ranking**: Search and Product Intelligence Agents rank organic staples.
4. **Dynamic multi-agent negotiation**: BargainBot proposes ₹1,825 for a ₹1,950 list basket.
5. **Policy engine verification**: Compliance Agent validates ₹1,825 against the ₹5,000 monthly spend limit.
6. **Governed demo checkout**: 1-click Razorpay payment token settlement.
7. **Customer digital twin updated**: Aarav Sharma's profile records order and earns +182 loyalty points.
8. **Merchant Brain receives event**: Real-time GMV velocity updates and AI share ticks to 43.8%.
9. **Revenue agent detects opportunity**: 142 replenishment candidates flagged for grocery restock.
10. **Multi-Agent debate**: Growth, Pricing, and Supply Agents debate optimal promotion strategies.
11. **AI campaign generated**: Autonomous campaign created with 20% bundle discount.
12. **10,000 synthetic customers simulated**: Campaign tested across 9 cohorts (+21.4% conversion projected).
13. **Merchant approval**: 1-click human confirmation in the Approval Queue.
14. **Self-Healing failure recovery**: Payment latency simulated $\to$ hot-failover completed in 340ms!

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, Glassmorphism, Dark/Light theme design tokens
- **Data & Charts**: Recharts, SVG Knowledge Graph Canvas
- **Icons & Micro-Interactions**: Lucide React, Canvas Confetti
- **Database & Backend**: Supabase PostgreSQL (Full SQL schema provided in `supabase/schema.sql`)
- **AI Engine**: Google Gemini API via secure server-side routes + Deterministic Agentic Fallback Engine
- **Payment & Governance**: Razorpay token handshake simulator, Cryptographic Decision Ledger

---

## 💻 Local Setup & Installation

### Prerequisites
- Node.js v18+ (tested on v24)
- npm or pnpm

### Step 1: Clone Repository
```bash
git clone https://github.com/ravishankar5353/razor_pay_internship.git
cd razor_pay_internship
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy the example environment file:
```bash
cp .env.example .env.local
```
*(Optional: Add your `GEMINI_API_KEY` and Supabase keys. The built-in deterministic agentic engine runs 100% offline out-of-the-box if no API key is provided!)*

### Step 4: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 5: Production Build Verification
```bash
npm run build
npm run start
```

---

## 🔒 Security & Governance Guarantees

1. **No Frontend-Only Privilege Escalation**: Agent permissions and spending thresholds are validated on secure server-side boundaries.
2. **Hard Policy Brakes**: AI agents cannot modify financial limits autonomously without explicit merchant approval.
3. **Immutable Decision Ledger**: Every autonomous action generates an audited decision record containing data signals, policy status, risk score, and explainability reasoning.
4. **AI Failure Fallback**: Graceful degradation to deterministic heuristic commerce models if cloud LLM endpoints experience latency or timeouts.

---

## 📜 License & Acknowledgements

Built for the **Razorpay AI Internship Track 1 (AI Growth & Agentic Commerce)**.  
Engineered with precision for 2026+ Autonomous Commerce.
