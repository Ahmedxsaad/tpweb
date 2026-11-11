import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsRelations, Repository } from 'typeorm';
import { GenericCrudService } from '../common/services/generic-crud.service.js';
import { CvEntity } from './entities/cv.entity.js';

@Injectable()
export class CvService extends GenericCrudService<CvEntity> {
  protected override readonly relations: FindOptionsRelations<CvEntity> = {
    user: true,
    skills: true,
  };

  constructor(@InjectRepository(CvEntity) repository: Repository<CvEntity>) {
    super(repository);
  }
}
