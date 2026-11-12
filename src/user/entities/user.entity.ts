import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { TimestampEntities } from '../../common/entities/timestamp.entity.js';
import { CvEntity } from '../../cv/entities/cv.entity.js';
import { RoleEnum } from '../enums/role.enum.js';

@Entity('user')
export class UserEntity extends TimestampEntities {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', unique: true })
  username: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar', select: false })
  password: string;

  @Column({ type: 'simple-enum', enum: RoleEnum, default: RoleEnum.USER })
  role: RoleEnum;

  @OneToMany(() => CvEntity, (cv) => cv.user)
  cvs: Relation<CvEntity[]>;
}
