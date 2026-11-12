import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, FindOptionsRelations, In, Repository } from 'typeorm';
import { GenericCrudService } from '../common/services/generic-crud.service.js';
import { assertOwner } from '../common/utils/assert-owner.js';
import {
  AUTH_MESSAGES,
  notFoundMessage,
} from '../common/validation/validation-messages.js';
import { SkillEntity } from '../skill/entities/skill.entity.js';
import { RoleEnum } from '../user/enums/role.enum.js';
import { UserEntity } from '../user/entities/user.entity.js';
import type { CreateCvDto } from './dto/create-cv.dto.js';
import type { UpdateCvDto } from './dto/update-cv.dto.js';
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

  // The owner is the connected user. It is set after the spread of the dto, and
  // the dto has no user field anyway, so the client can never choose it.
  createFor(dto: CreateCvDto, user: UserEntity): Promise<CvEntity> {
    return this.create({ ...dto, user });
  }

  // E8: an admin gets every CV, a user only their own.
  findAllFor(user: UserEntity): Promise<CvEntity[]> {
    if (this.isAdmin(user)) {
      return this.findAll();
    }
    return this.repository.find({
      where: { user: { id: user.id } },
      relations: this.relations,
    });
  }

  // Reading: the owner or an admin. Writing is stricter, see findOwned.
  async findOneFor(id: number, user: UserEntity): Promise<CvEntity> {
    const cv = await this.findOne(id);
    if (!this.isAdmin(user) && cv.user?.id !== user.id) {
      throw new ForbiddenException(AUTH_MESSAGES.cannotViewCv);
    }
    return cv;
  }

  async updateFor(
    id: number,
    dto: UpdateCvDto,
    user: UserEntity,
  ): Promise<CvEntity> {
    await this.findOwned(id, user);
    return this.update(id, dto);
  }

  async removeFor(id: number, user: UserEntity): Promise<CvEntity> {
    const cv = await this.findOwned(id, user);
    return this.repository.remove(cv);
  }

  // 404 first (findOne), then 403: a missing CV is not a forbidden one.
  // Admins are not exempt: only the owner modifies (to confirm with the teacher).
  private async findOwned(id: number, user: UserEntity): Promise<CvEntity> {
    const cv = await this.findOne(id);
    assertOwner(cv.user?.id, user.id);
    return cv;
  }

  // The only place that knows which role sees everything.
  private isAdmin(user: UserEntity): boolean {
    return user.role === RoleEnum.ADMIN;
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
