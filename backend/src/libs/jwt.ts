import jwt from 'jsonwebtoken';

// STEP 7A — AUTH + PROFILE ONLY
const JWT_SECRET = process.env.JWT_SECRET || 'change-this-in-production';
const TOKEN_EXPIRY = '15m';

export interface JWTPayload {
  userId: string;
  walletAddress: string;
}

export function signToken(payload: JWTPayload): string {
  // STEP 7A — AUTH + PROFILE ONLY
  // Token expiry: 15 minutes (no refresh implemented yet)
  return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}
