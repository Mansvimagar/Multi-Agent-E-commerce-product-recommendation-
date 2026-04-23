import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '@/database/entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async findAll(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;
    const [data, total] = await this.productRepository.findAndCount({
      skip,
      take: limit,
    });
    return { data, total };
  }

  async findOne(id: string) {
    return this.productRepository.findOne({
      where: { id },
    });
  }

  async create(product: Partial<Product>) {
    return this.productRepository.save(product);
  }

  async update(id: string, product: Partial<Product>) {
    await this.productRepository.update(id, product);
    return this.findOne(id);
  }
}
