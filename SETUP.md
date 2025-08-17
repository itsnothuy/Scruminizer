# 🚀 Setup Guide - AI Scrum Master

## Quick Setup Instructions

### 1. Clone and Install
```bash
git clone https://github.com/yourusername/ai-scrum-master.git
cd ai-scrum-master

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies  
cd ../frontend && npm install
```

### 2. Environment Configuration

Create `backend/.env` with your credentials:

```env
# ===== JIRA INTEGRATION =====
JIRA_HOST=https://your-company.atlassian.net
JIRA_USER_EMAIL=your-email@company.com
JIRA_API_TOKEN=your_jira_api_token_here

# ===== OPENAI INTEGRATION =====
OPENAI_API_KEY=sk-your_openai_api_key_here

# ===== SLACK INTEGRATION =====
SLACK_BOT_TOKEN=xoxb-your-bot-token-here
SLACK_SIGNING_SECRET=your_signing_secret_here
SLACK_APP_TOKEN=xapp-your-app-token-here
```

### 3. Getting API Credentials

#### 🎯 Jira Setup
1. Go to [Atlassian API Tokens](https://id.atlassian.com/manage-profile/security/api-tokens)
2. Click "Create API token"
3. Copy the token and your email
4. Use your Jira instance URL (e.g., `https://company.atlassian.net`)

#### 🤖 OpenAI Setup
1. Go to [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Copy the key (starts with `sk-`)

#### 💬 Slack Setup
1. Go to [Slack Apps](https://api.slack.com/apps)
2. Create a new app or use existing
3. Navigate to different sections to get:
   - **Bot Token**: OAuth & Permissions → Bot User OAuth Token
   - **Signing Secret**: Basic Information → Signing Secret
   - **App Token**: Basic Information → App-Level Tokens

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### 5. Verify Installation

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3002
- **Health Check**: `curl http://localhost:3002/`

## 🎯 Demo Mode

The application includes enhanced demo data for presentations. All integrations work with real APIs, but fallback to impressive demo data when credentials aren't configured.

## 🔧 Troubleshooting

### Common Issues

**Backend won't start:**
- Check that all required environment variables are set
- Verify API credentials are correct
- Run `npm install` in backend directory

**Frontend shows errors:**
- Check that backend is running on port 3002
- Run `npm install` in frontend directory
- Clear browser cache

**API calls failing:**
- Verify environment variables in `backend/.env`
- Check API credentials are valid
- Review backend console logs for specific errors

### Getting Help

- Check the [Issues](https://github.com/yourusername/ai-scrum-master/issues) page
- Review the demo scripts: `DEMO_PRESENTATION.md`
- Consult the full documentation in `/docs`

## 🎪 Ready to Demo!

Once setup is complete, you can follow the demo scripts to showcase your AI Scrum Master:

1. **Quick Demo**: `DEMO_PRESENTATION.md`
2. **Full Demo**: `demo_script.md`
3. **Live Testing**: Use the curl commands in README.md

Your AI Scrum Master is now ready to revolutionize team productivity! 🎉 