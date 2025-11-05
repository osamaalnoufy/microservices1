import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern } from '@nestjs/microservices';

@Controller('product')
export class ProductController {
  @MessagePattern('get_product')
  getProduct(id: number) {
    return { id, name: 'laptop', price: 1000 };
  }

  @EventPattern('order.created')
  // eslint-disable-next-line @typescript-eslint/require-await
  async updateStock(order: { id: number; productId: number }) {
    console.log('checking stock for the product', order.productId);
    console.log('Stock Updated');
  }
}
