import {
  Body, Controller, Delete, Get, Param,
  ParseIntPipe, Patch, Post, UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth, ApiForbiddenResponse, ApiOperation,
  ApiResponse, ApiTags, ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { PhotosService } from './photos.service';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdatePhotoDto } from './dto/update-photo.dto';

@ApiTags('Photos')
@Controller('photos')
@UseGuards(JwtAuthGuard)
export class PhotosController {
  constructor(private photosService: PhotosService) {}

  @Get()
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Listar fotos', description: 'Retorna todas las fotos con sus relaciones.' })
  @ApiResponse({ status: 200, description: 'Lista de fotos' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  findAll() {
    return this.photosService.findAll();
  }

  @Get(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Obtener foto por ID' })
  @ApiResponse({ status: 200, description: 'Foto encontrada con relaciones' })
  @ApiResponse({ status: 404, description: 'Foto no encontrada' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.photosService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Crear foto',
    description: 'El MemberID se extrae automáticamente del token JWT. No debe enviarse en el body.',
  })
  @ApiResponse({ status: 201, description: 'Foto creada exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  create(@Body() dto: CreatePhotoDto, @CurrentUser() user: any) {
    return this.photosService.create(dto, user.id);
  }

  @Patch(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Actualizar foto', description: 'Todos los campos son opcionales. Para quitar todos los tags enviar tagIds: [].' })
  @ApiResponse({ status: 200, description: 'Foto actualizada' })
  @ApiResponse({ status: 404, description: 'Foto no encontrada' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePhotoDto) {
    return this.photosService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Eliminar foto' })
  @ApiResponse({ status: 200, description: 'Foto eliminada' })
  @ApiResponse({ status: 404, description: 'Foto no encontrada' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.photosService.remove(id);
  }

  @Patch(':id/view')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Incrementar vistas', description: 'Suma 1 al contador de vistas de la foto.' })
  @ApiResponse({ status: 200, description: 'Vista registrada, retorna foto actualizada' })
  @ApiResponse({ status: 404, description: 'Foto no encontrada' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  incrementView(@Param('id', ParseIntPipe) id: number) {
    return this.photosService.incrementView(id);
  }
}