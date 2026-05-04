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
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;

  @IsOptional()
  @IsString()
  @IsIn(['public', 'private', 'friends'])
  privacy?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  imagePath?: string;

  // FKs opcionales
  @IsOptional()
  @IsInt()
  albumId?: number;

  @IsOptional()
  @IsInt()
  locationId?: number;

  // Tags: array de IDs
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  tagIds?: number[];
}