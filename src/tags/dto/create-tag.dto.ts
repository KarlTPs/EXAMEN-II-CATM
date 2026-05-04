import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateTagDto {
  @ApiProperty({ example: 'Naturaleza', description: 'Título del tag' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;
}