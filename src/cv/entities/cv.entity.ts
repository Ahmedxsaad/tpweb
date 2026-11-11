import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { TimestampEntities } from '../../common/entities/timestamp.entity.js';
import { SkillEntity } from '../../skill/entities/skill.entity.js';
import { UserEntity } from '../../user/entities/user.entity.js';

@Entity('cv')
export class CvEntity extends TimestampEntities {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  firstname: string;

  @Column({ type: 'int' })
  age: number;

  @Column({ type: 'varchar' })
  cin: string;

  @Column({ type: 'varchar' })
  job: string;

  @Column({ type: 'varchar' })
  path: string;

  // Nullable on main: nothing sets the owner until P5's work on auth.
  @ManyToOne(() => UserEntity, (user) => user.cvs, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  user: Relation<UserEntity>;

  @ManyToMany(() => SkillEntity, (skill) => skill.cvs)
  @JoinTable({ name: 'cv_skill' })
  skills: Relation<SkillEntity[]>;
}
