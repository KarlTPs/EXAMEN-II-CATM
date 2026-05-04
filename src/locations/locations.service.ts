import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Location } from './entities/location.entity';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Location)
    private readonly repo: Repository<Location>,
  ) {}

  findAll(): Promise<Location[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Location> {
    const location = await this.repo.findOne({ where: { id } });
    if (!location) throw new NotFoundException(`Location #${id} not found`);
    return location;
  }

  create(dto: CreateLocationDto): Promise<Location> {
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: number, dto: UpdateLocationDto): Promise<Location> {
    const location = await this.findOne(id);
    Object.assign(location, dto);
    return this.repo.save(location);
  }

  async remove(id: number): Promise<void> {
    const location = await this.findOne(id);
    await this.repo.remove(location);
  }
}