
import { User, UserRole } from '../../types';

export const usersDB: User[] = [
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

const generateTokens = (user: User) => {
  return {
    accessToken: `access_token_for_${user.id}_role_${user.role}`,
    refreshToken: `refresh_token_for_${user.id}`
  };
};

export const register = async (req: any, res: any) => {
  const { name, email, password, role = UserRole.USER } = req.body;
  if (usersDB.find(u => u.email === email)) return res.status(400).json({ message: 'User already exists' });

  const newUser: User = {
    id: `user-${Math.random().toString(36).substr(2, 5)}`,
    tenantId: `T-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
    name,
    email,
    password,
    role,
    status: 'active',
    createdAt: new Date().toISOString().split('T')[0],
    storeName: `${name}'s Store`
  };

  usersDB.push(newUser);
  res.status(201).json({ user: newUser, ...generateTokens(newUser) });
};

export const login = async (req: any, res: any) => {
  const { email, password } = req.body;
  const user = usersDB.find(u => u.email === email);

  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'بيانات الدخول غير صحيحة' });
  }

  res.json({ user, ...generateTokens(user) });
};

export const refresh = async (req: any, res: any) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });
  const userId = refreshToken.split('_for_')[1];
  const user = usersDB.find(u => u.id === userId);
  if (!user) return res.status(403).json({ message: 'Invalid refresh token' });
  res.json({ ...generateTokens(user) });
};
