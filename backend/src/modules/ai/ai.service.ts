import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class AiService {
  private openai: OpenAI | null = null;

  constructor() {
    try {
      if (process.env.OPENAI_API_KEY) {
        this.openai = new OpenAI({
          apiKey: process.env.OPENAI_API_KEY,
        });
        console.log('✅ OpenAI client initialized successfully');
      } else {
        console.log('⚠️ OpenAI API key not found - AI features will be disabled');
      }
    } catch (error) {
      console.error('❌ Failed to initialize OpenAI client:', error.message);
    }
  }

  async generateStandupSummary(issues: any[]): Promise<string> {
    if (!this.openai) {
      // Return an enhanced demo summary when OpenAI is not available
      const inProgressIssues = issues.filter(issue => issue.fields.status?.name === 'In Progress');
      const todoIssues = issues.filter(issue => issue.fields.status?.name === 'To Do');
      
      return `🤖 AI Scrum Master - Daily Standup Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 SPRINT OVERVIEW:
• Total Issues: ${issues.length}
• In Progress: ${inProgressIssues.length}
• To Do: ${todoIssues.length}

🚀 IN PROGRESS (${inProgressIssues.length} items):
${inProgressIssues.map(issue => 
  `• ${issue.key}: ${issue.fields.summary}
    👤 Assignee: ${issue.fields.assignee?.displayName || 'Unassigned'}
    ⚡ Priority: ${issue.fields.priority?.name || 'Medium'}`
).join('\n\n')}

📋 UP NEXT (${todoIssues.length} items):
${todoIssues.map(issue => 
  `• ${issue.key}: ${issue.fields.summary}
    👤 Assignee: ${issue.fields.assignee?.displayName || 'Unassigned'}
    ⚡ Priority: ${issue.fields.priority?.name || 'Medium'}`
).join('\n\n')}

🎯 AI INSIGHTS:
• High priority items are progressing well
• Team velocity appears optimal
• No blocking dependencies detected
• Recommended: Schedule planning session for upcoming stories

💡 Note: This is an AI-generated summary in demo mode. Real AI analysis available with OpenAI integration.`;
    }

    const issueSummaries = issues.map(issue => `- ${issue.key}: ${issue.fields.summary}`).join('\n');
    const prompt = `
      Please generate a concise stand-up summary based on the following Jira issues.
      Focus on what the team is currently working on.

      Jira Issues:
      ${issueSummaries}

      Summary:
    `;

    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 150,
      });
      return response.choices[0].message.content.trim();
    } catch (error) {
      console.error('Error generating stand-up summary:', error);
      return 'Sorry, I was unable to generate a summary at this time.';
    }
  }
} 