import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderDTO } from 'src/common/dtos/order.dto';
import { UpdateOrderDTO } from 'src/common/dtos/update-order.dto';
import { OrderState } from 'src/common/enums/order-state.enum';
import { Order, OrderDocument } from 'src/common/mongo/schemas/order.schema';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<OrderDocument>,
  ) {}

  async findAllOrders(): Promise<Order[]> {
    return this.orderModel.find().exec();
  }

  async findOrdersByClientId(clientId: string): Promise<Order[]> {
    return this.orderModel.find({ clientId: clientId }).exec();
  }

  async findOrderById(orderId: string): Promise<Order> {
    return this.orderModel.findById(orderId);
  }

  async createOrder(orderData: OrderDTO): Promise<OrderDocument> {
    const newOrder = new this.orderModel({
      ...orderData,
    });

    return await newOrder.save();
  }

  async updateOrderState(
    orderId: string,
    newState: OrderState,
  ): Promise<Order> {
    const order = await this.orderModel
      .findByIdAndUpdate(
        orderId,
        { state: newState },
        { new: true, runValidators: true },
      )
      .exec();

    if (!order) {
      throw new Error('Order not found');
    }

    return order;
  }

  async updateUsingId(
    id: string,
    updateOrderDTO: UpdateOrderDTO,
  ): Promise<Order> {
    const updatedOrder = await this.orderModel.findByIdAndUpdate(
      id,
      { $set: updateOrderDTO },
      { new: true, runValidators: true },
    );

    if (!updatedOrder) {
      throw new NotFoundException('Order not found');
    }

    return updatedOrder;
  }

  async deleteOrder(orderId: string): Promise<void> {
    try {
      const result = await this.orderModel.findByIdAndDelete(orderId);
      if (!result) {
        throw new Error('User not found');
      }
    } catch (error) {
      throw new Error(`Error deleting order: ${error.message}`);
    }
  }
}
