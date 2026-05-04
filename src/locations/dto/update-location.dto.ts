import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateLocationDto {
  @ApiPropertyOptional({ example: 'Nueva ubicación' })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  name?: string;

  @ApiPropertyOptional({ example: 'NUbic' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  shortname?: string;
}