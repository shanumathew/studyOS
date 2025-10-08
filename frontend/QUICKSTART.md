# StudyOS - Quick Start Guide

## 🚀 Running the Application

```bash
# Start the development server
cd c:\Users\shanu.Nustartz\Desktop\StudyOS\frontend
npm start
```

The app will open at `http://localhost:3001`

## 🎯 How to Use

### 1. Main Chat Interface
- The app opens with a minimal chat interface
- Type or speak your study requests
- AI will respond and navigate automatically

### 2. Voice Mode
- Click the "Voice Off" button in the header to enable voice mode
- Speak your requests instead of typing
- AI will read responses aloud (when implemented)

### 3. AI Navigation Commands
Try these phrases to navigate:
- **"Schedule my studies"** → Opens Calendar
- **"Predict exam questions"** → Opens Question Paper tool  
- **"Create a mind map"** → Opens Mind Map view
- **"Generate a video"** → Opens Video Generation
- **"Back to chat"** → Returns to main chat

### 4. Quick Action Buttons
Click any quick prompt button:
- 📅 Schedule my studies
- 🎯 Predict exam questions
- 🧠 Create a mind map
- 🎥 Generate study video

## 🎨 UI Elements

### Header
- **StudyOS Logo** - Brand identity
- **Voice Toggle** - Enable/disable voice mode
- **AI Status** - Shows when AI is active (green dot)

### Chat Area
- **AI Messages** - Purple avatar with robot icon
- **Your Messages** - Lavender avatar with user icon
- **Input Box** - Type your requests here
- **Send Button** - Purple button with send icon

### Feature Pages
- Each page has a **back button** to return to chat
- AI message shows what the AI is doing
- Placeholder for actual feature content

## 🎤 Voice Mode (Coming Soon)
When fully implemented:
1. Click "Voice Off" → Changes to "Voice On"
2. Speak your request
3. AI transcribes and processes
4. AI responds with voice playback
5. Hands-free operation

## 🔧 Backend Integration
Connect to your Python backend at `localhost:8000/api`:
- Update API URLs in ChatArea.js
- Implement actual AI responses
- Add Google Calendar OAuth
- Implement PYQ analysis
- Add mind map generation
- Add video generation

## 📱 Responsive Design
- Desktop: Full interface
- Mobile: Simplified (voice labels hidden on small screens)

## 🎨 Color Scheme
- Cream background: #FDFBD4
- Olive borders: #BDB96A
- Purple primary: #CF6DFC
- Clean and consistent throughout

## ⚡ Key Features
1. **Minimal UI** - No clutter, just AI chat
2. **AI-Controlled** - AI navigates for you
3. **Voice-Ready** - Built for voice interaction
4. **Auto-Navigation** - Type keywords, AI handles routing
5. **Clean Design** - Professional and student-friendly

## 🐛 Troubleshooting

### App won't start
```bash
npm install
npm start
```

### Blank page
- Check browser console for errors
- Ensure all components are imported
- Clear browser cache

### Icons not showing
- Icons are inline SVGs, should work immediately
- Check Icon.js has all required icons

## 📝 Development Notes
- Chat is the default/main page
- AI determines which page to show
- User has minimal direct control
- Voice mode toggle is the main user control
- Back buttons return to chat

## 🔮 Future Enhancements
1. Implement Web Speech API
2. Connect to AI backend
3. Add Google Calendar OAuth
4. Implement PYQ analysis algorithms
5. Add mind map generation library
6. Implement video generation API
7. Add file upload for study materials
8. Persistent chat history
9. Multi-agent orchestration
10. Advanced NLP for better navigation

---

**Enjoy your AI-controlled study experience!** 🎓
