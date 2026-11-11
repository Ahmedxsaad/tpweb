import bcrypt from 'bcrypt';

// Each extra round doubles the time needed to hash, and to brute-force, a password.
const SALT_ROUNDS = 10;

export const hashPassword = (password: string): Promise<string> =>
  bcrypt.hash(password, SALT_ROUNDS);

export const passwordMatches = (
  password: string,
  hash: string,
): Promise<boolean> => bcrypt.compare(password, hash);
