import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

import {
  ApiDocumentationCancelEvent,
  ApiDocumentationCreateEvent,
  ApiDocumentationDeleteEvent,
  ApiDocumentationFindAllEvents,
  ApiDocumentationFindOneEvent,
  ApiDocumentationUpdateEvent,
} from './event.swagger';

@ApiTags('Events')
@Controller('events')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Post()
  @ApiDocumentationCreateEvent()
  create(@Body() createEventDto: CreateEventDto) {
    return this.eventService.create(createEventDto);
  }

  @Get()
  @ApiDocumentationFindAllEvents()
  findAll(@Query('userId') userId?: string) {
    return this.eventService.findAll(userId);
  }

  @Get(':id')
  @ApiDocumentationFindOneEvent()
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventService.findOne(id);
  }

  @Patch(':id')
  @ApiDocumentationUpdateEvent()
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateEventDto: UpdateEventDto,
  ) {
    return this.eventService.update(id, updateEventDto);
  }

  @Patch(':id/cancel')
  @ApiDocumentationCancelEvent()
  cancel(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventService.cancel(id);
  }

  @Delete(':id')
  @ApiDocumentationDeleteEvent()
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventService.remove(id);
  }
}