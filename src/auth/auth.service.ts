import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface.js';
import { AUTH_MESSAGES } from '../common/validation/validation-messages.js';
import { UserEntity } from '../user/entities/user.entity.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { hashPassword, passwordMatches } from './utils/password.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async register({
    username,
    email,
    password,
  }: RegisterDto): Promise<UserEntity> {
    // Soft-deleted rows still hold their username and email in the unique columns.
    const existing = await this.userRepository.findOne({
      where: [{ username }, { email }],
      withDeleted: true,
    });
    if (existing) {
      throw new ConflictException(
        existing.username === username
          ? AUTH_MESSAGES.usernameTaken
          : AUTH_MESSAGES.emailTaken,
      );
    }

    const { id } = await this.userRepository.save(
      this.userRepository.create({
        username,
        email,
        password: await hashPassword(password),
      }),
    );
    // Reloaded rather than returned as saved: select: false keeps the hash out.
    return this.userRepository.findOneByOrFail({ id });
  }

  async login({
    username,
    password,
  }: LoginDto): Promise<{ access_token: string }> {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.username = :username', { username })
      .getOne();

    // One message for both cases, so the API never reveals which usernames exist.
    if (!user || !(await passwordMatches(password, user.password))) {
      throw new UnauthorizedException(AUTH_MESSAGES.invalidCredentials);
    }

    const payload: JwtPayload = {
      userId: user.id,
      username: user.username,
      role: user.role,
    };
    return { access_token: await this.jwtService.signAsync(payload) };
  }
}
