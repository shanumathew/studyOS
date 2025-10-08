# Google Gemini AI Integration

## Overview
StudyOS now uses Google's Gemini AI (gemini-pro model) for intelligent chat responses and navigation control.

## Features

### 1. **Intelligent Conversations**
- Real AI-powered responses using Google Gemini
- Context-aware conversations (maintains chat history)
- Natural language understanding

### 2. **Smart Navigation**
The AI automatically detects user intent and navigates to appropriate pages:
- **Calendar**: "schedule my studies", "create a timetable", "study planning"
- **Question Papers**: "predict exam questions", "analyze PYQs", "question patterns"
- **Mind Maps**: "create a mind map", "visualize concepts", "concept mapping"
- **Video Generation**: "generate a video", "create educational content", "visual explanation"

### 3. **Study Content Analysis**
- Analyzes uploaded study materials
- Provides key topics and recommendations
- Suggests study schedules based on content

## How It Works

### Chat Flow
1. User sends a message
2. Message is sent to Gemini AI with conversation history for context
3. Gemini analyzes the message and generates a response
4. If Gemini detects navigation intent, it includes a navigation command
5. ChatArea displays the response and navigates to the appropriate page

### Navigation Detection
The AI is trained to include navigation markers in responses:
- `NAVIGATE:calendar` → Opens Calendar page
- `NAVIGATE:questionpaper` → Opens Question Paper page
- `NAVIGATE:mindmap` → Opens Mind Map page
- `NAVIGATE:video` → Opens Video Generation page

## API Configuration

### API Key
The Google Gemini API key is stored in:
- **Environment Variable**: `REACT_APP_GEMINI_API_KEY` (preferred)
- **Fallback**: Hardcoded in `gemini.js` (for development)

### API Settings
```javascript
{
  temperature: 0.7,     // Controls creativity (0-1)
  topK: 40,            // Token sampling
  topP: 0.95,          // Nucleus sampling
  maxOutputTokens: 1024 // Max response length
}
```

## Usage

### Basic Chat
```javascript
import geminiService from '../services/gemini';

const response = await geminiService.sendMessage(
  "Help me schedule my studies",
  conversationHistory
);

console.log(response.text);       // AI response text
console.log(response.navigation); // 'calendar' if navigation detected
```

### Content Analysis
```javascript
const analysis = await geminiService.analyzeStudyContent(fileContent);
console.log(analysis); // Study recommendations
```

## Safety Settings
The integration includes safety filters for:
- Harassment
- Hate speech
- Sexually explicit content
- Dangerous content

All set to `BLOCK_MEDIUM_AND_ABOVE`

## Error Handling
- Network errors are caught and user-friendly messages displayed
- Failed API calls show connection error messages
- Conversation continues even if a single message fails

## Testing

### Test the AI
1. Start the app: `npm start`
2. Type in chat: "Help me schedule my studies"
3. AI should respond and navigate to Calendar page

### Test Different Intents
- "I need help with exam preparation" → Question Paper page
- "Create a mind map for biology" → Mind Map page
- "Generate a video about physics" → Video page

## Future Enhancements
- [ ] File upload integration (send files to Gemini for analysis)
- [ ] Voice input support (speech-to-text)
- [ ] Multi-modal support (images, PDFs)
- [ ] Fine-tuned prompts for specific study subjects
- [ ] Conversation persistence (save chat history)
- [ ] Export chat as study notes

## Troubleshooting

### "I'm having trouble connecting"
- Check internet connection
- Verify API key is valid
- Check browser console for detailed errors

### AI not navigating correctly
- Navigation is based on AI interpretation
- Try more explicit requests: "Open the calendar" instead of vague requests
- The AI learns from conversation context

### Rate Limiting
- Gemini API has usage limits
- Implement request throttling if needed
- Consider caching common responses

## Security Notes
⚠️ **Important**: 
- Never commit `.env` file to git (already in .gitignore)
- Rotate API keys periodically
- Consider backend proxy for API calls in production
- Monitor API usage in Google Cloud Console
