import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { TimestampEntities } from '../../common/entities/timestamp.entity.js';
import { StatusEnum } from '../enums/status.enum.js';

@Entity('todo')
export class TodoEntity extends TimestampEntities {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  description: string;

  @Column({
    type: 'simple-enum',
    enum: StatusEnum,
    default: StatusEnum.PENDING,
  })
  status: StatusEnum;

  // Nullable: the todos created in TP1 have no owner.
  @Column({ type: 'int', nullable: true })
  userId: number;
}
