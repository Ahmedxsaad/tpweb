import { SchemaPath, validate } from '@angular/forms/signals';

export const BLACKLISTED_EMAILS: readonly string[] = [
  'test@test.com',
  'admin@admin.com',
  'spam@spam.com',
];

export function notBlacklisted(path: SchemaPath<string>, blacklist: readonly string[]) {
  validate(path, ({ value }) =>
    blacklist.includes(value().trim().toLowerCase())
      ? { kind: 'blacklisted', message: "Cet email n'est pas autorisé." }
      : null,
  );
}
