import { SchemaPath, validate } from '@angular/forms/signals';

export const BLACKLISTED_EMAILS: readonly string[] = [
  'seif@insat.com',
  'saad@outlook.com',
  'louay@gmail.com',
];

export function notBlacklisted(path: SchemaPath<string>, blacklist: readonly string[]) {
  validate(path, ({ value }) =>
    blacklist.includes(value().trim().toLowerCase())
      ? { kind: 'blacklisted', message: "Cet email n'est pas autorisé." }
      : null,
  );
}
