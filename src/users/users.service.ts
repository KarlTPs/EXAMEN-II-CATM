import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Role } from '../auth/enums/role.enum';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.usersRepo.find();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.usersRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException(`User #${id} not found`);
    return user;
  }

  // Usado por AuthService — incluye password
  findByUsername(username: string): Promise<User | null> {
    return this.usersRepo
      .createQueryBuilder('u')
      .addSelect('u.password')
      .where('u.username = :username', { username })
      .getOne();
  }

  // Usado internamente (auth register, seeder)
  createInternal(data: Partial<User>): Promise<User> {
    return this.usersRepo.save(this.usersRepo.create(data));
  }

  async create(dto: CreateUserDto): Promise<User> {
    const existing = await this.findByUsername(dto.username);
    if (existing) throw new ConflictException('Username already taken');

    const hashed = await bcrypt.hash(dto.password, 10);
    return this.createInternal({ ...dto, password: hashed, role: Role.USER });
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    await this.findOne(id); // valida existencia

    const updateData: Partial<User> = {};
    if (dto.name !== undefined) updateData.name = dto.name;
    if (dto.phoneNum !== undefined) updateData.phoneNum = dto.phoneNum;
    if (dto.email !== undefined) updateData.email = dto.email;
    if (dto.address !== undefined) updateData.address = dto.address;
    if (dto.username !== undefined) {
      const conflict = await this.findByUsername(dto.username);
      if (conflict && conflict.id !== id)
        throw new ConflictException('Username already taken');
      updateData.username = dto.username;
    }
    if (dto.password !== undefined) {
      updateData.password = await bcrypt.hash(dto.password, 10);
    }

    await this.usersRepo.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepo.remove(user);
  }

  async makeAdmin(id: number): Promise<User> {
    await this.findOne(id);
    await this.usersRepo.update(id, { role: Role.ADMIN });
    return this.findOne(id);
  }

  // Seeder del usuario admin inicial
  async seedAdmin(): Promise<void> {
    const existing = await this.findByUsername('admin');
    if (!existing) {
      const hashed = await bcrypt.hash('admin123', 10);
      await this.createInternal({
        name: 'Administrator',
        username: 'admin',
        password: hashed,
        role: Role.ADMIN,
      });
      console.log('Admin creado — password: admin123');
    }
  }
}