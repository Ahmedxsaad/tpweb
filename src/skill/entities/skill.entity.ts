import {
  Column,
  Entity,
  ManyToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { TimestampEntities } from '../../common/entities/timestamp.entity.js';
import { CvEntity } from '../../cv/entities/cv.entity.js';

@Entity('skill')
export class SkillEntity extends TimestampEntities {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  designation: string;

  // Many skills ↔ many CVs (the other side of CvEntity.skills)
  @ManyToMany(() => CvEntity, (cv) => cv.skills)
  cvs: Relation<CvEntity[]>;
}
