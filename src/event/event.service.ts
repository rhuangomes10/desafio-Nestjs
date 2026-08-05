import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventStatus } from '../generated/prisma/enums';

@Injectable()
export class EventService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createEventDto: CreateEventDto) {
    const { userId, startDateTime, endDateTime } = createEventDto;

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    if (endDateTime <= startDateTime) {
      throw new BadRequestException(
        'A data de término deve ser maior que a data de início.',
      );
    }

    if (startDateTime < new Date()) {
      throw new BadRequestException(
        'Não é possível agendar eventos com data de início no passado.',
      );
    }

    const conflict = await this.prisma.event.findFirst({
      where: {
        userId,
        status: EventStatus.SCHEDULED,
        startDateTime: {
          lt: endDateTime,
        },
        endDateTime: {
          gt: startDateTime,
        },
      },
    });

    if (conflict) {
      throw new BadRequestException(
        'Já existe um evento agendado nesse horário.',
      );
    }

    return this.prisma.event.create({
      data: createEventDto,
    });
  }

  async findAll(userId?: string) {
    return this.prisma.event.findMany({
      where: userId
        ? {
            userId,
          }
        : undefined,
      include: {
        user: true,
      },
      orderBy: {
        startDateTime: 'asc',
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
    const event = await this.findOne(id);
  
    const userId = updateEventDto.userId ?? event.userId;
    const startDateTime =
      updateEventDto.startDateTime ?? event.startDateTime;
    const endDateTime =
      updateEventDto.endDateTime ?? event.endDateTime;
  
    if (updateEventDto.userId) {
      const user = await this.prisma.user.findUnique({
        where: {
          id: userId,
        },
      });
  
      if (!user) {
        throw new NotFoundException('Usuário não encontrado.');
      }
    }
  
    if (endDateTime <= startDateTime) {
      throw new BadRequestException(
        'A data de término deve ser maior que a data de início.',
      );
    }
  
    if (startDateTime < new Date()) {
      throw new BadRequestException(
        'Não é possível agendar eventos com data de início no passado.',
      );
    }
  
    const conflict = await this.prisma.event.findFirst({
      where: {
        id: {
          not: id,
        },
        userId,
        status: EventStatus.SCHEDULED,
        startDateTime: {
          lt: endDateTime,
        },
        endDateTime: {
          gt: startDateTime,
        },
      },
    });
  
    if (conflict) {
      throw new BadRequestException(
        'Já existe um evento agendado nesse horário.',
      );
    }
  
    return await this.prisma.event.update({
      where: {
        id,
      },
      data: {
        ...updateEventDto,
        userId,
        startDateTime,
        endDateTime,
      },
    });
  }

  async cancel(id: string) {
    const event = await this.findOne(id);
  
    if (event.status === EventStatus.CANCELED) {
      throw new BadRequestException(
        'O evento já está cancelado.',
      );
    }
  
    if (event.status === EventStatus.COMPLETED) {
      throw new BadRequestException(
        'Eventos finalizados não podem ser cancelados.',
      );
    }
  
    return this.prisma.event.update({
      where: {
        id,
      },
      data: {
        status: EventStatus.CANCELED,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.event.delete({
      where: {
        id,
      },
    });
  }
}