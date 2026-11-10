// Shared token format: the middleware reads it, AuthModule will sign it.
export interface JwtPayload {
  userId: number;
}
