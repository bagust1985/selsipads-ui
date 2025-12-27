import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../libs/jwt';
import { prisma } from '../libs/prisma';

// STEP 7A — AUTH + PROFILE ONLY
export interface AuthRequest extends Request {
  cookies?: { token?: string };
  user?: {
    userId: string;
    walletAddress: string;
  };
}

export async function requireSession(req: AuthRequest, res: Response, next: NextFunction) {
  // STEP 7A — AUTH + PROFILE ONLY
  // Check for token in HttpOnly cookie
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ error: 'No session' });
  }

  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Invalid session' });
  }

  // STEP 7A — AUTH + PROFILE ONLY
  // Verify session exists in database
  const session = await prisma.session.findUnique({
    where: { token },
  });

  if (!session || session.expiresAt < new Date()) {
    return res.status(401).json({ error: 'Session expired' });
  }

  req.user = payload;
  next();
}
