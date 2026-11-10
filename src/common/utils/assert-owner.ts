import { ForbiddenException } from '@nestjs/common';
import { AUTH_MESSAGES } from '../validation/validation-messages.js';

// Knows nothing about todos, so any owned resource can reuse it.
export function assertOwner(ownerId: number, userId: number): void {
  if (ownerId !== userId) {
    throw new ForbiddenException(AUTH_MESSAGES.notOwner);
  }
}
