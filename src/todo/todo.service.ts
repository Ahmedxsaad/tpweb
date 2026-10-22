import { Injectable, NotFoundException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TodoEntity } from './entities/todo.entity.js';
import { StatusEnum } from './enums/status.enum.js';


@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) {}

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
}

