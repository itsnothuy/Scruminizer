import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { JiraService } from './modules/jira/jira.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly jiraService: JiraService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('standup-summary')
  async getStandupSummary(): Promise<string> {
    return await this.appService.getStandupSummary();
  }

  @Get('demo/jira-issues')
  async getDemoJiraIssues() {
    const issues = await this.jiraService.getStandupIssues();
    return {
      message: '🎯 Demo: Jira Integration Test',
      timestamp: new Date().toISOString(),
      data: issues
    };
  }
} 