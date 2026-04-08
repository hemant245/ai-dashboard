# User Guide - Vehana AI Agent Dashboard

Welcome to the Vehana AI Agent Platform! This comprehensive guide will help you create, manage, and deploy AI agents.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Dashboard Overview](#dashboard-overview)
3. [Creating AI Agents](#creating-ai-agents)
4. [Managing Agents](#managing-agents)
5. [Phone Numbers](#phone-numbers)
6. [Campaigns](#campaigns)
7. [Call Logs Analysis](#call-logs-analysis)
8. [Knowledge Base](#knowledge-base)
9. [Integrations](#integrations)
10. [Settings & Configuration](#settings--configuration)
11. [Subscription Plans](#subscription-plans)
12. [Troubleshooting](#troubleshooting)

## Getting Started

### First Login

1. Navigate to the dashboard
2. You'll see the main dashboard with overview statistics
3. Your subscription tier is displayed in the sidebar

### Sidebar Navigation

The left sidebar contains:
- **Main Menu**: Core features
  - Dashboard
  - My Agents
  - Campaigns
  - Phone Numbers
  - Call Logs
  - Knowledge Base
  - Analytics
  - Integrations
- **Account Section**: User settings and configuration

## Dashboard Overview

The dashboard provides at-a-glance metrics:

### Key Metrics

- **Total Agents**: Number of AI agents you've created
- **Total Calls**: Aggregate call count across all agents
- **Avg Call Duration**: Average length of completed calls
- **Active Integrations**: Number of connected platforms

### Dashboard Sections

1. **Recent Calls**: Latest 5 calls with duration and status
2. **Top Agents**: Your best-performing agents by success rate
3. **Quick Actions**: Shortcuts to common tasks

## Creating AI Agents

### Step 1: Click "Create Agent"

Navigate to "My Agents" and click the "Create Agent" button.

### Step 2: Basic Information

Fill in the following details:

| Field | Description | Example |
|-------|-------------|---------|
| Agent Name | Unique identifier for your agent | "Customer Support Bot" |
| Description | What this agent does | "Handles customer inquiries" |
| Icon | Visual representation | Select from emoji |
| Color | Theme color for this agent | Blue, Green, etc. |

### Step 3: Personality & Behavior

**System Prompt**: Instructions that define how the agent behaves.

```
You are Priya, a helpful customer support agent for Vehana.ai.

Key behaviors:
- Keep responses under 30 words for voice clarity
- Be warm and professional
- If user wants human, transfer immediately
```

**Opening Message**: First message when call connects.

```
Hello! I'm Priya from Vehana. How can I help you today?
```

### Step 4: AI Configuration

| Setting | Range | Recommendation |
|---------|-------|-----------------|
| Model | GPT-4, Claude 3, GPT-3.5 | GPT-4 for quality, 3.5 for speed |
| Temperature | 0-2 | 0.7 for balanced creativity |
| Max Tokens | 100-4000 | 500 for concise responses |
| Language | 10+ languages | English by default |

### Step 5: Integrations

Assign phone numbers and integrations:
- Select phone number(s) for inbound calls
- Choose integrations for notifications
- Assign to knowledge bases

### Step 6: Save

Click "Save & Continue" to create your agent.

## Managing Agents

### View Agent Details

1. Go to "My Agents"
2. Click on an agent card
3. View configuration and metrics

### Edit Agent

1. Select agent card
2. Click "Edit Agent"
3. Modify settings
4. Save changes

### Agent Status

- **Active**: Agent is running and taking calls
- **Inactive**: Agent is paused, not taking calls
- **Paused**: Temporarily disabled
- **Training**: Being fine-tuned or trained

### Performance Metrics

For each agent, view:
- **Calls Handled**: Total calls processed
- **Success Rate**: % of successful interactions
- **Avg Duration**: Average call length
- **Model Used**: AI model powering the agent
- **Language**: Language of operation

## Phone Numbers

### Buy a Phone Number

1. Navigate to "Phone Numbers"
2. Click "Buy Phone Number"
3. Select country and region
4. Choose number type:
   - **Local**: Regional number
   - **Toll-free**: Nationwide number
   - **Mobile**: Mobile line
5. Assign to agent (optional)
6. Complete purchase

### Manage Phone Numbers

- View all phone numbers and their status
- Assign/reassign to agents
- Monitor monthly costs
- Deactivate unused numbers

**Pricing**:
- Local: $99/month
- Toll-free: $149-199/month
- Mobile: $129/month

## Campaigns

### Create Campaign

1. Go to "Campaigns"
2. Click "New Campaign"
3. Fill in details:
   - Campaign name
   - Select agent
   - Select phone number
   - Upload contact list (CSV)
   - Set schedule

### CSV Format

Create a CSV with columns:
```
name,phone_number,custom_field
John,+919876543210,data1
Jane,+919876543211,data2
```

### Campaign Options

- **Start Time**: When to begin
- **Batch Size**: Calls per hour
- **Retry Failed**: Automatic retry attempts
- **Message Template**: Customize opening message per contact

### Monitor Campaign

- Real-time call progress
- Success/failure rates
- Contact results
- Export detailed reports

## Call Logs Analysis

### View Calls

1. Navigate to "Call Logs"
2. Search by phone, agent, or date
3. Filter by status (completed, missed, failed)

### Call Details

Click any call to see:

| Info | Description |
|------|-------------|
| Caller ID | Phone number of caller |
| Duration | Call length in seconds |
| Status | Completed/Missed/Failed |
| Transcript | Full conversation text |
| AI Summary | System-generated summary |
| Satisfaction Score | 1-5 rating (if available) |
| Recording | Link to call audio |

### Export Report

- Export call data as CSV
- Filter by date range
- Include transcripts, summaries

### Analytics from Logs

- Success rate by agent
- Call distribution
- Peak calling hours
- Common topics

## Knowledge Base

### Upload Document

1. Go to "Knowledge Base"
2. Click "Upload Document"
3. Select file:
   - PDF
   - Word (.docx)
   - Text (.txt)
   - CSV

4. Named document
5. Assign to agents
6. Upload completes

### Supported Features

- Maximum 100 documents (Professional tier)
- Total size: 500 MB
- Auto-indexed within 5 minutes
- Full-text search

### Managing Documents

- View all uploaded files
- See which agents use each
- Delete unused documents
- Re-index if needed
- Preview content

### Using Knowledge Base

Agents reference KB automatically while talking. Relevant information appears in their context window.

## Integrations

### Available Integrations

#### Communication
- **Email**: Send via SendGrid
- **SMS**: Twilio SMS
- **WhatsApp**: WhatsApp Business API
- **Telegram**: Bot notifications

#### Team Collaboration
- **Slack**: Channel notifications
- **Microsoft Teams**: Team notifications

#### Developer
- **REST API**: Direct API access
- **Webhooks**: Event-based notifications

### Connecting Integration

1. Go to "Integrations"
2. Find integration you want
3. Click "Connect"
4. Authenticate/Authorize
5. Configure settings:
   - API key (if needed)
   - Webhook URL
   - Event types
6. Confirm connection

### Testing Connection

After connecting:
1. Click "Test Connection"
2. Verify success message
3. Check test event in receiver (Slack, email, etc.)

### Disconnecting

Click "Disconnect" to stop using integration. No data loss, can reconnect anytime.

## Settings & Configuration

### General Settings

- **Profile**: Edit name and email
- **Dark Mode**: Toggle theme
- **Language**: Choose interface language

### Billing

- **Current Plan**: Vehana subscription tier
- **Usage**: Current resource usage vs. limits
- **Upgrade**: Change to higher tier
- **Billing History**: View past invoices

### API Keys

- **Generate Key**: Create API key for integrations
- **Revoke Key**: Deactivate key
- **Rate Limit**: View API rate limits
- **Documentation**: Link to API docs

### Webhooks

- **Add Webhook**: Register webhook endpoint
- **Events**: Select which events trigger webhook
- **Retry Policy**: Failed delivery retry settings
- **Test Webhook**: Send test payload

### Team Members

- **Invite**: Add team members (Enterprise only)
- **Permissions**: Set role and permissions
- **Remove**: Remove access

## Subscription Plans

### Plan Comparison

| Feature | Free | Starter | Professional | Enterprise |
|---------|------|---------|---|---|
| Agents | 3 | 10 | 50 | Unlimited |
| Monthly Price | $0 | $99 | $299 | Custom |
| Campaigns | ❌ | ✅ (5) | ✅ (50) | ✅ |
| Phone Numbers | ❌ | ✅ (2) | ✅ (10) | ✅ |
| Integrations | ❌ | ✅ (2) | ✅ (10) | ✅ |
| Knowledge Base | ✅ (3) | ✅ (20) | ✅ (100) | ✅ |
| API Access | ❌ | ✅ | ✅ | ✅ |
| Email Support | ✅ | ✅ | ✅ | ✅ |
| Phone Support | ❌ | ❌ | ✅ | ✅ |

### Upgrading

1. Go to Settings → Billing
2. Click "Upgrade Plan"
3. Select new tier
4. Review changes
5. Complete payment
6. New features instantly available

### Billing FAQs

**Q: When am I charged?**
A: Monthly subscription starts on sign-up date.

**Q: Can I downgrade?**
A: Yes, anytime. Prorated refunds available.

**Q: Is there a free trial?**
A: Free tier available; no trial upgrade.

## Troubleshooting

### Common Issues

**Agent not receiving calls**
- Verify phone number is assigned
- Check agent status is "Active"
- Confirm phone number purchased
- Contact support if persistent

**High call dropout rate**
- Check agent's AI model settings
- Review system prompt - make it simpler
- Ensure knowledge base is indexed
- Test with shorter responses

**Integration not working**
- Verify API key is correct
- Check webhook URL is accessible
- Test connection from integrations page
- Refer to integration documentation

**Knowledge base documents not used**
- Ensure documents are assigned to agent
- Wait 5 minutes for indexing
- Check file is not corrupted
- Re-upload if needed

### Contact Support

- **Email**: support@vehana.ai
- **Phone**: +1-xxx-xxx-xxxx
- **Help Center**: help.vehana.ai
- **Status Page**: status.vehana.ai

### System Status

Check system status and maintenance windows at status.vehana.ai

---

## Tips & Best Practices

✅ **DO**:
- Use clear, concise system prompts
- Regularly monitor call logs
- Optimize knowledge base documents
- Test agents before campaigns
- Upload quality audio files

❌ **DON'T**:
- Share API keys
- Use generic agent prompts
- Upload corrupted files
- Run campaigns without testing
- Leave integration keys unrotated

---

**Need help? Contact our support team at support@vehana.ai**
