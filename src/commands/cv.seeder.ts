import { NestFactory } from '@nestjs/core';
import {
  rand,
  randBoolean,
  randFirstName,
  randJobTitle,
  randLastName,
  randNumber,
  randUserName,
} from '@ngneat/falso';
import { DataSource } from 'typeorm';
import { AppModule } from '../app.module.js';
import { CvService } from '../cv/cv.service.js';
import { CvEntity } from '../cv/entities/cv.entity.js';
import { SkillEntity } from '../skill/entities/skill.entity.js';
import { SkillService } from '../skill/skill.service.js';
import { UserEntity } from '../user/entities/user.entity.js';
import { UserService } from '../user/user.service.js';

const USER_COUNT = 5;
const CV_COUNT = 12;
const SKILL_NAMES = ['TypeScript', 'NestJS', 'SQL', 'Git', 'Docker', 'Testing'];
const SEED_PASSWORD = 'demo-password';
const SEED_MIN_AGE = 21;
const SEED_MAX_AGE = 60;
const CIN_LENGTH = 8;

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    await app.get(DataSource).transaction(async (manager) => {
      // Use the transaction's repositories for both the deletes and the writes.
      const cvRepository = manager.getRepository(CvEntity);
      const skillRepository = manager.getRepository(SkillEntity);
      const userRepository = manager.getRepository(UserEntity);
      const cvs = new CvService(cvRepository, skillRepository);
      const skills = new SkillService(skillRepository);
      const users = new UserService(userRepository);

      await cvRepository.createQueryBuilder().delete().execute();
      await skillRepository.createQueryBuilder().delete().execute();
      await userRepository.createQueryBuilder().delete().execute();

      const owners: UserEntity[] = [];
      for (let index = 1; index <= USER_COUNT; index++) {
        owners.push(
          await users.create({
            username: `${randUserName()}-${index}`,
            email: `cv-user-${index}@example.com`,
            password: SEED_PASSWORD,
          }),
        );
      }

      const availableSkills: SkillEntity[] = [];
      for (const designation of SKILL_NAMES) {
        availableSkills.push(await skills.create({ designation }));
      }

      for (let index = 1; index <= CV_COUNT; index++) {
        const firstSkill = rand(availableSkills);
        const skillIds = availableSkills
          .filter((skill) => skill === firstSkill || randBoolean())
          .map((skill) => skill.id);

        await cvs.create({
          name: randLastName(),
          firstname: randFirstName(),
          age: randNumber({ min: SEED_MIN_AGE, max: SEED_MAX_AGE }),
          cin: String(index).padStart(CIN_LENGTH, '0'),
          job: randJobTitle(),
          path: `cv-${index}.pdf`,
          user: rand(owners),
          skillIds,
        });
      }
    });

    console.log(
      `Seeded ${USER_COUNT} users, ${SKILL_NAMES.length} skills and ${CV_COUNT} CVs.`,
    );
  } finally {
    await app.close();
  }
}

await bootstrap();
