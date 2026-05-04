import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Photo } from '../../photos/entities/photo.entity';

@Entity('Comment')
export class Comment {
  @PrimaryGeneratedColumn({ name: 'ID' })
  id!: number;

  @Column({ name: 'PhotoID' })
  photoId!: number;

  @ManyToOne(() => Photo, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'PhotoID' })
  photo!: Photo;

  @Column({
    name: 'PostDate',
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
  })
  postDate!: Date;

  @Column({ name: 'Content', length: 255 })
  content!: string;
}