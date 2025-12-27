import { prisma } from '../../libs/prisma';
import { signToken } from '../../libs/jwt';
import { WalletAuthRequest, AuthResponse, NonceResponse, VerifyResponse } from './auth.types';

export class AuthService {
  async authenticateWallet(data: WalletAuthRequest): Promise<AuthResponse> {
    const { walletAddress, walletType, username } = data;

    // STEP 7A — AUTH + PROFILE ONLY
    // Wallet is TRUSTED for now (mock) - NO signature verification
    // STEP 7E — SIGNATURE VERIFICATION ONLY
    // Deprecated - Use /api/auth/nonce + /api/auth/verify instead

    let user = await prisma.user.findUnique({
      where: { walletAddress },
      include: { wallet: true },
    });

    // Create user if not exists
    if (!user) {
      user = await prisma.user.create({
        data: {
          walletAddress,
          username,
          wallet: {
            create: {
              address: walletAddress,
              type: walletType,
            },
          },
        },
        include: { wallet: true },
      });
    }

    // Create session
    const token = signToken({
      userId: user.id,
      walletAddress: user.walletAddress,
    });

    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt,
      },
    });

    return {
      sessionState: 'authenticated',
      userId: user.id,
      walletAddress: user.walletAddress,
      username: user.username || undefined,
    };
  }

  // STEP 7E — SIGNATURE VERIFICATION ONLY
  async generateNonce(walletAddress: string): Promise<NonceResponse> {
    // STEP 7E — SIGNATURE VERIFICATION ONLY
    // Generate one-time nonce for wallet
    // Expiry: 5 minutes
    // One nonce per wallet at a time

    const nonce = this.generateRandomNonce();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // STEP 7E — SIGNATURE VERIFICATION ONLY
    // Delete existing nonces for this wallet (one nonce at a time)
    await prisma.walletNonce.deleteMany({
      where: { walletAddress },
    });

    // Create new nonce
    await prisma.walletNonce.create({
      data: {
        walletAddress,
        nonce,
        expiresAt,
      },
    });

    return {
      nonce,
      expiresAt: expiresAt.toISOString(),
    };
  }

  // STEP 7E — SIGNATURE VERIFICATION ONLY
  async verifySignature(data: any): Promise<VerifyResponse> {
    const { walletAddress, walletType, signature } = data;

    // STEP 7E — SIGNATURE VERIFICATION ONLY
    // Get nonce for wallet
    const walletNonce = await prisma.walletNonce.findFirst({
      where: {
        walletAddress,
        expiresAt: { gte: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!walletNonce) {
      throw new Error('Invalid or expired nonce');
    }

    // STEP 7E — SIGNATURE VERIFICATION ONLY
    // Verify signature matches wallet
    let isValid = false;

    if (walletType === 'evm') {
      isValid = this.verifyEVMSignature(walletAddress, walletNonce.nonce, signature);
    } else if (walletType === 'solana') {
      isValid = this.verifySolanaSignature(walletAddress, walletNonce.nonce, signature);
    }

    if (!isValid) {
      throw new Error('Invalid signature');
    }

    // STEP 7E — SIGNATURE VERIFICATION ONLY
    // Invalidate nonce (single-use)
    await prisma.walletNonce.delete({
      where: { id: walletNonce.id },
    });

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { walletAddress },
      include: { wallet: true },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          walletAddress,
          wallet: {
            create: {
              address: walletAddress,
              type: walletType,
            },
          },
        },
        include: { wallet: true },
      });
    }

    // Create session
    const token = signToken({
      userId: user.id,
      walletAddress: user.walletAddress,
    });

    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt,
      },
    });

    return {
      sessionState: 'authenticated',
      token,
      user: {
        id: user.id,
        walletAddress: user.walletAddress,
        username: user.username || undefined,
      },
    };
  }

  async logout(token: string): Promise<void> {
    // STEP 7A — AUTH + PROFILE ONLY
    // Revoke session by deleting from database
    await prisma.session.deleteMany({
      where: { token },
    });
  }

  // STEP 7E — SIGNATURE VERIFICATION ONLY
  private generateRandomNonce(): string {
    return Math.random().toString(36).substring(2, 15);
  }

  // STEP 7E — SIGNATURE VERIFICATION ONLY
  private verifyEVMSignature(walletAddress: string, nonce: string, signature: string): boolean {
    // STEP 7E — SIGNATURE VERIFICATION ONLY
    // EVM signature verification using ethers
    try {
      const { ethers } = require('ethers');
      const message = `Sign this message to authenticate with Selsipads: ${nonce}`;
      const recoveredAddress = ethers.verifyMessage(message, signature);
      return recoveredAddress.toLowerCase() === walletAddress.toLowerCase();
    } catch (error) {
      return false;
    }
  }

  // STEP 7E — SIGNATURE VERIFICATION ONLY
  private verifySolanaSignature(walletAddress: string, nonce: string, signature: string): boolean {
    // STEP 7E — SIGNATURE VERIFICATION ONLY
    // Solana signature verification using tweetnacl
    try {
      const nacl = require('tweetnacl');
      const { PublicKey } = require('@solana/web3.js');
      const message = `Sign this message to authenticate with Selsipads: ${nonce}`;

      const publicKey = new PublicKey(walletAddress);
      const messageBytes = new TextEncoder().encode(message);
      const signatureBytes = Buffer.from(signature, 'base64');

      // Verify ed25519 signature
      const isValid = nacl.sign.detached.verify(
        messageBytes,
        signatureBytes,
        publicKey.toBytes()
      );

      return isValid;
    } catch (error) {
      console.error('Solana signature verification error:', error);
      return false;
    }
  }
}
