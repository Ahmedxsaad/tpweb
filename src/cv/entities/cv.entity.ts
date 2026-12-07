import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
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

  @Column({ type: 'integer' })
  age: number;

  @Column({ type: 'varchar' })
  cin: string; // text, not number: a CIN can start with 0

  @Column({ type: 'varchar' })
  job: string;

  @Column({ type: 'varchar', nullable: true })
  path: string | null; // path of the CV picture, optional

  // Many CVs → one user. Adds a userId column (foreign key) to the cv table.
  // eager: true = the user is loaded with the CV automatically.
  @ManyToOne(() => UserEntity, (user) => user.cvs, {
    nullable: false,
    eager: true,
  })
  user: Relation<UserEntity>;

  // Many CVs ↔ many skills. @JoinTable (on one side only) creates the
  // cv_skill table that stores the pairs (cvId, skillId).
  @ManyToMany(() => SkillEntity, (skill) => skill.cvs, { eager: true })
  @JoinTable({ name: 'cv_skill' })
  skills: Relation<SkillEntity[]>;
}
