import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Photo } from './entities/photo.entity';
import { Tag } from '../tags/entities/tag.entity';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdatePhotoDto } from './dto/update-photo.dto';

@Injectable()
export class PhotosService {
  private readonly RELATIONS = ['album', 'location', 'member', 'tags'];

  constructor(
    @InjectRepository(Photo) private photosRepo: Repository<Photo>,
    @InjectRepository(Tag) private tagsRepo: Repository<Tag>,
  ) {}

  findAll(): Promise<Photo[]> {
    return this.photosRepo.find({ relations: this.RELATIONS });
  }

  async findOne(id: number): Promise<Photo> {
    const photo = await this.photosRepo.findOne({
      where: { id },
      relations: this.RELATIONS,
    });
    if (!photo) throw new NotFoundException(`Photo #${id} not found`);
    return photo;
  }

  async create(dto: CreatePhotoDto, memberId: number): Promise<Photo> {
    const { tagIds, ...rest } = dto;

    const photo = this.photosRepo.create({ ...rest, memberId });

    if (tagIds?.length) {
      photo.tags = await this.tagsRepo.findBy({ id: In(tagIds) });
    }

    return this.photosRepo.save(photo);
  }

  async update(id: number, dto: UpdatePhotoDto): Promise<Photo> {
    const photo = await this.findOne(id);
    const { tagIds, ...rest } = dto;

    Object.assign(photo, rest);

    if (tagIds !== undefined) {
      photo.tags = tagIds.length
        ? await this.tagsRepo.findBy({ id: In(tagIds) })
        : [];
    }

    return this.photosRepo.save(photo);
  }

  async remove(id: number): Promise<void> {
    const photo = await this.findOne(id);
    await this.photosRepo.remove(photo);
  }

  async incrementView(id: number): Promise<Photo> {
    await this.photosRepo.increment({ id }, 'view', 1);
    return this.findOne(id);
  }
}