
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
  { id: 'p1', tenantId: 'T-GADGET', userId: 'user-001', name: 'UltraFlow Pro Laptop', description: 'Next-gen silicon chip with 32GB RAM.', price: 1299, category: 'Electronics', image: 'https://picsum.photos/600/400?random=11', status: 'Approved', views: 450, sales: 25 },
  { id: 'p2', tenantId: 'T-GADGET', userId: 'user-001', name: 'SonicBuds v2', description: 'Immersive sound with 50h battery.', price: 199, category: 'Electronics', image: 'https://picsum.photos/600/400?random=12', status: 'Approved', views: 890, sales: 110 },
  { id: 'p3', tenantId: 'T-GADGET', userId: 'user-001', name: 'Nano Tablet Air', description: 'Thinnest tablet on the market.', price: 499, category: 'Electronics', image: 'https://picsum.photos/600/400?random=13', status: 'Pending', views: 0, sales: 0 },
  { id: 'p4', tenantId: 'T-VELVET', userId: 'user-002', name: 'Midnight Silk Scarf', description: 'Hand-woven pure silk.', price: 85, category: 'Fashion', image: 'https://picsum.photos/600/400?random=21', status: 'Approved', views: 320, sales: 45 },
  { id: 'p5', tenantId: 'T-VELVET', userId: 'user-002', name: 'Sustainable Trench Coat', description: 'Eco-friendly recycled materials.', price: 210, category: 'Fashion', image: 'https://picsum.photos/600/400?random=22', status: 'Approved', views: 560, sales: 88 },
  { id: 'p6', tenantId: 'T-VELVET', userId: 'user-002', name: 'Velvet Clutch Bag', description: 'Minimalist evening bag.', price: 145, category: 'Fashion', image: 'https://picsum.photos/600/400?random=23', status: 'Pending', views: 10, sales: 0 },
  { id: 'p7', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Organic Mountain Honey', description: 'Pure, raw mountain honey.', price: 35, category: 'Food', image: 'https://picsum.photos/600/400?random=31', status: 'Approved', views: 150, sales: 30 },
  { id: 'p8', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Gourmet Saffron Box', description: 'Grade A Persian saffron.', price: 120, category: 'Food', image: 'https://picsum.photos/600/400?random=32', status: 'Approved', views: 95, sales: 8 },
  { id: 'p9', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Dark Truffle Cookies', description: 'Rich dark chocolate cookies.', price: 15, category: 'Food', image: 'https://picsum.photos/600/400?random=33', status: 'Pending', views: 200, sales: 0 },
  { id: 'p10', tenantId: 'T-GADGET', userId: 'user-001', name: 'VR Horizon Pro', description: 'Immersive VR headset.', price: 599, category: 'Electronics', image: 'https://picsum.photos/600/400?random=44', status: 'Approved', views: 120, sales: 5 },
  { id: 'p11', tenantId: 'T-VELVET', userId: 'user-002', name: 'Leather Explorer Boots', description: 'Rugged yet elegant boots.', price: 180, category: 'Fashion', image: 'https://picsum.photos/600/400?random=45', status: 'Approved', views: 240, sales: 12 },
  { id: 'p12', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Date & Nut Power Bar', description: 'Healthy snack pack.', price: 12, category: 'Food', image: 'https://picsum.photos/600/400?random=46', status: 'Approved', views: 300, sales: 50 }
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
  // Fix: Explicitly set return type to Promise<any> to bypass restrictive union inference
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

  // Fix: Explicitly set return type to Promise<any> for consistent simulation behavior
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

  // Fix: Explicitly set return type to Promise<any> for consistent simulation behavior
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

  // Fix: Explicitly set return type to Promise<any> for consistent simulation behavior
  async patch(endpoint: string, data: any): Promise<any> {
    await this.simulateLatency();
    if (endpoint.includes('/status')) {
      // Toggle product or user status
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

  // Fix: Explicitly set return type to Promise<any> for consistent simulation behavior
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
