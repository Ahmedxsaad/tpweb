import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsWhere } from 'typeorm';
import { notFoundMessage } from '../common/validation/validation-messages.js';
import { assertOwner } from '../common/utils/assert-owner.js';
import { TodoEntity } from './entities/todo.entity.js';
import { StatusEnum } from './enums/status.enum.js';
import { AddTodoDto } from './dto/add-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
import { PaginatedResult } from '../common/interfaces/paginated-result.interface.js';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) { }
  // find all 
  async findAll(query: SearchTodoDto): Promise<PaginatedResult<TodoEntity>> { // interface adds [] no need to mention it here
    const { search, status, page, limit } = query; // 2 from dto
    const statusFilter: FindOptionsWhere<TodoEntity> = status ? { status } : {} // handles {} so it does not send error
    const where = search
      ? [
        { ...statusFilter, name: Like(`%${search}%`) },
        { ...statusFilter, description: Like(`%${search}%`) },

      ] //(name LIKE '%pain%' AND status = 'pending') OR (description LIKE '%pain%' AND status = 'pending')
      // equivalent to (name or describtion) and status
      : statusFilter;

    const [data, total] = await this.todoRepository.findAndCount({
      where,
      order: { id: 'ASC' },
      skip: (page - 1) * limit,
      take: limit, // how many rows to return at most
    });

    return {
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) } // rounds up todos per page

    };

  }
  // withDeleted: restore has to see a todo the other routes must ignore.
  async findOne(id: number, withDeleted = false): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOne({
      where: { id },
      withDeleted,
    });

    if (!todo) {
      throw new NotFoundException(notFoundMessage(id));
    }

    return todo;
  }

  // version 1 ----
  async addTodoManually(dto: AddTodoDto, userId: number): Promise<TodoEntity> {
    const todo = new TodoEntity();
    todo.name = dto.name;
    todo.description = dto.description;
    todo.userId = userId;

    return this.todoRepository.save(todo);
  }

  //version 2
  async addTodo(dto: AddTodoDto, userId: number): Promise<TodoEntity> {
    const todo = this.todoRepository.create({ ...dto, userId });

    return this.todoRepository.save(todo);
  }

  async updateTodo(
    id: number,
    dto: UpdateTodoDto,
    userId: number,
  ): Promise<TodoEntity> {
    const todo = await this.findOne(id);
    assertOwner(todo.userId, userId);

    // merge is what preload did after its own findOne, without a second query.
    return this.todoRepository.save(this.todoRepository.merge(todo, dto));
  }

  async deleteTodo(id: number, userId: number): Promise<void> {
    const todo = await this.findOne(id);
    assertOwner(todo.userId, userId);

    await this.todoRepository.remove(todo);
  }

  async softDeleteTodo(id: number, userId: number): Promise<void> {
    const todo = await this.findOne(id);
    assertOwner(todo.userId, userId);

    await this.todoRepository.softRemove(todo);
  }

  async restoreTodo(id: number, userId: number): Promise<void> {
    const todo = await this.findOne(id, true);
    assertOwner(todo.userId, userId);

    await this.todoRepository.recover(todo);
  }

  async countByStatus(): Promise<Record<StatusEnum, number>> {
    const rows = await this.todoRepository
      .createQueryBuilder('todo')
      .select('todo.status', 'status')
      .addSelect('COUNT(todo.id)', 'count')
      .groupBy('todo.status')
      .getRawMany<{ status: StatusEnum; count: string }>();

    const stats = Object.values(StatusEnum).reduce(
      (result, status) => {
        result[status] = 0;
        return result;
      },
      {} as Record<StatusEnum, number>,
    );

    for (const row of rows) {
      stats[row.status] = Number(row.count);
    }

    return stats;
  }
}

