import { Injectable } from '@nestjs/common';
import { JiraService } from './modules/jira/jira.service';
import { AiService } from './modules/ai/ai.service';

@Injectable()
export class AppService {
  constructor(
    private readonly jiraService: JiraService,
    private readonly aiService: AiService,
  ) {}

  getHello(): string {
    return '🤖 AI Scrum Master Backend - Ready to optimize your team\'s productivity!';
  }

  async getStandupSummary(): Promise<string> {
    try {
      const issues = await this.jiraService.getStandupIssues();
      if (issues && issues.issues && issues.issues.length > 0) {
        const summary = await this.aiService.generateStandupSummary(issues.issues);
        return summary;
      } else {
        return '📋 No active sprint issues found. Ready to start your next sprint!';
      }
    } catch (error) {
      console.error('Error generating standup summary:', error);
      return '❌ Unable to generate standup summary. Please check service connections.';
    }
  }
} 