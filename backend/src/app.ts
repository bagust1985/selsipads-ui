import express, { Request, Response } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import authRoutes from './modules/auth/auth.routes';
import profileRoutes from './modules/profile/profile.routes';
import referralRoutes from './modules/referral/referral.routes';
import xpRoutes from './modules/xp/xp.routes';
import rewardsRoutes from './modules/rewards/rewards.routes';

// STEP 7A — AUTH + PROFILE ONLY
// STEP 7B — REFERRAL ONLY
// STEP 7C — XP BACKEND ONLY
// STEP 7D — REWARD PREVIEW ONLY
const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/referral', referralRoutes);
app.use('/api/xp', xpRoutes);
app.use('/api/rewards', rewardsRoutes);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

export default app;
