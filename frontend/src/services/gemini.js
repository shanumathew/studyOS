// Google Gemini AI Integration for StudyOS

const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY || 'AIzaSyAHcXKB4pgDqb_tGOJ5HMjhpv1e2Nut19U';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export const geminiService = {
  /**
   * Send a message to Gemini AI and get a response
   * @param {string} message - The user's message
   * @param {Array} conversationHistory - Previous messages for context
   * @returns {Promise<Object>} - AI response with text and navigation intent
   */
  sendMessage: async (message, conversationHistory = []) => {
    try {
      // Build conversation context for Gemini
      const systemPrompt = `You are StudyOS AI Assistant, a helpful study companion integrated into a learning platform. You help students with:

1. **Calendar/Scheduling**: When students ask about study schedules, timetables, or planning
2. **Question Paper Prediction**: When they ask about exams, PYQs (Previous Year Questions), or question patterns
3. **Mind Maps**: When they want to visualize topics, create concept maps, or organize information
4. **Video Generation**: When they want educational videos or visual explanations

IMPORTANT NAVIGATION RULES:
- If the user asks about scheduling, calendar, or study planning → Include "NAVIGATE:calendar" in your response
- If the user asks about exams, questions, PYQs, or predictions → Include "NAVIGATE:questionpaper" in your response
- If the user asks about mind maps, concept maps, or visualization → Include "NAVIGATE:mindmap" in your response
- If the user asks about videos, visual explanations, or animations → Include "NAVIGATE:video" in your response

Always be friendly, encouraging, and focused on helping students learn effectively. Keep responses concise but informative.`;

      // Format conversation history for Gemini
      const contents = [
        {
          role: 'user',
          parts: [{ text: systemPrompt }]
        },
        {
          role: 'model',
          parts: [{ text: 'I understand. I am StudyOS AI Assistant, ready to help students with their studies and navigate them to the appropriate tools when needed.' }]
        }
      ];

      // Add conversation history
      conversationHistory.forEach(msg => {
        contents.push({
          role: msg.type === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });

      // Add current message
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      // Call Gemini API
      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: contents,
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
          safetySettings: [
            {
              category: 'HARM_CATEGORY_HARASSMENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_HATE_SPEECH',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            },
            {
              category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE'
            }
          ]
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Gemini API error: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      const aiText = data.candidates[0]?.content?.parts[0]?.text || 'I apologize, but I couldn\'t generate a response. Please try again.';

      // Parse navigation intent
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
      }

      return {
        text: cleanText,
        navigation: navigationIntent,
        raw: aiText
      };

    } catch (error) {
      console.error('Gemini API Error:', error);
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

      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: prompt }]
            }
          ]
        })
      });

      const data = await response.json();
      return data.candidates[0]?.content?.parts[0]?.text || 'Unable to analyze content.';

    } catch (error) {
      console.error('Content analysis error:', error);
      return 'Failed to analyze content. Please try again.';
    }
  }
};

export default geminiService;
