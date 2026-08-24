-- ============================================================================
-- COMMERCE AI OS — SUPABASE POSTGRESQL PRODUCTION DATABASE SCHEMA
-- Track 1: AI Growth & Agentic Commerce
-- ============================================================================

-- Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. MERCHANTS & STORES
CREATE TABLE IF NOT EXISTS merchants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(255) UNIQUE NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    ai_autonomous_enabled BOOLEAN DEFAULT true,
    monthly_ai_budget NUMERIC(12, 2) DEFAULT 50000.00,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    merchant_id UUID REFERENCES merchants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    description TEXT,
    margin_target NUMERIC(5, 2) DEFAULT 30.00,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. PRODUCTS & AGENT-READABLE CATALOG
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    merchant_id UUID REFERENCES merchants(id) ON DELETE CASCADE,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    sku VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,
    original_price NUMERIC(10, 2) NOT NULL,
    stock_quantity INTEGER DEFAULT 0,
    margin_percent NUMERIC(5, 2) DEFAULT 25.00,
    rating NUMERIC(3, 2) DEFAULT 4.5,
    reviews_count INTEGER DEFAULT 0,
    image_url TEXT,
    use_cases TEXT[] DEFAULT '{}',
    customer_segments TEXT[] DEFAULT '{}',
    preferences TEXT[] DEFAULT '{}',
    alternatives TEXT[] DEFAULT '{}',
    complements TEXT[] DEFAULT '{}',
    bundle_opportunities TEXT[] DEFAULT '{}',
    price_sensitivity VARCHAR(20) DEFAULT 'Medium',
    ai_metadata JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CUSTOMERS & DIGITAL TWINS
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    merchant_id UUID REFERENCES merchants(id) ON DELETE CASCADE,
    external_user_id VARCHAR(255) UNIQUE,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    avatar_url TEXT,
    segment VARCHAR(50) DEFAULT 'Health-Focused',
    budget_monthly NUMERIC(10, 2) DEFAULT 5000.00,
    current_month_spend NUMERIC(10, 2) DEFAULT 0.00,
    average_order_value NUMERIC(10, 2) DEFAULT 1500.00,
    purchase_frequency_days INTEGER DEFAULT 14,
    category_affinity JSONB DEFAULT '{}',
    price_sensitivity VARCHAR(20) DEFAULT 'Medium',
    churn_probability NUMERIC(5, 2) DEFAULT 5.00,
    next_purchase_prediction_days INTEGER DEFAULT 7,
    loyalty_tier VARCHAR(20) DEFAULT 'Silver',
    loyalty_points INTEGER DEFAULT 0,
    cart_activity_score INTEGER DEFAULT 50,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CUSTOMER EVENTS & INTENTS
CREATE TABLE IF NOT EXISTS customer_intents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    raw_query TEXT NOT NULL,
    classified_intent VARCHAR(100) NOT NULL,
    extracted_constraints JSONB DEFAULT '{}',
    budget_constraint NUMERIC(10, 2),
    channel VARCHAR(50) DEFAULT 'TEXT', -- TEXT, VOICE, VISION
    status VARCHAR(50) DEFAULT 'PROCESSED',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. CARTS & ITEMS
CREATE TABLE IF NOT EXISTS carts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    subtotal NUMERIC(10, 2) DEFAULT 0.00,
    discount_total NUMERIC(10, 2) DEFAULT 0.00,
    total NUMERIC(10, 2) DEFAULT 0.00,
    negotiation_active BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cart_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cart_id UUID REFERENCES carts(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1,
    unit_price NUMERIC(10, 2) NOT NULL,
    negotiated_price NUMERIC(10, 2),
    discount_percent NUMERIC(5, 2) DEFAULT 0.00
);

-- 7. ORDERS & ITEMS
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    merchant_id UUID REFERENCES merchants(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    discount_applied NUMERIC(10, 2) DEFAULT 0.00,
    status VARCHAR(50) DEFAULT 'Completed',
    payment_method VARCHAR(50) DEFAULT 'Razorpay UPI',
    payment_id VARCHAR(255),
    ai_orchestrated BOOLEAN DEFAULT true,
    policy_status VARCHAR(50) DEFAULT 'PASSED',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL,
    price NUMERIC(10, 2) NOT NULL
);

-- 8. AI AGENTS & PERMISSIONS
CREATE TABLE IF NOT EXISTS ai_agents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    spending_limit NUMERIC(10, 2) DEFAULT 1000.00,
    approval_requirement VARCHAR(50) DEFAULT 'Threshold-based',
    permissions TEXT[] DEFAULT '{}',
    allowed_actions TEXT[] DEFAULT '{}',
    data_access TEXT[] DEFAULT '{}',
    performance_rating NUMERIC(5, 2) DEFAULT 98.00,
    tasks_completed INTEGER DEFAULT 0,
    success_rate NUMERIC(5, 2) DEFAULT 99.00,
    revenue_impact NUMERIC(12, 2) DEFAULT 0.00,
    recovery_rate NUMERIC(5, 2) DEFAULT 95.00,
    policy_violations_prevented INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. SPENDING POLICIES & GOVERNANCE
