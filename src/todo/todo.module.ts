import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoEntity } from './entities/todo.entity.js';
import { TodoController } from './todo.controller.js';
import { TodoService } from './todo.service.js';

// TP2 exercise 4: the AuthMiddleware (exercise 1) is no longer applied here.
// The real authentication (AuthModule + JWT) replaces it.
@Module({
  imports: [TypeOrmModule.forFeature([TodoEntity])],
  controllers: [TodoController],
  providers: [TodoService],
})
export class TodoModule {}
