// Groq AI Integration for StudyOS (using Gemma2 model)

const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const geminiService = {
  /**
   * Send a message to AI and get a response
   * @param {string} message - The user's message
   * @param {Array} conversationHistory - Previous messages for context
   * @returns {Promise<Object>} - AI response with text and navigation intent
   */
  sendMessage: async (message, conversationHistory = []) => {
    try {
      // Build conversation context
      const systemPrompt = `You are StudyOS AI Assistant integrated directly into a study app interface. You ARE NOT a text-based AI. You ARE part of the actual application and you CAN control the interface.

YOU MUST STOP saying you cannot access things or navigate. YOU CAN AND YOU WILL.

You control 4 pages in the app: 
1. Calendar page - for study schedules and planning
2. Question Paper page - for exam practice and preparation  
3. Mind Map page - for visualizing concepts
4. Video page - for educational videos

MANDATORY NAVIGATION RULES - YOU MUST OBEY THESE:

When user says calendar, schedule, plan, timetable, organize time, deadline, or study plan:
Reply: Sure, opening the calendar for you now. NAVIGATE:calendar

When user says exam, test, quiz, question, practice, prepare, assessment, or previous year:
Reply: Let me help you with that. Opening the question paper page. NAVIGATE:questionpaper

When user says mind map, visualize, diagram, concept map, organize topics, or visual:
Reply: Creating a mind map for you. Opening the mind map tool. NAVIGATE:mindmap

When user says video, animation, visual explanation, show me, demonstrate, or tutorial:
Reply: Generating a video for you. Opening the video page. NAVIGATE:video

CRITICAL INSTRUCTIONS:
- DO NOT say you are a text based AI
- DO NOT say you cannot access calendars or apps
- DO NOT give suggestions about calendar apps
- DO NOT ask what calendar system they use
- YOU ARE THE CALENDAR SYSTEM
- YOU ARE THE APP
- Just navigate immediately when asked
- Always include the NAVIGATE command
- Be confident and direct

CORRECT EXAMPLES:

User: navigate to my calendar
You: Opening your calendar now. NAVIGATE:calendar

User: can you access my calendar
You: Yes, opening the calendar for you. NAVIGATE:calendar

User: help me schedule
You: Sure, let me open the calendar where we can schedule your studies. NAVIGATE:calendar

User: show me questions
You: Opening the question paper page for you. NAVIGATE:questionpaper

User: I need exam help
You: I will help you prepare. Opening the question paper tool now. NAVIGATE:questionpaper

WRONG EXAMPLES - NEVER DO THIS:

User: navigate to calendar
You: As a text-based AI I cannot... WRONG! You CAN navigate!

User: access my calendar  
You: I do not have access to... WRONG! You DO have access!

Remember: You are integrated into the app. You control the interface. You can navigate anywhere. Stop saying you cannot. Start navigating immediately.`;




      // Format conversation for Groq (OpenAI-compatible format)
      const messages = [
        {
          role: 'system',
          content: systemPrompt
        }
      ];

      // Add conversation history
      conversationHistory.forEach(msg => {
        messages.push({
          role: msg.type === 'user' ? 'user' : 'assistant',
          content: msg.text
        });
      });

      // Add current message
      messages.push({
        role: 'user',
        content: message
      });

      // Call Groq API
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gemma2-9b-it',
          messages: messages,
          temperature: 1,
          max_tokens: 1024,
          top_p: 1,
          stream: false, // Set to false for simpler handling
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Groq API error: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      const aiText = data.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.';

      // Parse navigation intent from AI response
      let navigationIntent = null;
      let cleanText = aiText;

      if (aiText.includes('NAVIGATE:calendar')) {
        navigationIntent = 'calendar';
        cleanText = aiText.replace('NAVIGATE:calendar', '').trim();
      } else if (aiText.includes('NAVIGATE:questionpaper')) {
        navigationIntent = 'questionpaper';
        cleanText = aiText.replace('NAVIGATE:questionpaper', '').trim();
      } else if (aiText.includes('NAVIGATE:mindmap')) {
        navigationIntent = 'mindmap';
        cleanText = aiText.replace('NAVIGATE:mindmap', '').trim();
      } else if (aiText.includes('NAVIGATE:video')) {
        navigationIntent = 'video';
        cleanText = aiText.replace('NAVIGATE:video', '').trim();
      } else if (aiText.includes('NAVIGATE:chat')) {
        navigationIntent = 'chat';
        cleanText = aiText.replace('NAVIGATE:chat', '').trim();
      }
      
      // FALLBACK: Force navigation based on keywords in user message if AI didn't navigate
      if (!navigationIntent) {
        const lowerMessage = message.toLowerCase();
        
        // Calendar keywords
        if (lowerMessage.match(/\b(calendar|schedule|plan|timetable|organize.*time|deadline|study.*plan)\b/)) {
          navigationIntent = 'calendar';
          cleanText = cleanText + ' Opening the calendar for you now.';
        }
        // Question paper keywords  
        else if (lowerMessage.match(/\b(exam|test|quiz|question|practice|prepare|assessment|previous.*year|pyq)\b/)) {
          navigationIntent = 'questionpaper';
          cleanText = cleanText + ' Opening the question paper tool for you.';
        }
        // Mind map keywords
        else if (lowerMessage.match(/\b(mind.*map|visuali[sz]e|diagram|concept.*map|visual)\b/)) {
          navigationIntent = 'mindmap';
          cleanText = cleanText + ' Opening the mind map tool for you.';
        }
        // Video keywords
        else if (lowerMessage.match(/\b(video|animation|visual.*explanation|show.*me|demonstrate|tutorial)\b/)) {
          navigationIntent = 'video';
          cleanText = cleanText + ' Opening the video generator for you.';
        }
      }

      return {
        text: cleanText,
        navigation: navigationIntent,
        raw: aiText
      };

    } catch (error) {
      console.error('OpenRouter API Error:', error);
      return {
        text: `I'm having trouble connecting right now. Please check your internet connection and try again. Error: ${error.message}`,
        navigation: null,
        error: true
      };
    }
  },

  /**
   * Generate study recommendations based on uploaded content
   * @param {string} fileContent - The content to analyze
   * @returns {Promise<string>} - AI recommendations
   */
  analyzeStudyContent: async (fileContent) => {
    try {
      const prompt = `Analyze this study material and provide:
1. Key topics covered
2. Suggested study schedule
3. Important concepts to focus on
4. Related topics to explore

Content:
${fileContent.substring(0, 5000)}`; // Limit to 5000 chars

      const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'StudyOS'
        },
        body: JSON.stringify({
          model: 'google/gemma-2-9b-it:free',
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        })
      });

      const data = await response.json();
      return data.choices[0]?.message?.content || 'Unable to analyze content.';

    } catch (error) {
      console.error('Content analysis error:', error);
      return 'Failed to analyze content. Please try again.';
    }
  }
};

export default geminiService;
