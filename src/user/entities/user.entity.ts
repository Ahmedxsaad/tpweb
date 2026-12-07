import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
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

  // select: false = never read back by find(), so passwords never leave the API
  @Column({ type: 'varchar', select: false })
  password: string;

  // One user → many CVs (the other side of CvEntity.user)
  @OneToMany(() => CvEntity, (cv) => cv.user)
  cvs: Relation<CvEntity[]>;
}
