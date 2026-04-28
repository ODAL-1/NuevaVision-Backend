import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDTO } from 'src/common/dtos/user.dto';
import { User, UserDocument } from 'src/common/mongo/schemas/user.schema';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { DoctorDTO } from 'src/common/dtos/doctor.dto';
import { DoctorDocument } from 'src/common/mongo/schemas/doctor.schema';

@ApiTags('Usuarios')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('all')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Obtener todos los usuarios' })
  @ApiResponse({
    status: 200,
    description: 'Lista todos los usuarios',
    type: [UserDTO],
  })
  async findAllUsers() {
    return await this.userService.findAllUsers();
  }

  @Get('doctor/all')
  @ApiOperation({ summary: 'Obtener todos los doctores' })
  @ApiResponse({
    status: 200,
    description: 'Lista todos los doctores',
    type: [DoctorDTO],
  })
  async findAllDoctors() {
    return await this.userService.findAllDoctors();
  }

  @Post('doctor/new')
  @ApiOperation({ summary: 'Crear un nuevo doctor' })
  @ApiResponse({
    status: 201,
    description: 'Doctor creado exitosamente',
    type: DoctorDTO,
  })
  async createDoctor(@Body() doctorData: DoctorDTO): Promise<DoctorDocument> {
    return await this.userService.createDoctor(doctorData);
  }

  @Get('email/:email')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Obtener usuario por email' })
  @ApiResponse({
    status: 200,
    description: 'Usuario encontrado',
    type: UserDTO,
  })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  async findUserByEmail(@Param('email') email: string): Promise<User> {
    return await this.userService.findUserByEmail(email);
  }

  @Get('username/:username')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Obtener usuario por nombre de usuario' })
  @ApiResponse({
    status: 200,
    description: 'Usuario encontrado',
    type: UserDTO,
  })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  async findUserByUsername(@Param('username') username: string): Promise<User> {
    return await this.userService.findUserByUsername(username);
  }

  @Post('new')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Crear un nuevo usuario' })
  @ApiResponse({
    status: 201,
    description: 'Usuario creado exitosamente',
    type: UserDTO,
  })
  async createUser(@Body() userData: UserDTO): Promise<UserDocument> {
    return await this.userService.createUser(userData);
  }

  @Delete('id/:id')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Borrar usuario por ID' })
  @ApiResponse({ status: 200, description: 'Usuario eliminado exitosamente' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  async deleteUser(@Param('id') userId: string) {
    return await this.userService.deleteUser(userId);
  }

  @Delete('doctor/id/:id')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Borrar doctor por ID' })
  @ApiResponse({ status: 200, description: 'Doctor eliminado exitosamente' })
  @ApiResponse({ status: 404, description: 'Doctor no encontrado' })
  async deleteDoctor(@Param('id') doctorId: string) {
    return await this.userService.deleteDoctor(doctorId);
  }
}
