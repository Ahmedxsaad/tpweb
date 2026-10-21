import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { validate, version } from 'uuid';
import { AppModule } from './../src/app.module.js';

describe('InjectionDemoController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/injection-demo (GET) returns a v4 uuid', async () => {
    const response = await request(app.getHttpServer())
      .get('/injection-demo')
      .expect(200);

    const { id } = response.body as { id: string };
    expect(validate(id)).toBe(true);
    expect(version(id)).toBe(4);
  });

  afterEach(async () => {
    await app.close();
  });
});
