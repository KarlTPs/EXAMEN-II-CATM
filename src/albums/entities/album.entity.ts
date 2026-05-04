import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('Album')
export class Album {
  @PrimaryGeneratedColumn({ name: 'ID' })
  id!: number;

  @Column({ name: 'Title', length: 120 })
  title!: string;

  @Column({ name: 'Description', length: 255, nullable: true })
  description!: string;

  @Column({ name: 'View', default: 0 })
  view!: number;
}