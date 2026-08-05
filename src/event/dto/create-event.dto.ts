import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EventStatus } from '../../generated/prisma/enums';

import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateEventDto {
  @ApiProperty({
    example: 'Consulta Médica',
    description: 'Título do evento',
  })
  @IsString({ message: 'O título deve ser um texto.' })
  @IsNotEmpty({ message: 'O título é obrigatório.' })
  title!: string;

  @ApiPropertyOptional({
    example: 'Levar exames e documentos.',
    description: 'Descrição do evento',
  })
  @IsString({ message: 'A descrição deve ser um texto.' })
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: '2026-08-10T09:00:00.000Z',
    description: 'Data e hora de início do evento',
  })
  @IsDateString(
    {},
    {
      message: 'A data de início deve estar em um formato válido.',
    },
  )
  startDateTime!: string;

  @ApiProperty({
    example: '2026-08-10T10:00:00.000Z',
    description: 'Data e hora de término do evento',
  })
  @IsDateString(
    {},
    {
      message: 'A data de término deve estar em um formato válido.',
    },
  )
  endDateTime!: string;

  @ApiPropertyOptional({
    enum: EventStatus,
    default: EventStatus.SCHEDULED,
    description: 'Status do evento',
  })
  @IsEnum(EventStatus, {
    message: 'O status deve ser SCHEDULED, COMPLETED ou CANCELED.',
  })
  @IsOptional()
  status?: EventStatus;

  @ApiProperty({
    example: '9c1df8dc-b1a5-43af-bef4-90f47d0bc06f',
    description: 'UUID do usuário responsável pelo evento',
  })
  @IsUUID('4', {
    message: 'O userId deve ser um UUID válido.',
  })
  userId!: string;
}
