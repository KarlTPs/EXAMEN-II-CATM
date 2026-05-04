import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('Location')
export class Location {
  @PrimaryGeneratedColumn({ name: 'ID' })
  id!: number;

  @Column({ name: 'Name', length: 200 })
  name!: string;

  @Column({ name: 'Shortname', length: 50, nullable: true })
  shortname!: string;
}