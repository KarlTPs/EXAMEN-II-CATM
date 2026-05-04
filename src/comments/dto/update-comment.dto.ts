import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateCommentDto {
  @ApiPropertyOptional({ example: 'Comentario editado' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  content?: string;
}