
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export enum SubscriptionTier {
  FREE = 'FREE',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE'
}

export interface User {
  id: string;
  email: string;
  password?: string; // للحفظ في الـ Mock Data فقط
  role: UserRole;
  status: 'active' | 'suspended';
  tenantId: string;
  createdAt: string;
  name: string;
  storeName?: string;
  category?: string;
  phone?: string;
  location?: string;
  bio?: string;
  profileImage?: string;
  tier?: SubscriptionTier;
  productCount?: number;
}

export interface Product {
  id: string;
  userId: string;
  tenantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  status: 'Approved' | 'Pending'; // تحديث الحالات لتطابق الطلب
  views: number;
  sales: number;
  createdAt?: string;
}

export interface AdminLog {
  id: number;
  adminId: string;
  action: string;
  targetType: string;
  targetId: string;
  details: any;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
