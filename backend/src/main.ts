import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import 'dotenv/config';
import { LoggerFactory } from './logger/logger.factory';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  app.setGlobalPrefix('api/afisha');
  app.enableCors();
  const loggerType = process.env.LOGGER_TYPE as 'dev' | 'json' | 'tskv' || 'dev';
  const logger = LoggerFactory.createLogger(loggerType);
  
  app.useLogger(logger);
  await app.listen(3000);
  logger.log(`Application started with ${loggerType} logger`, 'Bootstrap');
}
bootstrap();
