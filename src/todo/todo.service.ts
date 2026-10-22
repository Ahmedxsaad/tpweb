import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { notFoundMessage } from '../common/validation/validation-messages.js';
import { TodoEntity } from './entities/todo.entity.js';
import { AddTodoDto } from './dto/add-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) {}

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
}
