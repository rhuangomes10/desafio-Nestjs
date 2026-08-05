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
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {
  ApiDocumentationCreateUser,
  ApiDocumentationFindAllUsers,
  ApiDocumentationFindOneUser,
  ApiDocumentationUpdateUser,
  ApiDocumentationDeleteUser,
} from './user.swagger';

@ApiTags('Users')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiDocumentationCreateUser()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiDocumentationFindAllUsers()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  @ApiDocumentationFindOneUser()
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  @ApiDocumentationUpdateUser()
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  @ApiDocumentationDeleteUser()
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
