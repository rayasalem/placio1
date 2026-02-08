
import { Product, UserRole } from '../../types';

export let mockProducts: Product[] = [
  // Omar Tech
  { id: 'p1', tenantId: 'T-GADGET', userId: 'user-001', name: 'UltraFlow Pro Laptop', description: 'Next-gen silicon chip with 32GB RAM.', price: 1299, category: 'Electronics', image: 'https://picsum.photos/600/400?random=11', status: 'Approved', views: 450, sales: 25 },
  { id: 'p2', tenantId: 'T-GADGET', userId: 'user-001', name: 'SonicBuds v2', description: 'Immersive sound with 50h battery.', price: 199, category: 'Electronics', image: 'https://picsum.photos/600/400?random=12', status: 'Approved', views: 890, sales: 110 },
  { id: 'p3', tenantId: 'T-GADGET', userId: 'user-001', name: 'Nano Tablet Air', description: 'Thinnest tablet on the market.', price: 499, category: 'Electronics', image: 'https://picsum.photos/600/400?random=13', status: 'Pending', views: 0, sales: 0 },

  // Sara Styles
  { id: 'p4', tenantId: 'T-VELVET', userId: 'user-002', name: 'Midnight Silk Scarf', description: 'Hand-woven pure silk.', price: 85, category: 'Fashion', image: 'https://picsum.photos/600/400?random=21', status: 'Approved', views: 320, sales: 45 },
  { id: 'p5', tenantId: 'T-VELVET', userId: 'user-002', name: 'Sustainable Trench Coat', description: 'Eco-friendly recycled materials.', price: 210, category: 'Fashion', image: 'https://picsum.photos/600/400?random=22', status: 'Approved', views: 560, sales: 88 },
  { id: 'p6', tenantId: 'T-VELVET', userId: 'user-002', name: 'Velvet Clutch Bag', description: 'Minimalist evening bag.', price: 145, category: 'Fashion', image: 'https://picsum.photos/600/400?random=23', status: 'Pending', views: 10, sales: 0 },

  // Nour Bites
  { id: 'p7', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Organic Mountain Honey', description: 'Pure, raw mountain honey.', price: 35, category: 'Food', image: 'https://picsum.photos/600/400?random=31', status: 'Approved', views: 150, sales: 30 },
  { id: 'p8', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Gourmet Saffron Box', description: 'Grade A Persian saffron.', price: 120, category: 'Food', image: 'https://picsum.photos/600/400?random=32', status: 'Approved', views: 95, sales: 8 },
  { id: 'p9', tenantId: 'T-ARTISAN', userId: 'user-003', name: 'Dark Truffle Cookies', description: 'Rich dark chocolate cookies.', price: 15, category: 'Food', image: 'https://picsum.photos/600/400?random=33', status: 'Pending', views: 200, sales: 0 }
];

export const getProducts = async (req: any, res: any) => {
  const { role, tenantId } = req.user;
  // الأدمن يرى الكل، التاجر يرى منتجاته فقط
  const products = role === UserRole.ADMIN ? mockProducts : mockProducts.filter(p => p.tenantId === tenantId);
  res.json(products);
};

export const createProduct = async (req: any, res: any) => {
  const newProduct: Product = {
    ...req.body,
    id: `p${Math.random().toString(36).substr(2, 9)}`,
    userId: req.user.id,
    tenantId: req.user.tenantId,
    status: 'Pending', // منتج جديد يبدأ بحالة معلقة
    views: 0,
    sales: 0,
    createdAt: new Date().toISOString()
  };
  mockProducts.push(newProduct);
  res.status(201).json(newProduct);
};

export const updateProduct = async (req: any, res: any) => {
  const { id } = req.params;
  const { role, tenantId } = req.user;
  const index = mockProducts.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  if (role !== UserRole.ADMIN && mockProducts[index].tenantId !== tenantId) return res.status(403).json({ message: 'Unauthorized' });
  mockProducts[index] = { ...mockProducts[index], ...req.body };
  res.json(mockProducts[index]);
};

export const toggleProductStatus = async (req: any, res: any) => {
  const { id } = req.params;
  const { status } = req.body;
  const index = mockProducts.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  mockProducts[index].status = status;
  res.json({ message: `Status updated`, product: mockProducts[index] });
};

export const deleteProduct = async (req: any, res: any) => {
  const { id } = req.params;
  const index = mockProducts.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  mockProducts.splice(index, 1);
  res.json({ message: 'Deleted' });
};
