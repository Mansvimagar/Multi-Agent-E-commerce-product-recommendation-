import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LiteAppModule } from './lite-app.module';

async function bootstrap() {
  const isLiteMode = process.env.BACKEND_LITE_MODE === 'true';
  const rootModule = isLiteMode ? LiteAppModule : AppModule;
  const app = await NestFactory.create(rootModule);
  
  // Enable CORS
  app.enableCors();
  
  // Set global prefix
  app.setGlobalPrefix('api');
  
  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`Backend running on port ${port}${isLiteMode ? ' (lite mode)' : ''}`);
}

bootstrap();
