
import { User, Product, AdminLog, UserRole } from '../../types';
import { usersDB } from './authController';
import { mockProducts } from './productController';

let adminLogs: AdminLog[] = [
  { id: 1, adminId: 'admin-001', action: 'SYSTEM_BOOT', targetType: 'PLATFORM', targetId: 'SYSTEM', details: { msg: 'Demo data loaded successfully' }, createdAt: new Date().toISOString() },
  { id: 2, adminId: 'admin-001', action: 'USER_SUSPENDED', targetType: 'USER', targetId: 'user-003', details: { email: 'nour@artisan.com', reason: 'Identity Verification Required' }, createdAt: new Date().toISOString() }
];

export const getSystemStats = async (req: any, res: any) => {
  res.json({
    totalUsers: usersDB.length,
    activeUsers: usersDB.filter(u => u.status === 'active').length,
    totalProducts: mockProducts.length,
    logs: adminLogs.slice(-10).reverse()
  });
};

export const getAllUsersWithCounts = async (req: any, res: any) => {
  const usersWithCounts = usersDB.map(user => ({
    ...user,
    productCount: mockProducts.filter(p => p.userId === user.id).length
  }));
  res.json(usersWithCounts);
};

export const toggleUserStatus = async (req: any, res: any) => {
  const { id } = req.params;
  const { status } = req.body;
  const user = usersDB.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.status = status;
  adminLogs.push({
    id: adminLogs.length + 1,
    adminId: req.user.id,
    action: status === 'suspended' ? 'USER_SUSPENDED' : 'USER_ACTIVATED',
    targetType: 'USER',
    targetId: id,
    details: { email: user.email },
    createdAt: new Date().toISOString()
  });
  res.json({ message: `User ${status}`, user });
};

export const getAdminLogs = async (req: any, res: any) => {
  res.json(adminLogs);
};
