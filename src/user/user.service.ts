import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { GenericCrudService } from '../common/services/generic-crud.service.js';
import { AUTH_MESSAGES } from '../common/validation/validation-messages.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserEntity } from './entities/user.entity.js';
import { BCRYPT_SALT_ROUNDS } from './user.constants.js';

@Injectable()
export class UserService extends GenericCrudService<UserEntity> {
  constructor(
    @InjectRepository(UserEntity) repository: Repository<UserEntity>,
  ) {
    super(repository);
  }

  // Every way of creating a user (register, POST /user, seeder) goes through
  // here, so the password is always hashed.
  async create(dto: CreateUserDto): Promise<UserEntity> {
    const taken = await this.repository.exists({
      where: [{ username: dto.username }, { email: dto.email }], // array = OR
      withDeleted: true, // a soft-deleted user still holds its username
    });
    if (taken) {
      throw new ConflictException(AUTH_MESSAGES.alreadyTaken); // 409
    }

    const password = await bcrypt.hash(dto.password, BCRYPT_SALT_ROUNDS);
    return super.create({ ...dto, password });
  }

  // A new password sent in an update is hashed too.
  async update(id: number, dto: UpdateUserDto): Promise<UserEntity> {
    const password = dto.password
      ? await bcrypt.hash(dto.password, BCRYPT_SALT_ROUNDS)
      : undefined; // undefined = not sent: merge() leaves the old one
    return super.update(id, { ...dto, password });
  }

  // Login needs the hash, which select: false normally leaves out.
  findByUsernameWithPassword(username: string): Promise<UserEntity | null> {
    return this.repository.findOne({
      where: { username },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        password: true,
      },
    });
  }
}
