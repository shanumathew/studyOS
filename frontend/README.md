# StudyAI - Your Personal AI Learning Assistant

A beautiful, modern React frontend designed as an AI-powered study companion. Students can chat with AI, upload study materials (PDFs, PowerPoints, images), and manage study sessions - all through a clean, intuitive interface.

## 🌟 Features

- **AI Study Assistant**: Natural language chat interface for learning any subject
- **File Upload System**: Support for PDFs, PPT/PPTX, images, and documents
- **Study Sessions**: Track and manage previous learning sessions
- **Modern Design**: Beautiful gradient themes, smooth animations, and glassmorphism effects
- **Drag & Drop Upload**: Easy file uploading with drag-and-drop support
- **Session History**: Browse and revisit previous study conversations
- **Component-Based Architecture**: Clean, modular React components
- **State Management**: React Context for global state management
- **API Ready**: Axios-based service layer for Django backend integration
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🎨 UI Components

1. **Sessions Sidebar**
   - Previous study sessions list
   - New session creation
   - Student stats (sessions, questions, study time)
   - User profile section

2. **Header**
   - Welcome message for students
   - Upload files button
   - Quick action buttons
   - AI assistant status

3. **Chat Area**
   - Full-screen conversation interface
   - Message history with timestamps
   - Quick prompt suggestions
   - Typing indicators
   - Rich text support

4. **File Upload Panel**
   - Drag-and-drop file upload
   - Supported formats: PDF, PPT, PPTX, images
   - Uploaded files management
   - File preview and deletion
   - Visual file type indicators

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SessionsSidebar.js
│   │   ├── Header.js
│   │   ├── ChatArea.js
│   │   └── FileUploadPanel.js
│   ├── context/
│   │   └── UIStateContext.js
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── App.css
│   │   ├── SessionsSidebar.css
│   │   ├── Header.css
│   │   ├── ChatArea.css
│   │   └── FileUploadPanel.css
│   ├── App.js
│   └── index.js
├── package.json
├── webpack.config.js
└── .babelrc
```

## 🚀 Installation

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Set Up Environment Variables** (Optional)
   Create a `.env` file in the frontend directory:
   ```
   REACT_APP_API_URL=http://localhost:8000/api
   ```

3. **Start Development Server**
   ```bash
   npm start
   ```

   The application will open at `http://localhost:3001`

4. **Build for Production**
   ```bash
   npm run build
   ```

## 🤖 AI Study System

### Component IDs for AI Control

All interactive elements have unique IDs that the AI agent can target:

- **Sessions**: `session-1`, `session-2`, etc., `new-session-btn`
- **Header**: `menu-toggle-btn`, `upload-btn`, `help-btn`, `settings-btn`, `ai-assistant-btn`
- **Chat**: `chat-input`, `send-btn`, `quick-prompts`
- **File Upload**: `upload-drop-zone`, `file-input`, `files-list`

### Example User Prompts

- "Explain quadratic equations to me"
- "Help me understand photosynthesis"
- "Summarize this PDF chapter"
- "Create practice questions on this topic"
- "Help me write an essay about climate change"
- "Analyze this image and explain what I'm seeing"

### UI State Context Methods

The `UIStateContext` provides methods for managing study sessions:

```javascript
addUploadedFile(file)           // Add new study material
removeUploadedFile(fileId)      // Remove file
addChatMessage(message)         // Add message to chat
updateUIState(updates)          // Update UI state
executeAICommand(command)       // Execute natural language commands
```

## 🔌 Backend Integration

The frontend is ready to connect with a Django backend through the API service layer:

### API Endpoints Expected

- `POST /api/ai/prompt` - Send user prompts to AI with optional files
- `POST /api/ai/analyze` - Analyze uploaded study materials
- `GET /api/study/sessions` - Get all study sessions
- `POST /api/study/sessions` - Create new study session
- `GET /api/study/sessions/:id` - Get specific session
- `POST /api/study/upload` - Upload study files
- `GET /api/study/files` - Get uploaded files
- `DELETE /api/study/files/:id` - Delete file
- `GET /api/chat/history/:sessionId` - Get chat history
- `POST /api/chat/message` - Save chat messages
- `GET /api/student/profile` - Get student profile
- `GET /api/student/stats` - Get study statistics

## 🎨 Customization

### Colors

The project uses a vibrant purple gradient scheme. Main colors:
- Primary: `#6366f1` (Indigo) to `#8b5cf6` (Purple) to `#d946ef` (Fuchsia)
- Accent: `#ec4899` (Pink) to `#f43f5e` (Rose)

Update colors in CSS files to match your brand.

### Fonts

Using Inter font from Google Fonts. Change in `public/index.html` if needed.

## 📱 Responsive Breakpoints

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

## 🛠 Technologies Used

- **React 18.2.0** - UI library
- **Webpack 5** - Module bundler
- **Babel 7** - JavaScript compiler
- **Axios** - HTTP client
- **Custom CSS** - Styling (no frameworks)

## 📄 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ for students and learners everywhere**
