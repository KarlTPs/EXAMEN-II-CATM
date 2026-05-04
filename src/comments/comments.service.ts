import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './entities/comment.entity';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly repo: Repository<Comment>,
  ) {}

  findAll(): Promise<Comment[]> {
    return this.repo.find({ relations: ['photo'] });
  }

  findByPhoto(photoId: number): Promise<Comment[]> {
    return this.repo.find({
      where: { photoId },
      relations: ['photo'],
      order: { postDate: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Comment> {
    const comment = await this.repo.findOne({
      where: { id },
      relations: ['photo'],
    });
    if (!comment) throw new NotFoundException(`Comment #${id} not found`);
    return comment;
  }

  create(dto: CreateCommentDto): Promise<Comment> {
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: number, dto: UpdateCommentDto): Promise<Comment> {
    const comment = await this.findOne(id);
    Object.assign(comment, dto);
    return this.repo.save(comment);
  }

  async remove(id: number): Promise<void> {
    const comment = await this.findOne(id);
    await this.repo.remove(comment);
  }
}