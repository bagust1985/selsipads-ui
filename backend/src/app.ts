import express, { Request, Response } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';
import authRoutes from './modules/auth/auth.routes';
import profileRoutes from './modules/profile/profile.routes';
import referralRoutes from './modules/referral/referral.routes';
import xpRoutes from './modules/xp/xp.routes';
import rewardsRoutes from './modules/rewards/rewards.routes';
import alphaRoutes from './modules/social/alpha.routes';
import socialRoutes from './modules/social/social.routes';
import presaleRoutes from './modules/presale/presale.routes';
import adminRoutes from './modules/admin/admin.routes';
import kycRoutes from './modules/kyc/kyc.routes';

// STEP 7A — AUTH + PROFILE ONLY
// STEP 7B — REFERRAL ONLY
// STEP 7C — XP BACKEND ONLY
// STEP 7D — REWARD PREVIEW ONLY
// SOCIAL-FI LITE
// PRESALE V0
// ADMIN API V0
// KYC ENDPOINTS V0
const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Serve static files (uploaded documents)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/referral', referralRoutes);
app.use('/api/xp', xpRoutes);
app.use('/api/rewards', rewardsRoutes);
app.use('/api/alpha', alphaRoutes);
app.use('/api/social', socialRoutes);
app.use('/api/presale', presaleRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/kyc', kycRoutes);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

export default app;
