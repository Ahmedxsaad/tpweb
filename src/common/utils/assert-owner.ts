import { ForbiddenException } from '@nestjs/common';
import { AUTH_MESSAGES } from '../validation/validation-messages.js';

// Knows nothing about todos, so any owned resource can reuse it.
// ownerId may be missing: rows created before ownership existed have no owner,
// and nobody is the owner of an ownerless row.
export function assertOwner(
  ownerId: number | null | undefined,
  userId: number,
): void {
  if (ownerId !== userId) {
    throw new ForbiddenException(AUTH_MESSAGES.notOwner);
  }
}