CREATE TABLE IF NOT EXISTS agent_policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    merchant_id UUID REFERENCES merchants(id) ON DELETE CASCADE,
    monthly_ai_spend_limit NUMERIC(10, 2) DEFAULT 5000.00,
    current_month_ai_spend NUMERIC(10, 2) DEFAULT 0.00,
    per_transaction_auto_approval NUMERIC(10, 2) DEFAULT 500.00,
    manual_approval_threshold NUMERIC(10, 2) DEFAULT 500.00,
    max_transaction_limit NUMERIC(10, 2) DEFAULT 1500.00,
    max_discount_percent NUMERIC(5, 2) DEFAULT 25.00,
    min_margin_percent NUMERIC(5, 2) DEFAULT 15.00,
    category_restrictions TEXT[] DEFAULT '{}',
    merchant_restrictions TEXT[] DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. APPROVAL QUEUE
CREATE TABLE IF NOT EXISTS approvals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    action_id VARCHAR(100) NOT NULL,
    agent_id UUID REFERENCES ai_agents(id) ON DELETE SET NULL,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    amount NUMERIC(10, 2) DEFAULT 0.00,
    discount_percent NUMERIC(5, 2),
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    risk_level VARCHAR(20) DEFAULT 'LOW',
    risk_reason TEXT,
    status VARCHAR(20) DEFAULT 'PENDING',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    resolved_at TIMESTAMPTZ,
    resolved_by VARCHAR(255)
);

-- 11. IMMUTABLE AI DECISION LEDGER & AUDIT LOGS
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    action_id VARCHAR(100) NOT NULL,
    agent_id UUID REFERENCES ai_agents(id) ON DELETE SET NULL,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    intent TEXT NOT NULL,
    action_taken TEXT NOT NULL,
    data_signals JSONB DEFAULT '{}',
    policy_result VARCHAR(50) DEFAULT 'PASS',
    risk_score INTEGER DEFAULT 0,
    approval_status VARCHAR(50) DEFAULT 'AUTO_APPROVED',
    execution_result VARCHAR(50) DEFAULT 'SUCCESS',
    amount NUMERIC(10, 2),
    explainability_reason TEXT NOT NULL,
    failure_reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. CAMPAIGNS & MARKETING SIMULATIONS
CREATE TABLE IF NOT EXISTS campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    merchant_id UUID REFERENCES merchants(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    prompt TEXT NOT NULL,
    target_segment VARCHAR(100),
    products TEXT[] DEFAULT '{}',
    offer TEXT,
    discount_percent NUMERIC(5, 2) DEFAULT 15.00,
    message TEXT,
    expected_orders INTEGER,
    expected_revenue NUMERIC(12, 2),
    expected_margin NUMERIC(5, 2),
    risk_level VARCHAR(20) DEFAULT 'LOW',
    status VARCHAR(50) DEFAULT 'ACTIVE',
    launched_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. EXPERIMENTS (A/B/N TESTS)
CREATE TABLE IF NOT EXISTS experiments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    merchant_id UUID REFERENCES merchants(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    objective VARCHAR(50) DEFAULT 'MAX_REVENUE',
    variants JSONB NOT NULL,
    recommended_variant VARCHAR(20),
    recommendation_reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. SYNTHETIC CUSTOMERS & SIMULATION RESULTS
CREATE TABLE IF NOT EXISTS synthetic_simulations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    simulated_users_count INTEGER DEFAULT 10000,
    campaign_discount NUMERIC(5, 2),
    projected_revenue NUMERIC(12, 2),
    projected_conversion NUMERIC(5, 2),
    projected_margin NUMERIC(5, 2),
    persona_breakdown JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. SELF-HEALING & INCIDENTS
CREATE TABLE IF NOT EXISTS self_healing_incidents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    failure_type VARCHAR(100) NOT NULL,
    detection_details TEXT NOT NULL,
    diagnosis TEXT NOT NULL,
    recovery_plan TEXT NOT NULL,
    fallback_strategy_executed TEXT NOT NULL,
    result_status VARCHAR(50) DEFAULT 'RECOVERED_SUCCESS',
    execution_time_ms INTEGER DEFAULT 150,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. FAIRNESS & ETHICAL AUDIT REPORTS
CREATE TABLE IF NOT EXISTS fairness_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    fairness_score NUMERIC(5, 2) DEFAULT 95.00,
    premium_upsell_bias NUMERIC(5, 2) DEFAULT 0.00,
    discount_distribution_score NUMERIC(5, 2) DEFAULT 95.00,
    segment_imbalance_score NUMERIC(5, 2) DEFAULT 0.00,
    detected_issues JSONB DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_sku ON products(sku);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action_id);
CREATE INDEX IF NOT EXISTS idx_approvals_status ON approvals(status);
