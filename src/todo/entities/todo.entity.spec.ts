import { Test, type TestingModule } from '@nestjs/testing';
import { getRepositoryToken, TypeOrmModule } from '@nestjs/typeorm';
import { DataSource, type Repository } from 'typeorm';
import { TimestampEntities } from '../../common/entities/timestamp.entity.js';
import { StatusEnum } from '../enums/status.enum.js';
import { TodoModule } from '../todo.module.js';
import { TodoService } from '../todo.service.js';
import { TodoEntity } from './todo.entity.js';

describe('TodoEntity persistence', () => {
  let module: TestingModule;
  let dataSource: DataSource;
  let repository: Repository<TodoEntity>;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'better-sqlite3',
          database: ':memory:',
          autoLoadEntities: true,
          synchronize: true,
        }),
        TodoModule,
      ],
    }).compile();

    dataSource = module.get(DataSource);
    repository = dataSource.getRepository(TodoEntity);
  });

  beforeEach(async () => {
    await repository.clear();
  });

  afterAll(async () => {
    await module?.close();
  });

  const createTodo = () =>
    repository.save(
      repository.create({
        name: 'Read',
        description: 'Read the NestJS documentation',
      }),
    );

  it('registers the todo table without a separate timestamp table', async () => {
    const tables: { name: string }[] = await dataSource.query(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'",
    );
    expect(tables.map(({ name }) => name)).toEqual(['todo']);
    const columns: { name: string }[] = await dataSource.query(
      "PRAGMA table_info('todo')",
    );
    expect(columns.map(({ name }) => name).sort()).toEqual(
      [
        'id',
        'name',
        'description',
        'status',
        'createdAt',
        'updatedAt',
        'deletedAt',
      ].sort(),
    );
  });

  it('makes the repository available to TodoService through TodoModule', () => {
    expect(module.get(TodoService)).toBeInstanceOf(TodoService);
    expect(module.get(getRepositoryToken(TodoEntity))).toBe(repository);
  });

  it('generates an integer id, pending status and inherited dates on insert', async () => {
    const saved = await createTodo();
    const todo = await repository.findOneByOrFail({ id: saved.id });

    expect(Number.isInteger(todo.id)).toBe(true);
    expect(todo.id).toBeGreaterThan(0);
    expect(todo.status).toBe(StatusEnum.PENDING);
    expect(todo).toBeInstanceOf(TimestampEntities);
    expect(todo.createdAt).toBeInstanceOf(Date);
    expect(todo.updatedAt).toBeInstanceOf(Date);
    expect(todo.deletedAt).toBeNull();
  });

  it.each(Object.values(StatusEnum))('persists status %s', async (status) => {
    const todo = await createTodo();
    await repository.update(todo.id, { status });
    expect((await repository.findOneByOrFail({ id: todo.id })).status).toBe(
      status,
    );
  });

  it('rejects status values outside the enum at the database level', async () => {
    await expect(
      dataSource.query(
        'INSERT INTO todo (name, description, status) VALUES (?, ?, ?)',
        ['Read', 'Read the NestJS documentation', 'unknown'],
      ),
    ).rejects.toThrow(/CHECK constraint failed/);
  });

  it('updates updatedAt automatically and keeps createdAt immutable', async () => {
    const todo = await createTodo();
    const oldUpdatedAt = '2000-01-01 00:00:00';
    await dataSource.query('UPDATE todo SET updatedAt = ? WHERE id = ?', [
      oldUpdatedAt,
      todo.id,
    ]);

    await repository.update(todo.id, {
      name: 'Updated',
      createdAt: new Date(0),
    });
    const updated = await repository.findOneByOrFail({ id: todo.id });

    expect(updated.name).toBe('Updated');
    expect(updated.createdAt).toEqual(todo.createdAt);
    expect(updated.updatedAt.getTime()).toBeGreaterThan(
      new Date('2000-01-01T00:00:00Z').getTime(),
    );
  });

  it('supports soft deletion and restoration through the inherited deletedAt', async () => {
    const todo = await createTodo();
    await repository.softDelete(todo.id);

    expect(await repository.findOneBy({ id: todo.id })).toBeNull();
    const deleted = await repository.findOneOrFail({
      where: { id: todo.id },
      withDeleted: true,
    });
    expect(deleted.deletedAt).toBeInstanceOf(Date);

    await repository.restore(todo.id);
    const restored = await repository.findOneByOrFail({ id: todo.id });
    expect(restored.deletedAt).toBeNull();
    expect(restored.createdAt).toEqual(todo.createdAt);
  });
});
