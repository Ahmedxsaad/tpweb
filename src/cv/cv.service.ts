import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GenericCrudService } from '../common/services/generic-crud.service.js';
import { assertOwner } from '../common/utils/assert-owner.js';
import { SkillService } from '../skill/skill.service.js';
import { UserEntity } from '../user/entities/user.entity.js';
import { CreateCvDto } from './dto/create-cv.dto.js';
import { UpdateCvDto } from './dto/update-cv.dto.js';
import { CvEntity } from './entities/cv.entity.js';

// The "...ForUser" methods are the ones the controller uses: they receive the
// logged-in user and apply the rules of what this user may do with CVs.
@Injectable()
export class CvService extends GenericCrudService<CvEntity> {
  constructor(
    @InjectRepository(CvEntity) repository: Repository<CvEntity>,
    private readonly skillService: SkillService,
  ) {
    super(repository);
  }

  // The owner is the logged-in user, never a field sent by the client.
  async createForUser(dto: CreateCvDto, user: UserEntity): Promise<CvEntity> {
    const { skillIds = [], ...data } = dto;
    const cv = this.repository.create({ ...data, user });
    cv.skills = await this.skillService.findByIds(skillIds); // 404 if unknown
    return this.repository.save(cv);
  }

  // Only the user's own CVs.
  findAllForUser(user: UserEntity): Promise<CvEntity[]> {
    return this.repository.find({ where: { user: { id: user.id } } });
  }

  // 404 if the CV doesn't exist, 403 if it belongs to someone else.
  async findOneForUser(id: number, user: UserEntity): Promise<CvEntity> {
    const cv = await this.findOne(id);
    assertOwner(cv.user.id, user.id);
    return cv;
  }

  async updateForUser(
    id: number,
    dto: UpdateCvDto,
    user: UserEntity,
  ): Promise<CvEntity> {
    const { skillIds, ...data } = dto;
    const cv = await this.findOneForUser(id, user); // owner only
    this.repository.merge(cv, data);
    if (skillIds) {
      cv.skills = await this.skillService.findByIds(skillIds); // replaces the list
    }
    return this.repository.save(cv);
  }

  async removeForUser(id: number, user: UserEntity): Promise<void> {
    await this.findOneForUser(id, user); // owner only
    await this.repository.softDelete(id);
  }
}
