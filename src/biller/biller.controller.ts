import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { BillerService } from './biller.service';
import { ApiBody, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('Biller')
@Controller('biller')
export class BillerController {
  constructor(private readonly billerService: BillerService) {}

  @Post('comprobantes/crear')
  @ApiOperation({ summary: 'Emitir un comprobante' })
  @ApiBody({ description: 'Payload para emisión de comprobante', type: Object })
  emitirComprobante(@Body() payload: any) {
    return this.billerService.emitirComprobante(payload);
  }

  @Post('comprobantes/anular')
  @ApiOperation({ summary: 'Anular un comprobante' })
  @ApiBody({
    description: 'Payload para anulación de comprobante',
    type: Object,
  })
  anularComprobante(@Body() payload: any) {
    return this.billerService.anularComprobante(payload);
  }

  @Post('recibos/crear')
  @ApiOperation({ summary: 'Emitir un recibo' })
  @ApiBody({ description: 'Payload para emisión de recibo', type: Object })
  emitirRecibo(@Body() payload: any) {
    return this.billerService.emitirRecibo(payload);
  }

  @Post('clientes/crear')
  @ApiOperation({ summary: 'Crear cliente' })
  @ApiBody({ description: 'Payload para creación de cliente', type: Object })
  crearCliente(@Body() payload: any) {
    return this.billerService.crearCliente(payload);
  }

  @Get('comprobantes/obtener')
  @ApiOperation({ summary: 'Obtener comprobantes' })
  @ApiQuery({
    name: 'params',
    required: false,
    description: 'Parámetros de búsqueda',
    type: Object,
  })
  obtenerComprobantes(@Query() params: any) {
    return this.billerService.obtenerComprobantes(params);
  }

  @Get('comprobantes/pdf')
  @ApiOperation({ summary: 'Obtener PDF del comprobante' })
  @ApiQuery({
    name: 'id',
    required: true,
    description: 'ID del comprobante',
    type: Number,
  })
  obtenerPdf(@Query('id') id: number) {
    return this.billerService.obtenerPdf(id);
  }

  @Get('comprobantes/recibidos/obtener')
  @ApiOperation({ summary: 'Obtener comprobantes recibidos DGI' })
  @ApiQuery({
    name: 'desde',
    required: true,
    description: 'Fecha desde',
    type: String,
  })
  @ApiQuery({
    name: 'hasta',
    required: true,
    description: 'Fecha hasta',
    type: String,
  })
  obtenerComprobantesRecibidosDGI(
    @Query('desde') desde: string,
    @Query('hasta') hasta: string,
  ) {
    return this.billerService.obtenerComprobantesRecibidosDGI(desde, hasta);
  }
}
