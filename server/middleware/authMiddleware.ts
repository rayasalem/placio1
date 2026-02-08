
import { UserRole } from '../../types';

// محاكاة لفك تشفير التوكن واستخراج البيانات
// في البيئة الحقيقية نستخدم jwt.verify()
export const protect = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // محاكاة استخراج البيانات من التوكن (JWT Payload)
    // التوكن يحتوي على: id, role, tenantId
    const payloadParts = token.split('_');
    const userId = payloadParts[3]; 
    const role = payloadParts[5] as UserRole;
    
    // ربط بيانات المستخدم بالطلب
    req.user = {
      id: userId,
      role: role,
      // في نظام SaaS، الـ tenantId هو مفتاح العزل
      tenantId: role === UserRole.ADMIN ? 'GLOBAL' : `T-${userId}` 
    };

    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is invalid or expired' });
  }
};

// برمجية وسيطة للتحقق من الأدوار (Authorization)
export const authorize = (...roles: UserRole[]) => {
  return (req: any, res: any, next: any) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Forbidden: Access restricted to [${roles.join(', ')}]` 
      });
    }
    next();
  };
};
