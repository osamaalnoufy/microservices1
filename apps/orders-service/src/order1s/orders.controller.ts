import { MessagePattern } from '@nestjs/microservices';

export class OrdersController {
  @MessagePattern('create_order')
  createOrder(order: any) {
    console.log({ message: 'Order is', order });
    return { message: 'Order created ', order };
  }
}
