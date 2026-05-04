import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateAlbumDto {
  @ApiPropertyOptional({ example: 'Álbum actualizado' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  title?: string;

  @ApiPropertyOptional({ example: 'Nueva descripción del álbum' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}