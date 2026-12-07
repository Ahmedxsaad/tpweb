import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { Request } from 'express';

// @UserId() in a controller method gives the userId the AuthMiddleware stored.
export const UserId = createParamDecorator(
  (_data: unknown, context: ExecutionContext): number | undefined =>
    context.switchToHttp().getRequest<Request>().userId,
);
