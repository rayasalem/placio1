
import { User, UserRole, Product, AdminLog } from '../types';

// --- الماكرو داتا (Mock Database) ---
let usersDB: User[] = [
  { 
    id: 'admin-001', 
    tenantId: 'GLOBAL', 
    name: 'Placio Admin', 
    email: 'admin@placio.com',
    password: 'Admin@123',
    role: UserRole.ADMIN, 
    status: 'active', 
    createdAt: '2024-01-01',
    storeName: 'Placio Central Control'
  },
  {
    id: 'user-001',
    tenantId: 'T-GADGET',
    name: 'Omar Tech',
    email: 'omar@gadgetry.com',
    password: 'pass123',
    role: UserRole.USER,
    status: 'active',
    createdAt: '2024-02-15',
    storeName: 'Gadgetry Hub',
    category: 'Electronics',
    phone: '+966 50 123 4567',
    location: 'Riyadh, Saudi Arabia',
    bio: 'Your gateway to the latest high-end gadgets and electronics.',
  },
  {
    id: 'user-002',
    tenantId: 'T-VELVET',
    name: 'Sara Styles',
    email: 'sara@velvet.com',
    password: 'pass123',
    role: UserRole.USER,
    status: 'active',
    createdAt: '2024-03-01',
    storeName: 'Velvet Threads',
    category: 'Fashion',
    phone: '+971 50 987 6543',
    location: 'Dubai, UAE',
    bio: 'Exclusive luxury fashion and sustainable apparel for the modern era.',
  },
  {
    id: 'user-003',
    tenantId: 'T-ARTISAN',
    name: 'Nour Bites',
    email: 'nour@artisan.com',
    password: 'pass123',
    role: UserRole.USER,
    status: 'active',
    createdAt: '2024-03-10',
    storeName: 'Artisan Bites',
    category: 'Food & Beverage',
    phone: '+965 1234 5678',
    location: 'Kuwait City, Kuwait',
    bio: 'Handcrafted organic gourmet snacks and authentic culinary experiences.',
  }
];

