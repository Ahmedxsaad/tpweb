import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import { StatusEnum } from './enums/status.enum.js';
import { TodoService } from './todo.service.js';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Delete(':id')
  deleteTodo(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.todoService.deleteTodo(id);
  }

  @Delete(':id/soft')
  softDeleteTodo(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.todoService.softDeleteTodo(id);
  }

  @Patch(':id/restore')
  restoreTodo(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.todoService.restoreTodo(id);
  }
  @Get('stats')
  countByStatus(): Promise<Record<StatusEnum, number>> {
    return this.todoService.countByStatus();
  }
}
