import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateAlbumDto {
  @ApiProperty({ example: 'Vacaciones 2025', description: 'Título del álbum' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;

  @ApiPropertyOptional({ example: 'Fotos de las vacaciones de verano' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}