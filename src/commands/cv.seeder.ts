import { NestFactory } from '@nestjs/core';
import {
  rand,
  randAvatar,
  randBoolean,
  randEmail,
  randFirstName,
  randJobTitle,
  randLastName,
  randNumber,
  randSkill,
  randUserName,
} from '@ngneat/falso';
import { AppModule } from '../app.module.js';
import { CvService } from '../cv/cv.service.js';
import { SkillEntity } from '../skill/entities/skill.entity.js';
import { SkillService } from '../skill/skill.service.js';
import { UserEntity } from '../user/entities/user.entity.js';
import { RoleEnum } from '../user/enums/role.enum.js';
import { UserService } from '../user/user.service.js';

// Every seeded user gets this password, so you can log in as any of them.
const SEED_PASSWORD = 'secret123';
const ADMIN_USERNAME = 'admin';
const USER_COUNT = 5;
const SKILL_COUNT = 10;
const CV_COUNT = 20;

async function bootstrap() {
  // A Nest app with no HTTP server: only the IoC container (modules + providers).
  const app = await NestFactory.createApplicationContext(AppModule);

  // Ask the container for the services we need.
  const userService = app.get(UserService);
  const skillService = app.get(SkillService);
  const cvService = app.get(CvService);

  // One admin, to test the admin-only routes. Nobody can register as admin,
  // so it is created here, only the first time (the seeder can run again).
  if (!(await userService.findByUsernameWithPassword(ADMIN_USERNAME))) {
    await userService.create({
      username: ADMIN_USERNAME,
      email: 'admin@mail.com',
      password: SEED_PASSWORD,
      role: RoleEnum.ADMIN,
    });
  }

  const users: UserEntity[] = [];
  for (let i = 0; i < USER_COUNT; i++) {
    const user = await userService.create({
      username: randUserName(),
      email: randEmail(),
      password: SEED_PASSWORD, // UserService.create hashes it
    });
    users.push(user);
  }

  const skills: SkillEntity[] = [];
  // new Set(...) removes duplicates if falso returns the same skill twice
  for (const designation of new Set(randSkill({ length: SKILL_COUNT }))) {
    skills.push(await skillService.create({ designation }));
  }

  for (let i = 0; i < CV_COUNT; i++) {
    await cvService.createForUser(
      {
        name: randLastName(),
        firstname: randFirstName(),
        age: randNumber({ min: 18, max: 65 }),
        cin: String(randNumber({ min: 0, max: 99999999 })).padStart(8, '0'),
        job: randJobTitle(),
        path: randAvatar(),
        skillIds: skills.filter(() => randBoolean()).map((skill) => skill.id), // a random subset
      },
      rand(users), // a random owner
    );
  }

  console.log(
    `Seed done: ${users.length} users, ${skills.length} skills, ${CV_COUNT} CVs`,
  );
  console.log(
    `Users (password "${SEED_PASSWORD}"): ${users.map((user) => user.username).join(', ')}`,
  );
  console.log(`Admin: "${ADMIN_USERNAME}" / "${SEED_PASSWORD}"`);
  await app.close(); // closes the database connection so the script can end
}

await bootstrap();
