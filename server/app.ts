
import express, { Request, Response, NextFunction } from 'express';
import authRoutes from './routes/authRoutes';
import productRoutes from './routes/productRoutes';
import adminRoutes from './routes/adminRoutes';

const app = express();

// Fix: Use any casting for express.json() to resolve middleware signature compatibility issues 
// where the returned type may not strictly match the expected RequestHandler type in this environment.
app.use(express.json() as any);

// CORS Middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const allowedOrigin = process.env.FRONTEND_URL || '*';
  
  // Fix: Explicitly cast req and res to any to access properties like 'header', 'method', and 'sendStatus'.
  // These properties might be missing from the detected types due to shadowing by global DOM Request/Response 
  // or incomplete Express type definitions in the local context.
  const expressRes = res as any;
  const expressReq = req as any;

  expressRes.header('Access-Control-Allow-Origin', allowedOrigin);
  expressRes.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  expressRes.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');

  if (expressReq.method === 'OPTIONS') {
    expressRes.sendStatus(200);
    return;
  }
  next();
});

// Routes Registration
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/admin', adminRoutes);

export default app;
