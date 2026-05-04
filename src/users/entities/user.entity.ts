import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from '../../auth/enums/role.enum';

@Entity('Member')
export class User {
  @PrimaryGeneratedColumn({ name: 'ID' })
  id!: number;

  @Column({ name: 'Name', length: 255 })
  name!: string;

  @Column({ name: 'PhoneNum', length: 20, nullable: true })
  phoneNum!: string;

  @Column({ name: 'Email', length: 200, nullable: true })
  email!: string;

  @Column({ name: 'Address', length: 255, nullable: true })
  address!: string;

  // Campos extendidos (no están en el esquema original, TypeORM los agrega)
  @Column({ length: 100, unique: true })
  username!: string;

  @Column({ length: 255, select: false })
  password!: string;

  @Column({ type: 'enum', enum: Role, default: Role.USER })
  role!: Role;
}