import {
  Body, Controller, Delete, Get, Param,
  ParseIntPipe, Patch, Post, UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth, ApiForbiddenResponse, ApiOperation,
  ApiResponse, ApiTags, ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { AlbumsService } from './albums.service';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';

@ApiTags('Albums')
@Controller('albums')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get()
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Listar álbumes' })
  @ApiResponse({ status: 200, description: 'Lista de álbumes' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  findAll() { return this.albumsService.findAll(); }

  @Get(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Obtener álbum por ID' })
  @ApiResponse({ status: 200, description: 'Álbum encontrado' })
  @ApiResponse({ status: 404, description: 'Álbum no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.albumsService.findOne(id); }

  @Post()
  @ApiBearerAuth('access-token')
  @Roles(Role.DEVELOPER, Role.ADMIN)
  @ApiOperation({ summary: 'Crear álbum', description: 'Solo DEVELOPER y ADMIN.' })
  @ApiResponse({ status: 201, description: 'Álbum creado' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({ description: 'Solo DEVELOPER o ADMIN pueden acceder' })
  create(@Body() dto: CreateAlbumDto) { return this.albumsService.create(dto); }

  @Patch(':id')
  @ApiBearerAuth('access-token')
  @Roles(Role.DEVELOPER, Role.ADMIN)
  @ApiOperation({ summary: 'Actualizar álbum', description: 'Solo DEVELOPER y ADMIN.' })
  @ApiResponse({ status: 200, description: 'Álbum actualizado' })
  @ApiResponse({ status: 404, description: 'Álbum no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({ description: 'Solo DEVELOPER o ADMIN pueden acceder' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAlbumDto) { return this.albumsService.update(id, dto); }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Eliminar álbum', description: 'Solo ADMIN.' })
  @ApiResponse({ status: 200, description: 'Álbum eliminado' })
  @ApiResponse({ status: 404, description: 'Álbum no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({ description: 'Solo ADMIN puede acceder' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.albumsService.remove(id); }
}