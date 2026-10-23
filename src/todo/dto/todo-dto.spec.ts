import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { StatusEnum } from '../enums/status.enum.js';
import { AddTodoDto } from './add-todo.dto.js';
import { UpdateTodoDto } from './update-todo.dto.js';

// Same options as main.ts.
const pipe = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
});

type TodoDto = typeof AddTodoDto | typeof UpdateTodoDto;

const validate = (body: unknown, metatype: TodoDto) =>
  pipe.transform(body, { type: 'body', metatype });

const errorsFor = async (
  body: unknown,
  metatype: TodoDto,
): Promise<string[]> => {
  try {
    await validate(body, metatype);
  } catch (error) {
    if (error instanceof BadRequestException) {
      return (error.getResponse() as { message: string[] }).message;
    }
    throw error;
  }
  throw new Error('expected the body to be rejected');
};

const validTodo = {
  name: 'Courses',
  description: 'Acheter du pain et du lait',
};

describe('AddTodoDto', () => {
  it('accepts a valid body and returns a DTO instance', async () => {
    const dto = await validate(validTodo, AddTodoDto);

    expect(dto).toBeInstanceOf(AddTodoDto);
    expect(dto).toEqual(validTodo);
  });

  it('rejects an empty name', async () => {
    const errors = await errorsFor({ ...validTodo, name: '' }, AddTodoDto);

    expect(errors).toContain('Le champ name est obligatoire');
  });

  it('fills $constraint1 with the minimum length', async () => {
    const errors = await errorsFor({ ...validTodo, name: 'ab' }, AddTodoDto);

    expect(errors).toEqual([
      'Le champ name doit contenir au moins 3 caractères',
    ]);
  });

  it('rejects a name longer than 10 characters', async () => {
    const errors = await errorsFor(
      { ...validTodo, name: 'a'.repeat(11) },
      AddTodoDto,
    );

    expect(errors).toEqual([
      'Le champ name doit contenir au plus 10 caractères',
    ]);
  });

  it('rejects a description shorter than 10 characters', async () => {
    const errors = await errorsFor(
      { ...validTodo, description: 'court' },
      AddTodoDto,
    );

    expect(errors).toEqual([
      'Le champ description doit contenir au moins 10 caractères',
    ]);
  });

  it('rejects a number where a string is expected', async () => {
    const errors = await errorsFor({ ...validTodo, name: 12345 }, AddTodoDto);

    expect(errors).toContain(
      'Le champ name doit être une chaîne de caractères',
    );
  });

  it('rejects missing fields', async () => {
    const errors = await errorsFor({}, AddTodoDto);

    expect(errors).toContain('Le champ name est obligatoire');
    expect(errors).toContain('Le champ description est obligatoire');
  });

  it('rejects a field that is not in the DTO', async () => {
    const errors = await errorsFor({ ...validTodo, id: 99 }, AddTodoDto);

    expect(errors).toEqual(['property id should not exist']);
  });

  it('rejects a status on creation', async () => {
    const errors = await errorsFor(
      { ...validTodo, status: StatusEnum.DONE },
      AddTodoDto,
    );

    expect(errors).toEqual(['property status should not exist']);
  });
});

describe('UpdateTodoDto', () => {
  it('accepts an empty body', async () => {
    await expect(validate({}, UpdateTodoDto)).resolves.toEqual({});
  });

  it('accepts a single field', async () => {
    await expect(
      validate({ status: StatusEnum.IN_PROGRESS }, UpdateTodoDto),
    ).resolves.toEqual({ status: StatusEnum.IN_PROGRESS });
  });

  it('keeps the length rules inherited from AddTodoDto', async () => {
    const errors = await errorsFor({ name: 'ab' }, UpdateTodoDto);

    expect(errors).toEqual([
      'Le champ name doit contenir au moins 3 caractères',
    ]);
  });

  it('lists the allowed values for an unknown status', async () => {
    const errors = await errorsFor({ status: 'archived' }, UpdateTodoDto);

    expect(errors).toEqual([
      "Le champ status doit avoir l'une des valeurs suivantes : pending, in_progress, done",
    ]);
  });

  it('rejects null instead of treating it as omitted', async () => {
    const errors = await errorsFor({ name: null, status: null }, UpdateTodoDto);

    expect(errors).toContain('Le champ name est obligatoire');
    expect(errors).toContain(
      "Le champ status doit avoir l'une des valeurs suivantes : pending, in_progress, done",
    );
  });
});
