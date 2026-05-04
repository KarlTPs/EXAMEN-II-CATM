import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreatePhotoDto {
  @ApiProperty({ example: 'Atardecer en el cerro', description: 'Título de la foto' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;

  @ApiPropertyOptional({ example: 'Vista panorámica desde el cerro de la Bufa' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;

  @ApiPropertyOptional({ example: 'public', enum: ['public', 'private', 'friends'], default: 'public' })
  @IsOptional()
  @IsString()
  @IsIn(['public', 'private', 'friends'])
  privacy?: string;

  @ApiPropertyOptional({ example: '/img/foto1.jpg', description: 'Ruta de la imagen' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  imagePath?: string;

  @ApiPropertyOptional({ example: 1, description: 'ID del álbum (opcional)' })
  @IsOptional()
  @IsInt()
  albumId?: number;

  @ApiPropertyOptional({ example: 2, description: 'ID de la ubicación (opcional)' })
  @IsOptional()
  @IsInt()
  locationId?: number;

  @ApiPropertyOptional({ example: [1, 2, 3], description: 'IDs de los tags a asociar', type: [Number] })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  tagIds?: number[];
}