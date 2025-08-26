/* Authentication types */

/**
 * Represents the payload of an OAuth2 token.
 */
export interface OAuth2Token {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

/**
 * Represents a JSON Web Token payload.
 */
export interface JwtPayload {
  userId: string;
  roles: string[];
  exp: number;
  iat: number;
}

/**
 * Represents the authentication request.
 */
export interface AuthRequest {
  username: string;
  password: string;
}