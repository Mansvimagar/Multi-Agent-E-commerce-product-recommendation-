import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { JwtAuthGuard } from '../auth/jwt.guard';

@Controller('products')
export class ProductController {
  constructor(private productService: ProductService) {}

  @Get()
  async getProducts() {
    // Implementation will be added
    return { message: 'Get products' };
  }

  @Get(':id')
  async getProduct(@Param('id') id: string) {
    // Implementation will be added
    return { message: 'Get product details' };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async createProduct(@Body() createProductDto: any) {
    // Implementation will be added
    return { message: 'Product created' };
  }
}
