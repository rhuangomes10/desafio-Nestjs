import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import {
  ApiDocumentationCreateEvent,
  ApiDocumentationFindAllEvents,
  ApiDocumentationFindOneEvent,
  ApiDocumentationUpdateEvent,
  ApiDocumentationDeleteEvent,
} from './event.swagger';

@ApiTags('Events')
@Controller('event')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Post()
  @ApiDocumentationCreateEvent()
  create(@Body() createEventDto: CreateEventDto) {
    return this.eventService.create(createEventDto);
  }

  @Get()
  @ApiDocumentationFindAllEvents()
  findAll() {
    return this.eventService.findAll();
  }

  @Get(':id')
  @ApiDocumentationFindOneEvent()
  findOne(@Param('id') id: string) {
    return this.eventService.findOne(id);
  }

  @Patch(':id')
  @ApiDocumentationUpdateEvent()
  update(@Param('id') id: string, @Body() updateEventDto: UpdateEventDto) {
    return this.eventService.update(id, updateEventDto);
  }

  @Delete(':id')
  @ApiDocumentationDeleteEvent()
  remove(@Param('id') id: string) {
    return this.eventService.remove(id);
  }
}
