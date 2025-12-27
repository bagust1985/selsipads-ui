import { Response } from 'express';
import { AuthService } from './auth.service';
import { WalletAuthRequest, AuthResponse, NonceResponse, VerifyResponse } from './auth.types';
import { prisma } from '../../libs/prisma';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async authenticate(req: any, res: Response): Promise<void> {
    try {
      const data: WalletAuthRequest = req.body;
      const result: AuthResponse = await this.authService.authenticateWallet(data);

      // STEP 7A — AUTH + PROFILE ONLY
      // Set HttpOnly cookie with JWT
      const token = await prisma.session.findFirst({
        where: { userId: result.userId },
        orderBy: { createdAt: 'desc' },
      });

      if (token) {
        res.cookie('token', token.token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 15 * 60 * 1000, // 15 minutes
        });
      }

      res.json(result);
    } catch (error: any) {
      console.error('Auth error:', error);
      res.status(500).json({ error: 'Authentication failed' });
    }
  }

  // STEP 7E — SIGNATURE VERIFICATION ONLY
  async getNonce(req: any, res: Response): Promise<void> {
    try {
      const { walletAddress } = req.params;
      const result: NonceResponse = await this.authService.generateNonce(walletAddress);
      res.json(result);
    } catch (error: any) {
      console.error('Nonce error:', error);
      res.status(500).json({ error: 'Failed to generate nonce' });
    }
  }

  // STEP 7E — SIGNATURE VERIFICATION ONLY
  async verify(req: any, res: Response): Promise<void> {
    try {
      const data = req.body;
      const result: VerifyResponse = await this.authService.verifySignature(data);

      // STEP 7E — SIGNATURE VERIFICATION ONLY
      // Set HttpOnly cookie with JWT
      res.cookie('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 15 * 60 * 1000, // 15 minutes
      });

      res.json(result);
    } catch (error: any) {
      console.error('Verify error:', error);
      res.status(401).json({ error: error.message || 'Verification failed' });
    }
  }

  async logout(req: any, res: Response): Promise<void> {
    try {
      const token = req.cookies?.token;
      if (token) {
        await this.authService.logout(token);
      }

      // STEP 7A — AUTH + PROFILE ONLY
      // Clear HttpOnly cookie
      res.clearCookie('token');

      res.json({ sessionState: 'guest' });
    } catch (error) {
      res.status(500).json({ error: 'Logout failed' });
    }
  }
}