let productsDB: Product[] = [
  { id: 'p1', tenantId: 'T-GADGET', userId: 'user-001', name: 'UltraFlow Pro Laptop', description: 'Next-gen silicon chip with 32GB RAM.', price: 1299, category: 'Electronics', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 450, sales: 25 },
  { id: 'p2', tenantId: 'T-GADGET', userId: 'user-001', name: 'SonicBuds v2', description: 'Immersive sound with 50h battery.', price: 199, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 890, sales: 110 },
  { id: 'p3', tenantId: 'T-GADGET', userId: 'user-001', name: 'Mechanical Keyboard', description: 'RGB mechanical switch for pro typing.', price: 149, category: 'Electronics', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600', status: 'Pending', views: 0, sales: 0 },
  { id: 'p4', tenantId: 'T-VELVET', userId: 'user-002', name: 'Minimalist Desk Lamp', description: 'Sleek lighting for your modern office.', price: 89, category: 'Home', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 320, sales: 45 },
  { id: 'p5', tenantId: 'T-VELVET', userId: 'user-002', name: 'Sustainable Trench Coat', description: 'Eco-friendly recycled materials.', price: 210, category: 'Fashion', image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 560, sales: 88 },
  { id: 'p6', tenantId: 'T-VELVET', userId: 'user-002', name: 'Leather Explorer Boots', description: 'Rugged yet elegant boots.', price: 180, category: 'Fashion', image: 'https://images.unsplash.com/photo-1520639889313-7272a74b1c73?auto=format&fit=crop&q=80&w=600', status: 'Pending', views: 10, sales: 0 },
  { id: 'p7', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Organic Arabica Coffee', description: 'Freshly roasted ethically sourced beans.', price: 24, category: 'Food', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 150, sales: 30 },
  { id: 'p8', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Premium Matcha Set', description: 'Traditional Japanese tea preparation kit.', price: 45, category: 'Food', image: 'https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 95, sales: 8 },
  { id: 'p9', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Pure Mountain Honey', description: 'Raw unfiltered mountain honey.', price: 30, category: 'Food', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600', status: 'Pending', views: 200, sales: 0 },
  { id: 'p10', tenantId: 'T-GADGET', userId: 'user-001', name: 'Compact Digital Camera', description: 'High resolution sensor in a small body.', price: 549, category: 'Electronics', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 120, sales: 5 },
  { id: 'p11', tenantId: 'T-VELVET', userId: 'user-002', name: 'Velvet Clutch Bag', description: 'Minimalist evening bag for special events.', price: 145, category: 'Fashion', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd113f0d?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 240, sales: 12 },
  { id: 'p12', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Artisanal Sourdough', description: 'Naturally leavened crusty bread.', price: 12, category: 'Food', image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=600', status: 'Approved', views: 300, sales: 50 }
];

let adminLogs: AdminLog[] = [
  { id: 1, adminId: 'admin-001', action: 'SYSTEM_BOOT', targetType: 'PLATFORM', targetId: 'SYSTEM', details: { msg: 'Demo data loaded' }, createdAt: new Date().toISOString() }
];

class ApiService {
  private currentUser: User | null = null;

  private async simulateLatency() {
    return new Promise(resolve => setTimeout(resolve, 500));
  }

  // --- Auth Methods ---
  async login(credentials: any) {
    await this.simulateLatency();
    const user = usersDB.find(u => u.email === credentials.email && u.password === credentials.password);
    if (!user) throw new Error('بيانات الدخول غير صحيحة');
    this.currentUser = user;
    return {
      user,
      accessToken: `mock_token_${user.id}_${user.role}`,
      refreshToken: `mock_refresh_${user.id}`
    };
  }

  async register(userData: any) {
    await this.simulateLatency();
    const newUser: User = {
      ...userData,
      id: `u-${Math.random().toString(36).substr(2, 5)}`,
      tenantId: `T-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      storeName: `${userData.name}'s Store`
    };
    usersDB.push(newUser);
    this.currentUser = newUser;
    return { user: newUser, accessToken: 'mock_token', refreshToken: 'mock_refresh' };
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('placio_refresh_token');
  }

  // --- Generic Methods (Routes simulation) ---
  async get(endpoint: string): Promise<any> {
    await this.simulateLatency();
    if (endpoint === '/admin/users') {
      return usersDB.map(u => ({
        ...u,
        productCount: productsDB.filter(p => p.userId === u.id).length
      }));
    }
    if (endpoint === '/products') {
      if (this.currentUser?.role === UserRole.ADMIN) return productsDB;
      return productsDB.filter(p => p.tenantId === this.currentUser?.tenantId);
    }
    if (endpoint === '/products/public') {
      return productsDB.filter(p => p.status === 'Approved').slice(0, 12);
    }
    if (endpoint === '/merchants/public') {
      return usersDB.filter(u => u.role !== UserRole.ADMIN);
    }
    if (endpoint === '/admin/logs') return adminLogs;
    return [];
  }

  async post(endpoint: string, data: any): Promise<any> {
    await this.simulateLatency();
    if (endpoint === '/products') {
      const newProd: Product = {
        ...data,
        id: `p-${Math.random().toString(36).substr(2, 5)}`,
        userId: this.currentUser!.id,
        tenantId: this.currentUser!.tenantId,
        status: 'Pending',
        views: 0,
        sales: 0,
        createdAt: new Date().toISOString()
      };
      productsDB.unshift(newProd);
      return newProd;
    }
    return data;
  }

  async put(endpoint: string, data: any): Promise<any> {
    await this.simulateLatency();
    if (endpoint.startsWith('/products/')) {
      const id = endpoint.split('/').pop();
      const idx = productsDB.findIndex(p => p.id === id);
      if (idx !== -1) productsDB[idx] = { ...productsDB[idx], ...data };
      return productsDB[idx];
    }
    return data;
  }

  async patch(endpoint: string, data: any): Promise<any> {
    await this.simulateLatency();
    if (endpoint.includes('/status')) {
      if (endpoint.includes('/products/')) {
         const id = endpoint.split('/')[2];
         const idx = productsDB.findIndex(p => p.id === id);
         if (idx !== -1) productsDB[idx].status = data.status;
         return productsDB[idx];
      }
      if (endpoint.includes('/users/')) {
        const id = endpoint.split('/')[3];
        const idx = usersDB.findIndex(u => u.id === id);
        if (idx !== -1) usersDB[idx].status = data.status;
        return usersDB[idx];
      }
    }
    return data;
  }

  async delete(endpoint: string): Promise<any> {
    await this.simulateLatency();
    if (endpoint.startsWith('/products/')) {
      const id = endpoint.split('/').pop();
      productsDB = productsDB.filter(p => p.id !== id);
    }
    return { success: true };
  }
}

export const apiService = new ApiService();
