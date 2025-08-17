import { Module } from '@nestjs/common';
import { SlackService } from './slack.service';
import { JiraModule } from '../jira/jira.module';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [JiraModule, AiModule],
  providers: [SlackService],
  exports: [SlackService],
})
export class SlackModule {} 