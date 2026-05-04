import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateTagDto {
  @ApiPropertyOptional({ example: 'Arquitectura' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  title?: string;
}