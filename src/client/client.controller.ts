import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ClientDTO } from 'src/common/dtos/client.dto';
import { Client, ClientDocument } from 'src/common/mongo/schemas/client.schema';
import { ClientService } from './client.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { BenefitClient } from 'src/common/mongo/schemas/benefit-client.schema';
import { BenefitClientDTO } from 'src/common/dtos/benefit-client.dto';

@ApiTags('Clientes')
@Controller('client')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Get('all')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Obtener todos los clientes' })
  @ApiResponse({ status: 200, description: 'Clientes obtenidos exitosamente' })
  async findAllClients(): Promise<Client[]> {
    return this.clientService.findAllClients();
  }

  @Get('document/:document')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Buscar cliente por documento' })
  @ApiResponse({ status: 200, description: 'Cliente encontrado' })
  async findClientByDocument(
    @Param('document') document: string,
  ): Promise<Client> {
    return this.clientService.findClientByDocument(document);
  }

  @Get('name')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Buscar clientes por nombre y apellido' })
  @ApiQuery({ name: 'name', required: true })
  @ApiQuery({ name: 'lastName', required: true })
  @ApiResponse({ status: 200, description: 'Clientes encontrados' })
  async findClientsByName(
    @Query('name') name: string,
    @Query('lastName') lastName: string,
  ): Promise<Client[]> {
    return this.clientService.findClientsByName(name, lastName);
  }

  @Get('address')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Buscar clientes por dirección' })
  @ApiQuery({ name: 'address', required: true })
  @ApiResponse({ status: 200, description: 'Clientes encontrados' })
  async findClientsByAddress(
    @Query('address') address: string,
  ): Promise<Client[]> {
    return this.clientService.findClientsByAddress(address);
  }

  @Get('phone-number')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Buscar clientes por número de teléfono' })
  @ApiQuery({ name: 'phoneNumber', required: true, type: Number })
  @ApiResponse({ status: 200, description: 'Clientes encontrados' })
  async findClientsByPhoneNumber(
    @Query('phoneNumber') phoneNumber: number,
  ): Promise<Client[]> {
    return this.clientService.findClientsByPhoneNumber(phoneNumber);
  }

  @Post('new')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Crear un nuevo cliente' })
  @ApiResponse({ status: 201, description: 'Cliente creado exitosamente' })
  async createClient(@Body() client: ClientDTO): Promise<ClientDocument> {
    return this.clientService.createClient(client);
  }

  @Post('benefit/new')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Crear un nuevo cliente beneficio' })
  @ApiResponse({ status: 201, description: 'Beneficio asignado' })
  async createBenefitClient(@Body() benefitClient: BenefitClientDTO) {
    return this.clientService.createBenefitClient(benefitClient);
  }

  @Get('benefit')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Obtener todos los cliente beneficio' })
  @ApiResponse({
    status: 200,
    description: 'Beneficios obtenidos exitosamente',
  })
  async findAllBenefitClients(): Promise<BenefitClient[]> {
    return this.clientService.findAllBenefitClients();
  }

  @Delete('benefit/id/:id')
  async deleteBenefitUsingId(@Param('id') benefitId: string): Promise<void> {
    await this.clientService.deleteBenefitUsingId(benefitId);
  }

  @Delete('id/:id')
  async deleteUsingId(@Param('id') clientId: string) {
    return await this.clientService.deleteUsingId(clientId);
  }
}
