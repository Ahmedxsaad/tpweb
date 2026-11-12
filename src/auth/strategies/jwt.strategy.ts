import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { JwtPayload } from '../../common/interfaces/jwt-payload.interface.js';
import { AUTH_MESSAGES } from '../../common/validation/validation-messages.js';
import { UserEntity } from '../../user/entities/user.entity.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  // Reloads the user so a deleted account or a changed role applies before the token expires.
  async validate(payload: JwtPayload): Promise<UserEntity> {
    // findOneBy drops undefined criteria and would return the first user in the table.
    if (typeof payload.userId !== 'number') {
      throw new UnauthorizedException(AUTH_MESSAGES.unauthenticated);
    }
    const user = await this.userRepository.findOneBy({ id: payload.userId });
    if (!user) {
      throw new UnauthorizedException(AUTH_MESSAGES.userNotFound);
    }
    return user;
  }
}
