import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Controller('comments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  // GET /comments — todos los comentarios (ADMIN y DEVELOPER)
  @Get()
  @Roles(Role.ADMIN, Role.DEVELOPER)
  findAll() {
    return this.commentsService.findAll();
  }

  // GET /comments/photo/:photoId — comentarios de una foto específica (cualquier usuario)
  @Get('photo/:photoId')
  findByPhoto(@Param('photoId', ParseIntPipe) photoId: number) {
    return this.commentsService.findByPhoto(photoId);
  }

  // GET /comments/:id — detalle de un comentario (cualquier usuario)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.commentsService.findOne(id);
  }

  // POST /comments — cualquier usuario autenticado puede comentar
  @Post()
  create(@Body() dto: CreateCommentDto) {
    return this.commentsService.create(dto);
  }

  // PATCH /comments/:id — DEVELOPER o ADMIN pueden editar
  @Patch(':id')
  @Roles(Role.DEVELOPER, Role.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCommentDto,
  ) {
    return this.commentsService.update(id, dto);
  }

  // DELETE /comments/:id — solo ADMIN
  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.commentsService.remove(id);
  }
}