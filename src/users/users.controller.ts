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
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '../auth/enums/role.enum';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Listar usuarios',
    description: 'ADMIN y DEVELOPER obtienen todos los usuarios. USER obtiene solo su propio perfil.',
  })
  @ApiResponse({ status: 200, description: 'Lista de usuarios o perfil propio' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  findAll(@CurrentUser() user: any) {
    if (user.role === Role.ADMIN || user.role === Role.DEVELOPER) {
      return this.usersService.findAll();
    }
    return this.usersService.findOne(user.id);
  }

  @Post()
  @ApiBearerAuth('access-token')
  @Roles(Role.DEVELOPER)
  @ApiOperation({ summary: 'Crear usuario', description: 'Solo DEVELOPER puede crear usuarios.' })
  @ApiResponse({ status: 201, description: 'Usuario creado' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({ description: 'Solo DEVELOPER puede acceder' })
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Patch(':id')
  @ApiBearerAuth('access-token')
  @Roles(Role.DEVELOPER)
  @ApiOperation({ summary: 'Actualizar usuario', description: 'Solo DEVELOPER puede actualizar usuarios.' })
  @ApiResponse({ status: 200, description: 'Usuario actualizado' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({ description: 'Solo DEVELOPER puede acceder' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Eliminar usuario', description: 'Solo ADMIN puede eliminar usuarios.' })
  @ApiResponse({ status: 200, description: 'Usuario eliminado' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({ description: 'Solo ADMIN puede acceder' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

  @Patch(':id/make-admin')
  @ApiBearerAuth('access-token')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Promover a ADMIN', description: 'Solo ADMIN puede promover a otro usuario a ADMIN.' })
  @ApiResponse({ status: 200, description: 'Rol actualizado a ADMIN' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @ApiUnauthorizedResponse({ description: 'Token no proporcionado o inválido' })
  @ApiForbiddenResponse({ description: 'Solo ADMIN puede acceder' })
  makeAdmin(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.makeAdmin(id);
  }
}