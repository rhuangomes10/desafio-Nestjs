import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

export function ApiDocumentationCreateUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Cria um novo usuário.',
      description:
        'Cria um novo usuário com os dados fornecidos na plataforma.',
    }),
    ApiResponse({
      status: 201,
      description: 'Usuário criado com sucesso.',
      schema: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'ID do usuário.' },
          email: { type: 'string', description: 'E-mail do usuário.' },
          fullName: {
            type: 'string',
            description: 'Nome completo do usuário.',
          },
          phoneNumber: {
            type: 'string',
            description: 'Número de telefone do usuário.',
          },
          birthDate: {
            type: 'string',
            format: 'date-time',
            description: 'Data de nascimento do usuário.',
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Erro de validação nos dados fornecidos.',
    }),
    ApiResponse({
      status: 409,
      description: 'E-mail em uso.',
    }),
    ApiResponse({
      status: 500,
      description: 'Erro interno do servidor.',
    }),
  );
}

export function ApiDocumentationFindAllUsers() {
  return applyDecorators(
    ApiOperation({
      summary: 'Retorna todos os usuários.',
      description: 'Retorna uma lista com todos os usuários cadastrados.',
    }),
    ApiResponse({
      status: 200,
      description: 'Lista de usuários retornada com sucesso.',
      schema: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID do usuário.' },
            email: { type: 'string', description: 'E-mail do usuário.' },
            fullName: {
              type: 'string',
              description: 'Nome completo do usuário.',
            },
            phoneNumber: {
              type: 'string',
              description: 'Número de telefone do usuário.',
            },
            birthDate: {
              type: 'string',
              format: 'date-time',
              description: 'Data de nascimento do usuário.',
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

export function ApiDocumentationFindOneUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Retorna um usuário pelo ID.',
      description:
        'Retorna os detalhes de um usuário específico com base no ID fornecido.',
    }),
    ApiParam({
      name: 'id',
      description: 'ID do usuário a ser retornado.',
      required: true,
      type: 'string',
    }),
    ApiResponse({
      status: 200,
      description: 'Usuário retornado com sucesso.',
      schema: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'ID do usuário.' },
          email: { type: 'string', description: 'E-mail do usuário.' },
          fullName: {
            type: 'string',
            description: 'Nome completo do usuário.',
          },
          phoneNumber: {
            type: 'string',
            description: 'Número de telefone do usuário.',
          },
          birthDate: {
            type: 'string',
            format: 'date-time',
            description: 'Data de nascimento do usuário.',
          },
        },
      },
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

export function ApiDocumentationUpdateUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Atualiza um usuário pelo ID.',
      description:
        'Atualiza os detalhes de um usuário específico com base no ID fornecido.',
    }),
    ApiParam({
      name: 'id',
      description: 'ID do usuário a ser atualizado.',
      required: true,
      type: 'string',
    }),
    ApiResponse({
      status: 200,
      description: 'Usuário atualizado com sucesso.',
      schema: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'ID do usuário.' },
          email: { type: 'string', description: 'E-mail do usuário.' },
          fullName: {
            type: 'string',
            description: 'Nome completo do usuário.',
          },
          phoneNumber: {
            type: 'string',
            description: 'Número de telefone do usuário.',
          },
          birthDate: {
            type: 'string',
            format: 'date-time',
            description: 'Data de nascimento do usuário.',
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Erro de validação nos dados fornecidos.',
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

export function ApiDocumentationDeleteUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Remove um usuário pelo ID.',
      description: 'Remove um usuário específico com base no ID fornecido.',
    }),
    ApiParam({
      name: 'id',
      description: 'ID do usuário a ser removido.',
      required: true,
      type: 'string',
    }),
    ApiResponse({
      status: 200,
      description: 'Usuário removido com sucesso.',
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
