import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GenericCrudService } from '../common/services/generic-crud.service.js';
import { SkillService } from '../skill/skill.service.js';
import { UserService } from '../user/user.service.js';
import { CreateCvDto } from './dto/create-cv.dto.js';
import { UpdateCvDto } from './dto/update-cv.dto.js';
import { CvEntity } from './entities/cv.entity.js';

@Injectable()
export class CvService extends GenericCrudService<CvEntity> {
  constructor(
    @InjectRepository(CvEntity) repository: Repository<CvEntity>,
    private readonly userService: UserService,
    private readonly skillService: SkillService,
  ) {
    super(repository);
  }

  // Only create and update are different for a CV: the client sends ids
  // (userId, skillIds), we turn them into the real User and Skill objects
  // (404 if one doesn't exist) and TypeORM saves the links.
  async create(dto: CreateCvDto): Promise<CvEntity> {
    const { userId, skillIds = [], ...data } = dto;
    const cv = this.repository.create(data);
    cv.user = await this.userService.findOne(userId);
    cv.skills = await this.skillService.findByIds(skillIds);
    return this.repository.save(cv);
  }

  async update(id: number, dto: UpdateCvDto): Promise<CvEntity> {
    const { skillIds, ...data } = dto;
    const cv = await this.findOne(id);
    this.repository.merge(cv, data);
    if (skillIds) {
      cv.skills = await this.skillService.findByIds(skillIds); // replaces the list
    }
    return this.repository.save(cv);
  }
}
