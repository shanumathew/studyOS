# StudyOS - Minimal AI-Controlled UI with Sidebar & File Upload

## Overview
StudyOS has been redesigned as a **minimal, AI-controlled study application** where the AI manages the entire interface based on user input. The user can:
- Provide initial prompts to the AI
- Access previous study sessions via sidebar
- Upload study materials (PDFs, PPTs, images)
- Let AI navigate between features automatically

## Key Features

### 1. **Calendar Scheduling (Google Integration)**
   - AI-managed study schedule
   - Google Calendar integration (coming soon)
   - Accessible via: "schedule my studies" or "calendar"

### 2. **Question Paper Prediction**
   - AI analyzes Previous Year Questions (PYQs)
   - Predicts exam patterns
   - Helps with revision planning
   - Accessible via: "predict exam questions" or "pyq"

### 3. **Mind Maps**
   - AI-generated visual mind maps
   - Based on user-provided content
   - Interactive and exportable
   - Accessible via: "create mind map" or "mind map"

### 4. **Video Generation**
   - AI creates educational videos
   - Based on study content
   - Personalized explanations
   - Accessible via: "generate video" or "video"

### 5. **Voice Mode**
   - Voice input for user prompts
   - Text-to-speech for AI responses
   - Toggle on/off from header
   - Hands-free operation

## Architecture

### Component Structure
```
App.js (Main Container)
├── SessionsSidebar (Previous study sessions)
├── Header (Menu toggle, Logo, Upload button, Voice toggle, AI Status)
└── Pages (AI-controlled navigation)
    ├── ChatArea (Default - Main interaction)
    ├── CalendarPage
    ├── QuestionPaperPage
    ├── MindMapPage
    └── VideoGenerationPage
└── FileUploadPanel (Slide-in panel for file uploads)
```

### Available Components
- ✅ SessionsSidebar (previous sessions history)
- ✅ FileUploadPanel (upload PDFs, PPTs, images)
- ✅ Minimal Header with menu, upload, voice control
- ✅ CalendarPage
- ✅ QuestionPaperPage
- ✅ MindMapPage
- ✅ VideoGenerationPage

## User Interaction Flow

1. **User opens app** → Lands on minimal chat interface
2. **User types/speaks initial request** → "Help me study calculus"
3. **AI responds and takes control** → Analyzes request
4. **AI navigates to appropriate feature** → Opens mind map/video/etc.
5. **AI manages everything** → User just provides content/feedback
6. **Interactive but automated** → AI asks questions when needed

## Quick Prompts (Updated)
- 📅 "Schedule my studies" → Opens Calendar
- 🎯 "Predict exam questions" → Opens Question Paper tool
- 🧠 "Create a mind map" → Opens Mind Map view
- 🎥 "Generate study video" → Opens Video Generation

## Design Principles
- **Minimal UI** - Only essential controls visible
- **AI-First** - AI decides what to show and when
- **Automation** - Minimal user intervention
- **Voice-Friendly** - Designed for voice interaction
- **Clean** - No clutter, no complex dashboards

## Color Palette (Consistent)
- **Cream Background**: #FDFBD4
- **Olive Accent**: #BDB96A (all borders)
- **Lavender**: #C1BFFF (secondary elements)
- **Purple Primary**: #CF6DFC (AI branding, buttons)
- **Text Primary**: #2C3E50 (high contrast)

## Technical Implementation

### State Management
```javascript
// App-level state
const [currentPage, setCurrentPage] = useState('chat');
const [voiceMode, setVoiceMode] = useState(false);
```

### AI Navigation Logic
```javascript
// Simple keyword detection (will be AI-powered)
if (userInput.includes('calendar')) → navigate to calendar
if (userInput.includes('question')) → navigate to question paper
if (userInput.includes('mind map')) → navigate to mind map
if (userInput.includes('video')) → navigate to video generation
```

### Voice Mode (To Be Implemented)
- Web Speech API for voice input
- Speech Synthesis API for text-to-speech
- Toggle in header activates/deactivates
- Automatic transcription and playback

## Next Steps
1. ✅ Core UI redesign complete
2. ✅ Page components created
3. ✅ Navigation system implemented
4. ⏳ Voice mode implementation pending
5. ⏳ Backend API integration
6. ⏳ Google Calendar API integration
7. ⏳ AI model integration for smarter navigation

## Backend Integration Points
```
POST /api/chat - Send user message, get AI response
POST /api/calendar - Schedule study sessions
POST /api/predict-questions - Analyze PYQs
POST /api/generate-mindmap - Create mind map
POST /api/generate-video - Create video content
POST /api/voice-to-text - Transcribe voice input
POST /api/text-to-speech - Generate audio response
```

## File Structure
```
src/
├── components/
│   ├── Header.js (minimal)
│   ├── ChatArea.js (AI hub)
│   ├── CalendarPage.js
│   ├── QuestionPaperPage.js
│   ├── MindMapPage.js
│   ├── VideoGenerationPage.js
│   └── Icon.js (with mic icons added)
├── styles/
│   ├── App.css (simplified)
│   ├── Header.css (minimal)
│   ├── ChatArea.css (fullscreen)
│   ├── CalendarPage.css (shared styles)
│   └── [other page styles]
└── App.js (simple router)
```

## Key Changes Made
1. Removed sidebar and complex navigation
2. Added minimal header with voice toggle
3. Created 4 new feature pages
4. Updated ChatArea with AI navigation logic
5. Simplified color scheme and styling
6. Added mic icons to Icon component
7. Updated quick prompts to match features
8. Made layout fullscreen and minimal

---

**Status**: Core UI redesign complete ✅  
**Next Priority**: Voice mode implementation  
**Backend**: Ready for API integration
