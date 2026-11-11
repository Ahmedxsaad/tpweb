import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, FindOptionsRelations, In, Repository } from 'typeorm';
import { GenericCrudService } from '../common/services/generic-crud.service.js';
import { notFoundMessage } from '../common/validation/validation-messages.js';
import { SkillEntity } from '../skill/entities/skill.entity.js';
import type { CreateCvDto } from './dto/create-cv.dto.js';
import { CvEntity } from './entities/cv.entity.js';

type CvInput = DeepPartial<CvEntity> & Pick<CreateCvDto, 'skillIds'>;

@Injectable()
export class CvService extends GenericCrudService<CvEntity> {
  protected override readonly relations: FindOptionsRelations<CvEntity> = {
    user: true,
    skills: true,
  };

  constructor(
    @InjectRepository(CvEntity) repository: Repository<CvEntity>,
    @InjectRepository(SkillEntity)
    private readonly skillRepository: Repository<SkillEntity>,
  ) {
    super(repository);
  }

  override async create({ skillIds, ...cv }: CvInput): Promise<CvEntity> {
    if (skillIds !== undefined) {
      cv.skills = await this.findSkills(skillIds);
    }
    return super.create(cv);
  }

  override async update(
    id: number,
    { skillIds, ...cv }: CvInput,
  ): Promise<CvEntity> {
    if (skillIds !== undefined) {
      cv.skills = await this.findSkills(skillIds);
    }
    return super.update(id, cv);
  }

  private async findSkills(ids: number[]): Promise<SkillEntity[]> {
    const skills = await this.skillRepository.findBy({ id: In(ids) });
    const foundIds = new Set(skills.map((skill) => skill.id));
    const missingId = ids.find((id) => !foundIds.has(id));
    if (missingId !== undefined) {
      throw new NotFoundException(notFoundMessage(missingId));
    }
    return skills;
  }
}
