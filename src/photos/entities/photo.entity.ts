import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Album } from '../../albums/entities/album.entity';
import { Location } from '../../locations/entities/location.entity';
import { User } from '../../users/entities/user.entity';
import { Tag } from '../../tags/entities/tag.entity';

@Entity('Photo')
export class Photo {
  @PrimaryGeneratedColumn({ name: 'ID' })
  id!: number;

  // FK Album — opcional (círculo blanco = 0 o 1)
  @Column({ name: 'AlbumID', nullable: true })
  albumId!: number | null;

  @ManyToOne(() => Album, { nullable: true, onDelete: 'SET NULL', eager: false })
  @JoinColumn({ name: 'AlbumID' })
  album!: Album;

  // FK Location — opcional
  @Column({ name: 'LocationID', nullable: true })
  locationId!: number | null;

  @ManyToOne(() => Location, { nullable: true, onDelete: 'SET NULL', eager: false })
  @JoinColumn({ name: 'LocationID' })
  location!: Location;

  // FK Member — se obtiene del token JWT
  @Column({ name: 'MemberID', nullable: true })
  memberId!: number | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL', eager: false })
  @JoinColumn({ name: 'MemberID' })
  member!: User;

  @Column({ name: 'Title', length: 120 })
  title!: string;

  @Column({ name: 'Description', length: 255, nullable: true })
  description!: string;

  @Column({ name: 'Privacy', length: 20, default: 'public' })
  privacy!: string;

  @Column({
    name: 'UploadDate',
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
  })
  uploadDate!: Date;

  @Column({ name: 'View', default: 0 })
  view!: number;

  @Column({ name: 'ImagePath', length: 50, nullable: true })
  imagePath!: string;

  // Relación muchos-a-muchos con Tag mediante Tag_Photo
  @ManyToMany(() => Tag, { eager: false })
  @JoinTable({
    name: 'Tag_Photo',
    joinColumn: { name: 'PhotoID', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'TagID', referencedColumnName: 'id' },
  })
  tags!: Tag[];
}