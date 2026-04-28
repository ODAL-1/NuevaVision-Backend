import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderDTO } from 'src/common/dtos/order.dto';
import { Order } from 'src/common/mongo/schemas/order.schema';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { OrderState } from 'src/common/enums/order-state.enum';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { UpdateOrderDTO } from 'src/common/dtos/update-order.dto';

@ApiTags('Órdenes')
@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get('all')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Obtener todas las órdenes' })
  @ApiResponse({
    status: 200,
    description: 'Lista de órdenes obtenida exitosamente',
  })
  async findAllOrders(): Promise<Order[]> {
    return await this.orderService.findAllOrders();
  }

  @Get('search/client')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Buscar órdenes por cédula' })
  @ApiQuery({
    name: 'query',
    description: 'Cédula o nombre del cliente',
    required: true,
  })
  @ApiResponse({ status: 200, description: 'Órdenes encontradas' })
  async findOrdersByClientId(@Query('query') query: string) {
    return await this.orderService.findOrdersByClientId(query);
  }

  @Get('id/:id')
  async findOrderById(@Param('id') orderId: string) {
    return await this.orderService.findOrderById(orderId);
  }

  @Post('new')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Crear nueva orden' })
  @ApiBody({ type: OrderDTO })
  @ApiResponse({ status: 201, description: 'Orden creada exitosamente' })
  async createOrder(@Body() orderData: OrderDTO): Promise<Order> {
    return await this.orderService.createOrder(orderData);
  }

  @Put(':id/state')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Actualizar el estado de una orden' })
  @ApiParam({ name: 'id', description: 'ID de la orden' })
  @ApiBody({ schema: { example: { state: 'COMPLETED' } } })
  @ApiResponse({ status: 200, description: 'Orden actualizada' })
  @ApiResponse({ status: 404, description: 'Orden no encontrada' })
  async updateOrderState(
    @Param('id') orderId: string,
    @Body('state') newState: OrderState,
  ) {
    const updatedOrder = await this.orderService.updateOrderState(
      orderId,
      newState,
    );
    if (!updatedOrder) {
      throw new NotFoundException('Order not found');
    }
    return updatedOrder;
  }

  @Delete('id/:id')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Borrar una orden utilizando la ID' })
  async deleteOrder(@Param('id') orderId: string) {
    this.orderService.deleteOrder(orderId);
  }

  @Put('id/:id')
  async updateUsingId(
    @Param('id') id: string,
    @Body() updateOrderDTO: UpdateOrderDTO,
  ) {
    return this.orderService.updateUsingId(id, updateOrderDTO);
  }
}
