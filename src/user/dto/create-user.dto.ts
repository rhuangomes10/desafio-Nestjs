import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'joao@email.com',
    description: 'E-mail do usuário',
  })
  @IsEmail({}, { message: 'O e-mail informado é inválido.' })
  email!: string;

  @ApiProperty({
    example: 'João da Silva',
    description: 'Nome completo do usuário',
  })
  @IsString({ message: 'O nome deve ser um texto.' })
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  fullName!: string;

  @ApiProperty({
    example: '(81) 99999-9999',
    description: 'Número de telefone',
  })
  @IsString({ message: 'O telefone deve ser um texto.' })
  @IsNotEmpty({ message: 'O telefone é obrigatório.' })
  phoneNumber!: string;

  @ApiProperty({
    example: '2000-05-20',
    description: 'Data de nascimento',
  })
  @IsDateString({}, { message: 'A data de nascimento deve estar no formato YYYY-MM-DD.' })
  birthDate!: string;
}
