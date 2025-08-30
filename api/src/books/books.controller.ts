import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateDto } from './dto/create.dto';
import { Books } from '../../generated/prisma';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post('/')
  @ApiBody({ type: CreateDto })
  @ApiOperation({ summary: 'Create book' })
  @ApiResponse({ status: 201, description: 'Return created book.' })
  async create(@Body() dto: CreateDto): Promise<Books> {
    return this.booksService.create(dto);
  }

  @Get('/')
  @ApiOperation({ summary: 'List all books' })
  @ApiResponse({ status: 200, description: 'Return list of all books.' })
  async findAll(): Promise<Books[]> {
    return this.booksService.findAll();
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Get a book by id' })
  @ApiResponse({ status: 200, description: 'Return single book.' })
  async findOne(@Param('id') id: string): Promise<Books> {
    return this.booksService.findOne(id);
  }

  @Delete('/:id')
  @ApiOperation({ summary: 'Delete book by id' })
  @ApiResponse({ status: 204, description: 'No content' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.booksService.delete(id);
  }
}
