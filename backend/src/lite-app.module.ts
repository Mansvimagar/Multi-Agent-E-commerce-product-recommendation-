import { Controller, Get, Module } from '@nestjs/common';

@Controller('health')
class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'ok',
      mode: 'lite',
      message: 'Backend running without DB/Redis integrations.',
    };
  }
}

@Module({
  controllers: [HealthController],
})
export class LiteAppModule {}
