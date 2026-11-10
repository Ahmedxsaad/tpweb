import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { Request } from 'express';

// The controller reads the userId the middleware attached, never req itself.
export const UserId = createParamDecorator(
  (_data: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<Request>().userId,
);
