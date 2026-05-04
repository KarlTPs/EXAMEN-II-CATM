import { IsInt, IsNotEmpty, IsPositive, IsString, MaxLength } from 'class-validator';

export class CreateCommentDto {
  @IsInt()
  @IsPositive()
  photoId!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  content!: string;
}