import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AUTH_MESSAGES } from '../../common/validation/validation-messages.js';
import { UserEntity } from '../../user/entities/user.entity.js';
import { UserService } from '../../user/user.service.js';
import { JwtPayload } from '../interfaces/jwt-payload.interface.js';

// Tells Passport how to check a JWT. Registered under the name 'jwt'.
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly userService: UserService,
  ) {
    super({
      // Where the token is: header "Authorization: Bearer <token>"
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false, // an expired token is refused
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  // Passport calls this only after it checked the signature and the expiry.
  // What it returns becomes request.user.
  async validate(payload: JwtPayload): Promise<UserEntity> {
    try {
      return await this.userService.findOne(payload.userId);
    } catch {
      // valid token, but the user was deleted since
      throw new UnauthorizedException(AUTH_MESSAGES.cannotAccess);
    }
  }
}
