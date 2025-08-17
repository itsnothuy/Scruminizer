import { Injectable } from '@nestjs/common';
import { Version2Client } from 'jira.js';

@Injectable()
export class JiraService {
  private client: Version2Client | null = null;

  constructor() {
    try {
      if (process.env.JIRA_HOST && process.env.JIRA_USER_EMAIL && process.env.JIRA_API_TOKEN) {
        this.client = new Version2Client({
          host: process.env.JIRA_HOST,
          authentication: {
            basic: {
              email: process.env.JIRA_USER_EMAIL,
              apiToken: process.env.JIRA_API_TOKEN,
            },
          },
        });
        console.log('✅ Jira client initialized successfully');
      } else {
        console.log('⚠️ Jira credentials not found - Jira features will be disabled');
      }
    } catch (error) {
      console.error('❌ Failed to initialize Jira client:', error.message);
    }
  }

  async getStandupIssues() {
    // For demo purposes, always return enhanced demo data
    console.log('🎯 Demo Mode: Returning enhanced demo data for presentation');
    return {
      issues: [
        {
          key: 'SCRUM-101',
          fields: {
            summary: 'Implement AI-powered sprint planning dashboard',
            status: { name: 'In Progress' },
            assignee: { displayName: 'Alice Johnson' },
            priority: { name: 'High' }
          }
        },
        {
          key: 'SCRUM-102', 
          fields: {
            summary: 'Integrate Slack bot for automated standup reminders',
            status: { name: 'In Progress' },
            assignee: { displayName: 'Bob Smith' },
            priority: { name: 'High' }
          }
        },
        {
          key: 'SCRUM-103',
          fields: {
            summary: 'Create burndown chart visualization with D3.js',
            status: { name: 'To Do' },
            assignee: { displayName: 'Carol Davis' },
            priority: { name: 'Medium' }
          }
        },
        {
          key: 'SCRUM-104',
          fields: {
            summary: 'Setup PostgreSQL database for team metrics',
            status: { name: 'To Do' },
            assignee: { displayName: 'David Wilson' },
            priority: { name: 'Medium' }
          }
        },
        {
          key: 'SCRUM-105',
          fields: {
            summary: 'Implement OpenAI integration for story estimation',
            status: { name: 'In Progress' },
            assignee: { displayName: 'Eva Martinez' },
            priority: { name: 'High' }
          }
        }
      ]
    };

    /* Original implementation for production use:
    if (!this.client) {
      console.log('Jira client not available - returning enhanced demo data');
      return { issues: [...] };
    }

    const jql = 'status = "In Progress" OR status = "To Do" ORDER BY created DESC';
    try {
      const issues = await this.client.issueSearch.searchForIssuesUsingJql({ jql });
      return issues;
    } catch (error) {
      console.error('Error fetching Jira issues:', error);
      return null;
    }
    */
  }
} 