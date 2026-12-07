import { RoleEnum } from '../../user/enums/role.enum.js';

// What we put inside the token (readable by anyone on jwt.io: no secrets here).
export interface JwtPayload {
  userId: number;
  username: string;
  role: RoleEnum;
}
