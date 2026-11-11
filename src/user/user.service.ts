import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GenericCrudService } from '../common/services/generic-crud.service.js';
import { UserEntity } from './entities/user.entity.js';

@Injectable()
export class UserService extends GenericCrudService<UserEntity> {
  constructor(@InjectRepository(UserEntity) repository: Repository<UserEntity>) {
    super(repository);
  }
}
