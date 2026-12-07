import { Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { AUTH_MESSAGES } from '../common/validation/validation-messages.js';
import { UserEntity } from '../user/entities/user.entity.js';
import { UserService } from '../user/user.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

  // UserService.create checks username/email (409) and hashes the password.
  register(dto: RegisterDto): Promise<UserEntity> {
    return this.userService.create(dto);
  }

  async login(dto: LoginDto): Promise<UserEntity> {
    const user = await this.userService.findByUsernameWithPassword(
      dto.username,
    );

    // bcrypt.compare hashes the typed password the same way and compares.
    // Same message for "unknown user" and "wrong password": we don't tell
    // an attacker which usernames exist.
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException(AUTH_MESSAGES.badCredentials); // 401
    }

    return user; // exercise 5 will return a JWT instead
  }
}
