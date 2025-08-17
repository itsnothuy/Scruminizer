import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SlackService } from './modules/slack/slack.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });
  
  const slackService = app.get(SlackService);
  await slackService.start();
  await app.listen(3002);
  console.log('🚀 Backend is running on http://localhost:3002');
}
bootstrap(); 