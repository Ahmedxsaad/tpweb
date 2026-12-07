import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GenericCrudService } from '../common/services/generic-crud.service.js';
import { assertOwner } from '../common/utils/assert-owner.js';
import { SkillService } from '../skill/skill.service.js';
import { UserEntity } from '../user/entities/user.entity.js';
import { RoleEnum } from '../user/enums/role.enum.js';
import { CreateCvDto } from './dto/create-cv.dto.js';
import { UpdateCvDto } from './dto/update-cv.dto.js';
import { CvEntity } from './entities/cv.entity.js';

// Roles that can see every CV. If a new role should too, add it here.
const ROLES_THAT_SEE_ALL_CVS: RoleEnum[] = [RoleEnum.ADMIN];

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

  // Admin: every CV. Other users: only their own.
  findAllForUser(user: UserEntity): Promise<CvEntity[]> {
    if (this.seesAllCvs(user)) {
      return this.findAll(); // from GenericCrudService
    }
    return this.repository.find({ where: { user: { id: user.id } } });
  }

  // Reading one CV: its owner or an admin. 404 if it doesn't exist, else 403.
  async findOneForUser(id: number, user: UserEntity): Promise<CvEntity> {
    const cv = await this.findOne(id);
    if (!this.seesAllCvs(user)) {
      assertOwner(cv.user.id, user.id);
    }
    return cv;
  }

  async updateForUser(
    id: number,
    dto: UpdateCvDto,
    user: UserEntity,
  ): Promise<CvEntity> {
    const { skillIds, ...data } = dto;
    const cv = await this.findOwnCv(id, user);
    this.repository.merge(cv, data);
    if (skillIds) {
      cv.skills = await this.skillService.findByIds(skillIds); // replaces the list
    }
    return this.repository.save(cv);
  }

  async removeForUser(id: number, user: UserEntity): Promise<void> {
    await this.findOwnCv(id, user);
    await this.repository.softDelete(id);
  }

  // Changing or deleting a CV: its owner only, even for an admin.
  private async findOwnCv(id: number, user: UserEntity): Promise<CvEntity> {
    const cv = await this.findOne(id); // 404
    assertOwner(cv.user.id, user.id); // 403
    return cv;
  }

  private seesAllCvs(user: UserEntity): boolean {
    return ROLES_THAT_SEE_ALL_CVS.includes(user.role);
  }
}
