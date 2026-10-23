import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsWhere } from 'typeorm';
import { notFoundMessage } from '../common/validation/validation-messages.js';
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
  async findOne(id: number): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOneBy({ id });

    if (!todo) {
      throw new NotFoundException(notFoundMessage(id));
    }

    return todo;
  }

  // version 1 ----
  async addTodoManually(dto: AddTodoDto): Promise<TodoEntity> {
    const todo = new TodoEntity();
    todo.name = dto.name;
    todo.description = dto.description;

    return this.todoRepository.save(todo);
  }

  //version 2
  async addTodo(dto: AddTodoDto): Promise<TodoEntity> {
    const todo = this.todoRepository.create(dto);

    return this.todoRepository.save(todo);
  }

  async updateTodo(id: number, dto: UpdateTodoDto): Promise<TodoEntity> {
    const todo = await this.todoRepository.preload({ id, ...dto });

    if (!todo) {
      throw new NotFoundException(notFoundMessage(id));
    }

    return this.todoRepository.save(todo);
  }

  async deleteTodo(id: number): Promise<void> {
    const result = await this.todoRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Todo avec l'id ${id} introuvable`);
    }
  }

  async softDeleteTodo(id: number): Promise<void> {
    const result = await this.todoRepository.softDelete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Todo avec l'id ${id} introuvable`);
    }
  }

  async restoreTodo(id: number): Promise<void> {
    const result = await this.todoRepository.restore(id);

    if (result.affected === 0) {
      throw new NotFoundException(
        `Todo avec l'id ${id} introuvable ou non restaurable`,
      );
    }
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

