import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsPositive, IsString, MaxLength } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 1, description: 'ID de la foto a comentar' })
  @IsInt()
  @IsPositive()
  photoId!: number;

  @ApiProperty({ example: '¡Qué bonita foto!', description: 'Contenido del comentario' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  content!: string;
}