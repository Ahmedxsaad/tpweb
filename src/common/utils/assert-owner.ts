import { ForbiddenException } from '@nestjs/common';
import { AUTH_MESSAGES } from '../validation/validation-messages.js';

// 403 if the element belongs to someone else. Knows nothing about todos or
// CVs, so every "owned" element (todo, cv...) reuses it.
export function assertOwner(ownerId: number, userId: number): void {
  if (ownerId !== userId) {
    throw new ForbiddenException(AUTH_MESSAGES.notOwner);
  }
}
