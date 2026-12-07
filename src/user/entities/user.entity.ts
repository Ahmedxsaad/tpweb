import { Exclude } from 'class-transformer';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { TimestampEntities } from '../../common/entities/timestamp.entity.js';
import { CvEntity } from '../../cv/entities/cv.entity.js';
import { RoleEnum } from '../enums/role.enum.js';

@Entity('user')
export class UserEntity extends TimestampEntities {
  @PrimaryGeneratedColumn()
  id: number;

  // unique: the database refuses two users with the same username
  @Column({ type: 'varchar', unique: true })
  username: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  // Stores the bcrypt hash, never the real password.
  // select: false = not read from the database unless asked for (login).
  // @Exclude() = never sent in a response, even when it was loaded.
  @Column({ type: 'varchar', select: false })
  @Exclude()
  password: string;

  @Column({ type: 'simple-enum', enum: RoleEnum, default: RoleEnum.USER })
  role: RoleEnum;

  // One user → many CVs (the other side of CvEntity.user)
  @OneToMany(() => CvEntity, (cv) => cv.user)
  cvs: Relation<CvEntity[]>;
}
