import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { TimestampEntities } from '../../common/entities/timestamp.entity.js';
import { CvEntity } from '../../cv/entities/cv.entity.js';

@Entity('user')
export class UserEntity extends TimestampEntities {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  username: string;

  @Column({ type: 'varchar' })
  email: string;

  @Column({ type: 'varchar' })
  password: string;

  @OneToMany(() => CvEntity, (cv) => cv.user)
  cvs: Relation<CvEntity[]>;
}
