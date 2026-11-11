import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { DataSource } from 'typeorm';
import { AppModule } from './../src/app.module.js';
import { AUTH_MESSAGES } from './../src/common/validation/validation-messages.js';
import { UserEntity } from './../src/user/entities/user.entity.js';

const alice = {
  username: 'alice',
  email: 'alice@example.com',
  password: 'correct-horse',
};

describe('AuthController (e2e)', () => {
  let app: INestApplication<App>;
  let aliceId: number;
  let aliceToken: string;

  const signWithAppSecret = (payload: object, expiresIn: number) =>
    jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn });

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    // Same options as main.ts.
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();

    const registered = await request(app.getHttpServer())
      .post('/auth/register')
      .send(alice)
      .expect(201);
    aliceId = (registered.body as UserEntity).id;

    const loggedIn = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ username: alice.username, password: alice.password })
      .expect(200);
    aliceToken = (loggedIn.body as { access_token: string }).access_token;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /auth/register', () => {
    it('returns the new user with the default role and without the password', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send({
          username: 'bob',
          email: 'bob@example.com',
          password: 'bob-password',
        })
        .expect(201);

      expect(response.body).toMatchObject({
        username: 'bob',
        email: 'bob@example.com',
        role: 'user',
      });
      expect(response.body).not.toHaveProperty('password');
    });

    it('stores a bcrypt hash, never the plain password', async () => {
      const stored = await app
        .get(DataSource)
        .getRepository(UserEntity)
        .createQueryBuilder('user')
        .addSelect('user.password')
        .where('user.id = :id', { id: aliceId })
        .getOneOrFail();

      expect(stored.password).not.toBe(alice.password);
      expect(stored.password).toMatch(/^\$2[aby]\$10\$/);
    });

    it('answers 409 for a username already taken', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send({ ...alice, email: 'other@example.com' })
        .expect(409);

      expect(response.body.message).toBe(AUTH_MESSAGES.usernameTaken);
    });

    it('answers 409 for an email already taken', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send({ ...alice, username: 'alice2' })
        .expect(409);

      expect(response.body.message).toBe(AUTH_MESSAGES.emailTaken);
    });

    it('refuses a role sent by the client', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send({
          username: 'mallory',
          email: 'mallory@example.com',
          password: 'mallory-password',
          role: 'admin',
        })
        .expect(400);

      expect(response.body.message).toEqual(['property role should not exist']);
    });
  });

  describe('POST /auth/login', () => {
    it('signs a token carrying the user id, username and role', () => {
      const payload = jwt.verify(
        aliceToken,
        process.env.JWT_SECRET as string,
      ) as jwt.JwtPayload;

      expect(payload).toMatchObject({
        userId: aliceId,
        username: alice.username,
        role: 'user',
      });
      expect(payload.exp).toBeGreaterThan(payload.iat as number);
    });

    it('gives the same 401 for a wrong password and an unknown user', async () => {
      const wrongPassword = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ username: alice.username, password: 'wrong-password' })
        .expect(401);
      const unknownUser = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ username: 'nobody', password: alice.password })
        .expect(401);

      expect(wrongPassword.body.message).toBe(AUTH_MESSAGES.invalidCredentials);
      expect(unknownUser.body).toEqual(wrongPassword.body);
    });
  });

  describe('GET /auth/me', () => {
    it('returns the connected user', async () => {
      const response = await request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', `Bearer ${aliceToken}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: aliceId,
        username: alice.username,
        role: 'user',
      });
      expect(response.body).not.toHaveProperty('password');
    });

    it('answers 401 without a token', async () => {
      const response = await request(app.getHttpServer())
        .get('/auth/me')
        .expect(401);

      expect(response.body.message).toBe(AUTH_MESSAGES.unauthenticated);
    });

    it('answers 401 for a malformed token', async () => {
      await request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', 'Bearer not.a.jwt')
        .expect(401);
    });

    it('answers 401 for an expired token', async () => {
      const expired = signWithAppSecret(
        { userId: aliceId, username: alice.username, role: 'user' },
        -60,
      );

      await request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', `Bearer ${expired}`)
        .expect(401);
    });

    it('answers 401 for a valid signature without a userId', async () => {
      const noUserId = signWithAppSecret({ sub: 'alice' }, 60);

      const response = await request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', `Bearer ${noUserId}`)
        .expect(401);

      expect(response.body.message).toBe(AUTH_MESSAGES.unauthenticated);
    });

    it('answers 401 when the account was deleted after login', async () => {
      const ghost = signWithAppSecret(
        { userId: 999_999, username: 'ghost', role: 'user' },
        60,
      );

      const response = await request(app.getHttpServer())
        .get('/auth/me')
        .set('Authorization', `Bearer ${ghost}`)
        .expect(401);

      expect(response.body.message).toBe(AUTH_MESSAGES.userNotFound);
    });
  });
});
