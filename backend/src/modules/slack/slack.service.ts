import { Injectable } from '@nestjs/common';
import { App, SayFn } from '@slack/bolt';
import { JiraService } from '../jira/jira.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class SlackService {
  private app: App | null = null;

  constructor(
    private readonly jiraService: JiraService,
    private readonly aiService: AiService,
  ) {
    try {
      if (process.env.SLACK_BOT_TOKEN && process.env.SLACK_SIGNING_SECRET && process.env.SLACK_APP_TOKEN) {
        this.app = new App({
          token: process.env.SLACK_BOT_TOKEN,
          signingSecret: process.env.SLACK_SIGNING_SECRET,
          socketMode: true,
          appToken: process.env.SLACK_APP_TOKEN,
        });

        this.registerListeners();
        console.log('✅ Slack app initialized successfully');
      } else {
        console.log('⚠️ Slack credentials not found - Slack features will be disabled');
      }
    } catch (error) {
      console.error('❌ Failed to initialize Slack app:', error.message);
    }
  }

  private registerListeners() {
    if (!this.app) return;
    
    this.app.command('/standup', async ({ command, ack, say }) => {
      await ack();
      await this.handleStandupCommand(say);
    });
  }

  private async handleStandupCommand(say: SayFn) {
    const issues = await this.jiraService.getStandupIssues();
    if (issues && issues.issues && issues.issues.length > 0) {
      const summary = await this.aiService.generateStandupSummary(issues.issues);
      await say(summary);
    } else {
      await say('No Jira issues found for the standup.');
    }
  }

  async start() {
    if (this.app) {
      await this.app.start();
      console.log('⚡️ Slack bot is running!');
    } else {
      console.log('⚠️ Slack bot not started - credentials not configured');
    }
  }
} 