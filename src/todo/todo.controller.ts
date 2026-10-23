import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { StatusEnum } from './enums/status.enum.js';
import { TodoService } from './todo.service.js';
import { AddTodoDto } from './dto/add-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { TodoEntity } from './entities/todo.entity.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
import { PaginatedResult } from '../common/interfaces/paginated-result.interface.js';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) { }

  @Get('stats')
  countByStatus(): Promise<Record<StatusEnum, number>> {
    return this.todoService.countByStatus();
  }
  @Get()
  findAll(@Query() query: SearchTodoDto): Promise<PaginatedResult<TodoEntity>> {
    return this.todoService.findAll(query);

  }
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.findOne(id);
  }

  @Post()
  addTodo(@Body() dto: AddTodoDto) {
    return this.todoService.addTodo(dto);
  }

  @Post('manual')
  addTodoManually(@Body() dto: AddTodoDto) {
    return this.todoService.addTodoManually(dto);
  }

  @Patch(':id')
  updateTodo(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTodoDto,
  ) {
    return this.todoService.updateTodo(id, dto);
  }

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
}
