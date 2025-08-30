import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDto } from './dto/create.dto';
import { Books } from '../../generated/prisma/client';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateDto): Promise<Books> {
    return this.prisma.books.create({
      data: {
        ...dto,
      },
    });
  }

  async findAll(): Promise<Books[]> {
    return this.prisma.books.findMany();
  }

  async findOne(id: string): Promise<Books> {
    return this.prisma.books.findUnique({
      where: {
        id,
      },
    });
  }

  async delete(id: string): Promise<void> {
    this.prisma.books.delete({
      where: {
        id,
      },
    });
  }
}
