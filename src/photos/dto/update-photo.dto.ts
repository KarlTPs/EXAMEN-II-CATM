import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsIn, IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdatePhotoDto {
  @ApiPropertyOptional({ example: 'Nuevo título' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  title?: string;

  @ApiPropertyOptional({ example: 'Nueva descripción' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;

  @ApiPropertyOptional({ example: 'private', enum: ['public', 'private', 'friends'] })
  @IsOptional()
  @IsString()
  @IsIn(['public', 'private', 'friends'])
  privacy?: string;

  @ApiPropertyOptional({ example: '/img/nueva.jpg' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  imagePath?: string;

  @ApiPropertyOptional({ example: 2 })
  @IsOptional()
  @IsInt()
  albumId?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  locationId?: number;

  @ApiPropertyOptional({ example: [1], type: [Number] })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  tagIds?: number[];
}