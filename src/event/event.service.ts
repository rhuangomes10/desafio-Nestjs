import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createEventDto: CreateEventDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: createEventDto.userId },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    return await this.prisma.event.create({
      data: createEventDto,
    });
  }

  async findAll() {
    return await this.prisma.event.findMany({
      include: {
        user: true,
      },
    });
  }

  async findOne(id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });

    if (!event) {
      throw new NotFoundException('Evento não encontrado.');
    }

    return event;
  }

  async update(id: string, updateEventDto: UpdateEventDto) {
    await this.findOne(id);

    if (updateEventDto.userId) {
      const user = await this.prisma.user.findUnique({
        where: { id: updateEventDto.userId },
      });

      if (!user) {
        throw new NotFoundException('Usuário não encontrado.');
      }
    }

    return await this.prisma.event.update({
      where: { id },
      data: updateEventDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return await this.prisma.event.delete({
      where: { id },
    });
  }
}