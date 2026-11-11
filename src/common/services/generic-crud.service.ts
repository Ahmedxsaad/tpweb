import { NotFoundException } from '@nestjs/common';
import {
  DeepPartial,
  FindOptionsRelations,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
} from 'typeorm';
import { notFoundMessage } from '../validation/validation-messages.js';

export abstract class GenericCrudService<
  T extends ObjectLiteral & { id: number },
> {
  // Subclasses override this to load their relations in findAll and findOne.
  protected readonly relations: FindOptionsRelations<T> = {};

  constructor(protected readonly repository: Repository<T>) {}

  create(dto: DeepPartial<T>): Promise<T> {
    const entity = this.repository.create(dto);
    return this.repository.save(entity);
  }

  findAll(): Promise<T[]> {
    return this.repository.find({ relations: this.relations });
  }

  async findOne(id: number): Promise<T> {
    const entity = await this.repository.findOne({
      where: { id } as FindOptionsWhere<T>,
      relations: this.relations,
    });
    if (!entity) {
      throw new NotFoundException(notFoundMessage(id));
    }
    return entity;
  }

  async update(id: number, dto: DeepPartial<T>): Promise<T> {
    const entity = await this.repository.preload({ ...dto, id } as DeepPartial<T>);
    if (!entity) {
      throw new NotFoundException(notFoundMessage(id));
    }
    return this.repository.save(entity);
  }

  async remove(id: number): Promise<T> {
    const entity = await this.findOne(id);
    return this.repository.remove(entity);
  }

  async softRemove(id: number): Promise<T> {
    const entity = await this.findOne(id);
    return this.repository.softRemove(entity);
  }
}
