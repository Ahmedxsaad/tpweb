import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { DataSource } from 'typeorm';
import { AppModule } from './../src/app.module.js';
import { AUTH_MESSAGES } from './../src/common/validation/validation-messages.js';
import { CvEntity } from './../src/cv/entities/cv.entity.js';
import { SkillEntity } from './../src/skill/entities/skill.entity.js';
import { RoleEnum } from './../src/user/enums/role.enum.js';
import { UserEntity } from './../src/user/entities/user.entity.js';

const PASSWORD = 'correct-horse';
const cvBody = (cin: string, extra: object = {}) => ({
  name: 'Ben Salah',
  firstname: 'Aymen',
  age: 30,
  cin,
  job: 'Developer',
  path: 'cv.pdf',
  ...extra,
});

describe('Authorization (e2e)', () => {
  let app: INestApplication<App>;
  let dataSource: DataSource;
  const users: Record<string, { id: number; token: string }> = {};

  const http = () => request(app.getHttpServer());
  const as = (name: string) => `Bearer ${users[name].token}`;

  const signUp = async (username: string) => {
    const registered = await http()
      .post('/auth/register')
      .send({ username, email: `${username}@example.com`, password: PASSWORD })
      .expect(201);
    users[username] = { id: (registered.body as UserEntity).id, token: '' };
  };
  const logIn = async (username: string) => {
    const response = await http()
      .post('/auth/login')
      .send({ username, password: PASSWORD })
      .expect(200);
    users[username].token = (
      response.body as { access_token: string }
    ).access_token;
  };
  const createCv = async (owner: string, cin: string, extra: object = {}) => {
    const response = await http()
      .post('/cv')
      .set('Authorization', as(owner))
      .send(cvBody(cin, extra))
      .expect(201);
    return response.body as CvEntity;
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
    dataSource = app.get(DataSource);

    for (const name of ['alice', 'bob', 'root']) {
      await signUp(name);
    }
    // Registration can never create an admin, so promote one in the database.
    await dataSource
      .getRepository(UserEntity)
      .update(users.root.id, { role: RoleEnum.ADMIN });
    for (const name of ['alice', 'bob', 'root']) {
      await logIn(name);
    }
  });

  afterAll(async () => {
    await app.close();
  });

  describe('E6 · CV routes need a login', () => {
    it.each([
      ['GET', '/cv'],
      ['POST', '/cv'],
      ['GET', '/cv/1'],
      ['PATCH', '/cv/1'],
      ['DELETE', '/cv/1'],
    ])('%s %s answers 401 without a token', async (method, path) => {
      const response = await http()
        [method.toLowerCase() as 'get'](path)
        .expect(401);
      expect(response.body.message).toBe(AUTH_MESSAGES.unauthenticated);
    });
  });

  describe('E6 · ownership', () => {
    it('makes the connected user the owner of the CV they create', async () => {
      const cv = await createCv('alice', '10000001');

      expect(cv.user).toMatchObject({ id: users.alice.id });
    });

    it('refuses an owner sent in the body: the dto has no such field', async () => {
      await http()
        .post('/cv')
        .set('Authorization', as('alice'))
        .send(cvBody('10000002', { user: { id: users.bob.id } }))
        .expect(400);
      await http()
        .post('/cv')
        .set('Authorization', as('alice'))
        .send(cvBody('10000002', { userId: users.bob.id }))
        .expect(400);
    });

    it('lets the owner read, update and delete their CV', async () => {
      const cv = await createCv('alice', '10000003');

      await http()
        .get(`/cv/${cv.id}`)
        .set('Authorization', as('alice'))
        .expect(200);
      const updated = await http()
        .patch(`/cv/${cv.id}`)
        .set('Authorization', as('alice'))
        .send({ job: 'Architect' })
        .expect(200);
      expect(updated.body).toMatchObject({ job: 'Architect' });
      // The update must not change the owner: read it back, PATCH does not load the relation.
      const reread = await http()
        .get(`/cv/${cv.id}`)
        .set('Authorization', as('alice'))
        .expect(200);
      expect(reread.body.user).toMatchObject({ id: users.alice.id });
      await http()
        .delete(`/cv/${cv.id}`)
        .set('Authorization', as('alice'))
        .expect(200);
      await http()
        .get(`/cv/${cv.id}`)
        .set('Authorization', as('alice'))
        .expect(404);
    });

    it("answers 403 when a user reads, updates or deletes someone else's CV", async () => {
      const cv = await createCv('alice', '10000004');

      const read = await http()
        .get(`/cv/${cv.id}`)
        .set('Authorization', as('bob'))
        .expect(403);
      expect(read.body.message).toBe(AUTH_MESSAGES.cannotViewCv);
      const update = await http()
        .patch(`/cv/${cv.id}`)
        .set('Authorization', as('bob'))
        .send({ job: 'Hacked' })
        .expect(403);
      expect(update.body.message).toBe(AUTH_MESSAGES.notOwner);
      await http()
        .delete(`/cv/${cv.id}`)
        .set('Authorization', as('bob'))
        .expect(403);

      // Still there and unchanged.
      const after = await http()
        .get(`/cv/${cv.id}`)
        .set('Authorization', as('alice'))
        .expect(200);
      expect(after.body).toMatchObject({ job: 'Developer' });
    });

    it('answers 404, not 403, for a CV that does not exist', async () => {
      await http()
        .patch('/cv/999999')
        .set('Authorization', as('bob'))
        .send({ job: 'Ghost' })
        .expect(404);
      await http()
        .delete('/cv/999999')
        .set('Authorization', as('bob'))
        .expect(404);
    });

    it('keeps attaching skills through skillIds', async () => {
      const skill = await dataSource
        .getRepository(SkillEntity)
        .save({ designation: 'NestJS' });
      const cv = await createCv('bob', '10000005', { skillIds: [skill.id] });

      expect(cv.skills).toHaveLength(1);
    });

    it('gives nobody ownership of a CV without an owner, admin included', async () => {
      const orphan = await dataSource
        .getRepository(CvEntity)
        .save(dataSource.getRepository(CvEntity).create(cvBody('10000006')));

      await http()
        .get(`/cv/${orphan.id}`)
        .set('Authorization', as('bob'))
        .expect(403);
      await http()
        .patch(`/cv/${orphan.id}`)
        .set('Authorization', as('bob'))
        .send({ job: 'Mine now' })
        .expect(403);
      await http()
        .get(`/cv/${orphan.id}`)
        .set('Authorization', as('root'))
        .expect(200);
      await http()
        .delete(`/cv/${orphan.id}`)
        .set('Authorization', as('root'))
        .expect(403);
    });
  });

  describe('E8 · listing', () => {
    let aliceCvIds: number[];

    beforeAll(async () => {
      aliceCvIds = [
        (await createCv('alice', '20000001')).id,
        (await createCv('alice', '20000002')).id,
      ];
      await createCv('bob', '20000003');
    });

    it('gives a user only their own CVs', async () => {
      const response = await http()
        .get('/cv')
        .set('Authorization', as('alice'))
        .expect(200);
      const cvs = response.body as CvEntity[];

      expect(cvs.length).toBeGreaterThanOrEqual(2);
      expect(cvs.every((cv) => cv.user.id === users.alice.id)).toBe(true);
      expect(cvs.map((cv) => cv.id)).toEqual(
        expect.arrayContaining(aliceCvIds),
      );
    });

    it('gives an admin every CV, including those without an owner', async () => {
      const response = await http()
        .get('/cv')
        .set('Authorization', as('root'))
        .expect(200);
      const cvs = response.body as CvEntity[];
      const owners = new Set(cvs.map((cv) => cv.user?.id));

      expect(owners).toContain(users.alice.id);
      expect(owners).toContain(users.bob.id);
      expect(owners).toContain(undefined);
      expect(cvs).toHaveLength(
        await dataSource.getRepository(CvEntity).count(),
      );
    });

    it('lets an admin read any CV', async () => {
      await http()
        .get(`/cv/${aliceCvIds[0]}`)
        .set('Authorization', as('root'))
        .expect(200);
    });
  });

  describe('E7 · roles', () => {
    it('answers 401 without a token and 403 with the wrong role on /user', async () => {
      await http().get('/user').expect(401);
      const response = await http()
        .get('/user')
        .set('Authorization', as('alice'))
        .expect(403);
      expect(response.body.message).toBe(AUTH_MESSAGES.insufficientRole);
      await http()
        .get(`/user/${users.bob.id}`)
        .set('Authorization', as('alice'))
        .expect(403);
      await http()
        .delete(`/user/${users.bob.id}`)
        .set('Authorization', as('alice'))
        .expect(403);
    });

    it('protects the write routes of /user too, not only the ones of the contract', async () => {
      await http().post('/user').send({}).expect(401);
      await http()
        .patch(`/user/${users.bob.id}`)
        .set('Authorization', as('alice'))
        .send({ username: 'taken-over' })
        .expect(403);
    });

    it('lets an admin list, read and delete users', async () => {
      await signUp('temp');
      await http().get('/user').set('Authorization', as('root')).expect(200);
      await http()
        .get(`/user/${users.temp.id}`)
        .set('Authorization', as('root'))
        .expect(200);
      await http()
        .delete(`/user/${users.temp.id}`)
        .set('Authorization', as('root'))
        .expect(200);
    });

    it('keeps GET /skill public and makes skill writes admin only', async () => {
      await http().get('/skill').expect(200);
      await http().post('/skill').send({ designation: 'Docker' }).expect(401);
      await http()
        .post('/skill')
        .set('Authorization', as('alice'))
        .send({ designation: 'Docker' })
        .expect(403);
      const created = await http()
        .post('/skill')
        .set('Authorization', as('root'))
        .send({ designation: 'Docker' })
        .expect(201);
      const { id } = created.body as SkillEntity;
      await http()
        .patch(`/skill/${id}`)
        .set('Authorization', as('alice'))
        .send({ designation: 'Podman' })
        .expect(403);
      await http()
        .patch(`/skill/${id}`)
        .set('Authorization', as('root'))
        .send({ designation: 'Podman' })
        .expect(200);
      await http()
        .delete(`/skill/${id}`)
        .set('Authorization', as('alice'))
        .expect(403);
      await http()
        .delete(`/skill/${id}`)
        .set('Authorization', as('root'))
        .expect(200);
    });

    it('applies a role change at once: the token still says "user"', async () => {
      await http().get('/user').set('Authorization', as('bob')).expect(403);

      await dataSource
        .getRepository(UserEntity)
        .update(users.bob.id, { role: RoleEnum.ADMIN });
      await http().get('/user').set('Authorization', as('bob')).expect(200);

      await dataSource
        .getRepository(UserEntity)
        .update(users.bob.id, { role: RoleEnum.USER });
      await http().get('/user').set('Authorization', as('bob')).expect(403);
    });
  });
});
