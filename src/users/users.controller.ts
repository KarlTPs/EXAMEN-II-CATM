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
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '../auth/enums/role.enum';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  // GET /users — ADMIN/DEVELOPER: todos | USER: solo su perfil
  @Get()
  findAll(@CurrentUser() user: any) {
    if (user.role === Role.ADMIN || user.role === Role.DEVELOPER) {
      return this.usersService.findAll();
    }
    return this.usersService.findOne(user.id);
  }

  // POST /users — solo DEVELOPER
  @Post()
  @Roles(Role.DEVELOPER)
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  // PATCH /users/:id — solo DEVELOPER
  @Patch(':id')
  @Roles(Role.DEVELOPER)
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }

  // DELETE /users/:id — solo ADMIN
  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

  // PATCH /users/:id/make-admin — solo ADMIN
  @Patch(':id/make-admin')
  @Roles(Role.ADMIN)
  makeAdmin(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.makeAdmin(id);
  }
}