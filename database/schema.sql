
-- Placio SaaS Platform Database Schema

-- 1. Roles Table
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL, -- 'ADMIN', 'MERCHANT', 'CUSTOMER'
    description TEXT
);

-- 2. Users Table (Core Auth & Account Status)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role_id INTEGER REFERENCES roles(id),
    tenant_id UUID NOT NULL, -- Unique ID for each merchant's ecosystem
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Profiles Table (Extended Merchant/Store Data)
CREATE TABLE profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(255),
    store_name VARCHAR(255),
    store_description TEXT,
    bio TEXT,
    profile_image_url TEXT,
    cover_image_url TEXT,
    subscription_tier VARCHAR(50) DEFAULT 'FREE' CHECK (subscription_tier IN ('FREE', 'PRO', 'ENTERPRISE')),
    location VARCHAR(255),
    social_links JSONB -- Store Twitter, IG, etc. in a flexible JSON format
);

-- 4. Products Table (Inventory Management)
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL, -- Denormalized for faster SaaS filtering
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
    category VARCHAR(100),
    image_url TEXT,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'archived')),
    views_count INTEGER DEFAULT 0,
    sales_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Admin Logs Table (Audit Trail)
CREATE TABLE admin_logs (
    id SERIAL PRIMARY KEY,
    admin_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL, -- e.g., 'SUSPEND_USER', 'DELETE_PRODUCT'
    target_type VARCHAR(50), -- e.g., 'USER', 'PRODUCT'
    target_id UUID,
    details JSONB, -- Previous and new state for debugging
    ip_address VARCHAR(45),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Performance Indexes
CREATE INDEX idx_users_tenant ON users(tenant_id);
CREATE INDEX idx_products_tenant ON products(tenant_id);
CREATE INDEX idx_products_user ON products(user_id);
CREATE INDEX idx_admin_logs_admin ON admin_logs(admin_id);
