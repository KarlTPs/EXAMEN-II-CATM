import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Carlos Mendoza', description: 'Nombre completo del usuario' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nombre!: string;

  @ApiProperty({ example: 'carlos123', description: 'Nombre de usuario único' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  username!: string;

  @ApiProperty({ example: 'password123', description: 'Contraseña (mínimo 6 caracteres)', minLength: 6 })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password!: string;
}