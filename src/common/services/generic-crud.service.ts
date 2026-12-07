import { NotFoundException } from '@nestjs/common';
import { DeepPartial, FindOptionsWhere, In, Repository } from 'typeorm';
import { notFoundMessage } from '../validation/validation-messages.js';

// The five CRUD methods, written once for any entity that has a numeric id.
// UserService, SkillService and CvService extend this class.
export abstract class GenericCrudService<Entity extends { id: number }> {
  constructor(protected readonly repository: Repository<Entity>) {}

  create(dto: DeepPartial<Entity>): Promise<Entity> {
    const entity = this.repository.create(dto);
    return this.repository.save(entity);
  }

  findAll(): Promise<Entity[]> {
    return this.repository.find();
  }

  async findOne(id: number): Promise<Entity> {
    const entity = await this.repository.findOneBy({
      id,
    } as FindOptionsWhere<Entity>);

    if (!entity) {
      throw new NotFoundException(notFoundMessage(id));
    }
    return entity;
  }

  // Every entity whose id is in ids; 404 on the first id that doesn't exist.
  async findByIds(ids: number[]): Promise<Entity[]> {
    const entities = await this.repository.findBy({
      id: In(ids),
    } as FindOptionsWhere<Entity>);

    const missingId = ids.find(
      (id) => !entities.some((entity) => entity.id === id),
    );
    if (missingId !== undefined) {
      throw new NotFoundException(notFoundMessage(missingId));
    }
    return entities;
  }

  async update(id: number, dto: DeepPartial<Entity>): Promise<Entity> {
    const entity = await this.findOne(id);
    this.repository.merge(entity, dto); // copies only the fields that were sent
    return this.repository.save(entity);
  }

  // Soft delete, like in TP1: the row stays but gets a deletedAt date.
  async remove(id: number): Promise<void> {
    await this.findOne(id); // 404 if it doesn't exist
    await this.repository.softDelete(id);
  }
}
