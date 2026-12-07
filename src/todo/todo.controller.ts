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
  UseGuards,
} from '@nestjs/common';
import { StatusEnum } from './enums/status.enum.js';
import { TodoService } from './todo.service.js';
import { AddTodoDto } from './dto/add-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { TodoEntity } from './entities/todo.entity.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
import { PaginatedResult } from '../common/interfaces/paginated-result.interface.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

// Every todo route needs a logged-in user (replaces the exercise 1 middleware).
@UseGuards(JwtAuthGuard)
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
  addTodo(@Body() dto: AddTodoDto, @CurrentUser('id') userId: number) {
    return this.todoService.addTodo(dto, userId);
  }

  @Post('manual')
  addTodoManually(@Body() dto: AddTodoDto, @CurrentUser('id') userId: number) {
    return this.todoService.addTodoManually(dto, userId);
  }

  @Patch(':id')
  updateTodo(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTodoDto,
    @CurrentUser('id') userId: number,
  ) {
    return this.todoService.updateTodo(id, dto, userId);
  }

  @Delete(':id')
  deleteTodo(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ): Promise<void> {
    return this.todoService.deleteTodo(id, userId);
  }

  @Delete(':id/soft')
  softDeleteTodo(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ): Promise<void> {
    return this.todoService.softDeleteTodo(id, userId);
  }

  @Patch(':id/restore')
  restoreTodo(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ): Promise<void> {
    return this.todoService.restoreTodo(id, userId);
  }
}
