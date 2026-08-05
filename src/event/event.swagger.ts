import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger';

ApiQuery({
  name: 'userId',
  description: 'Filtra os eventos pelo usuário (UUID).',
  required: false,
  type: 'string',
})

export function ApiDocumentationCreateEvent() {
  return applyDecorators(
    ApiOperation({
      summary: 'Cria um novo evento.',
      description: 'Cria um novo compromisso na agenda do usuário.',
    }),
    ApiResponse({
      status: 201,
      description: 'Evento criado com sucesso.',
      schema: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'ID do evento.' },
          title: { type: 'string', description: 'Título do compromisso.' },
          description: {
            type: 'string',
            description: 'Descrição detalhada do evento.',
          },
          startDateTime: {
            type: 'string',
            format: 'date-time',
            description: 'Início do evento.',
          },
          endDateTime: {
            type: 'string',
            format: 'date-time',
            description: 'Fim do evento.',
          },
          status: {
            type: 'string',
            enum: ['SCHEDULED', 'COMPLETED', 'CANCELED'],
            description: 'Status do evento.',
          },
          userId: {
            type: 'string',
            description: 'ID do usuário proprietário.',
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Erro de validação nos dados do evento (ex: data de término anterior à data de início, data no passado ou conflito de horário).',
    }),
    ApiResponse({
      status: 404,
      description: 'Usuário não encontrado.',
    }),
    ApiResponse({
      status: 500,
      description: 'Erro interno do servidor.',
    }),
  );
}

export function ApiDocumentationFindAllEvents() {
  return applyDecorators(
    ApiOperation({
      summary: 'Retorna todos os eventos.',
      description: 'Retorna uma lista com todos os eventos cadastrados.',
    }),
    ApiResponse({
      status: 200,
      description: 'Lista de eventos retornada com sucesso.',
      schema: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID do evento.' },
            title: { type: 'string', description: 'Título do compromisso.' },
            description: {
              type: 'string',
              description: 'Descrição detalhada do evento.',
            },
            startDateTime: {
              type: 'string',
              format: 'date-time',
              description: 'Início do evento.',
            },
            endDateTime: {
              type: 'string',
              format: 'date-time',
              description: 'Fim do evento.',
            },
            status: {
              type: 'string',
              enum: ['SCHEDULED', 'COMPLETED', 'CANCELED'],
              description: 'Status do evento.',
            },
            userId: {
              type: 'string',
              description: 'ID do usuário proprietário.',
            },
          },
        },
      },
    }),
    ApiResponse({
      status: 500,
      description: 'Erro interno do servidor.',
    }),
  );
}

export function ApiDocumentationFindOneEvent() {
  return applyDecorators(
    ApiOperation({
      summary: 'Retorna um evento pelo ID.',
      description:
        'Retorna os detalhes de um evento específico com base no ID fornecido.',
    }),
    ApiParam({
      name: 'id',
      description: 'ID do evento a ser retornado.',
      required: true,
      type: 'string',
    }),
    ApiResponse({
      status: 200,
      description: 'Evento retornado com sucesso.',
      schema: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'ID do evento.' },
          title: { type: 'string', description: 'Título do compromisso.' },
          description: {
            type: 'string',
            description: 'Descrição detalhada do evento.',
          },
          startDateTime: {
            type: 'string',
            format: 'date-time',
            description: 'Início do evento.',
          },
          endDateTime: {
            type: 'string',
            format: 'date-time',
            description: 'Fim do evento.',
          },
          status: {
            type: 'string',
            enum: ['SCHEDULED', 'COMPLETED', 'CANCELED'],
            description: 'Status do evento.',
          },
          userId: {
            type: 'string',
            description: 'ID do usuário proprietário.',
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Evento não encontrado.',
    }),
    ApiResponse({
      status: 500,
      description: 'Erro interno do servidor.',
    }),
  );
}

export function ApiDocumentationUpdateEvent() {
  return applyDecorators(
    ApiOperation({
      summary: 'Atualiza um evento pelo ID.',
      description:
        'Atualiza os detalhes de um evento específico com base no ID fornecido.',
    }),
    ApiParam({
      name: 'id',
      description: 'ID do evento a ser atualizado.',
      required: true,
      type: 'string',
    }),
    ApiResponse({
      status: 200,
      description: 'Evento atualizado com sucesso.',
      schema: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'ID do evento.' },
          title: { type: 'string', description: 'Título do compromisso.' },
          description: {
            type: 'string',
            description: 'Descrição detalhada do evento.',
          },
          startDateTime: {
            type: 'string',
            format: 'date-time',
            description: 'Início do evento.',
          },
          endDateTime: {
            type: 'string',
            format: 'date-time',
            description: 'Fim do evento.',
          },
          status: {
            type: 'string',
            enum: ['SCHEDULED', 'COMPLETED', 'CANCELED'],
            description: 'Status do evento.',
          },
          userId: {
            type: 'string',
            description: 'ID do usuário proprietário.',
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Evento não encontrado.',
    }),
    ApiResponse({
      status: 500,
      description: 'Erro interno do servidor.',
    }),
  );
}

export function ApiDocumentationDeleteEvent() {
  return applyDecorators(
    ApiOperation({
      summary: 'Remove um evento pelo ID.',
      description: 'Remove um evento específico com base no ID fornecido.',
    }),
    ApiParam({
      name: 'id',
      description: 'ID do evento a ser removido.',
      required: true,
      type: 'string',
    }),
    ApiResponse({
      status: 200,
      description: 'Evento removido com sucesso.',
    }),
    ApiResponse({
      status: 404,
      description: 'Evento não encontrado.',
    }),
    ApiResponse({
      status: 500,
      description: 'Erro interno do servidor.',
    }),
  );
}


export function ApiDocumentationCancelEvent() {
  return applyDecorators(
    ApiOperation({
      summary: 'Cancela um evento.',
      description:
        'Atualiza o status do evento para CANCELED sem excluí-lo do banco de dados.',
    }),
    ApiParam({
      name: 'id',
      description: 'ID do evento a ser cancelado.',
      required: true,
      type: 'string',
    }),
    ApiResponse({
      status: 200,
      description: 'Evento cancelado com sucesso.',
    }),
    ApiResponse({
      status: 400,
      description: 'O evento já está cancelado/finalizado (COMPLETED) e não pode ser cancelado.',
    }),
    ApiResponse({
      status: 404,
      description: 'Evento não encontrado.',
    }),
    ApiResponse({
      status: 500,
      description: 'Erro interno do servidor.',
    }),
  );
}