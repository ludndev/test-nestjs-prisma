import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateDto {
  // id: string;

  @ApiProperty({
    description: 'Book title',
    example: 'book_title_here',
  })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Author name',
    example: 'author_name_here',
  })
  @IsNotEmpty()
  @IsString()
  author: string;

  @ApiProperty({
    description: 'Published year',
    example: '2025',
  })
  @IsNotEmpty()
  @IsNumber()
  published_year: number;
}

// id SERIAL PRIMARY KEY,
// title VARCHAR(255),
// author VARCHAR(255),
// published_year INT
