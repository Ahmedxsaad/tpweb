import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AUTH_MESSAGES } from '../../common/validation/validation-messages.js';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  // Passport answers a bare "Unauthorized"; errors thrown by JwtStrategy.validate pass through.
  override handleRequest<TUser>(error: unknown, user: TUser | false): TUser {
    if (error) {
      throw error;
    }
    if (!user) {
      throw new UnauthorizedException(AUTH_MESSAGES.unauthenticated);
    }
    return user;
  }
}
