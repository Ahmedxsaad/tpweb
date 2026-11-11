// Shared token format: the E1 middleware reads userId, AuthService signs all three.
export interface JwtPayload {
  userId: number;
  username: string;
  // A RoleEnum value, typed as string because common/ never imports from user/.
  role: string;
}
