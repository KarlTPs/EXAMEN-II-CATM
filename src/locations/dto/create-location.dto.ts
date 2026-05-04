import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateLocationDto {
  @ApiProperty({ example: 'Cerro de la Bufa', description: 'Nombre de la ubicación' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name!: string;

  @ApiPropertyOptional({ example: 'La Bufa', description: 'Nombre corto' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  shortname?: string;
}