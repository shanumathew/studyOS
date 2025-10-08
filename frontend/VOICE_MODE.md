# Voice Mode Integration

## Overview
StudyOS now supports full voice interaction! Talk to your AI assistant and hear responses spoken back to you.

## Features

### 🎤 Voice Input
- **Web Speech API**: Real-time speech recognition
- **Groq Whisper**: High-accuracy transcription (backup/file upload)
- **Continuous listening**: AI listens while voice mode is active
- **Auto-send**: Messages are automatically sent after you finish speaking

### 🔊 Voice Output
- **Text-to-Speech**: AI responses are spoken aloud
- **Natural voice**: Uses browser's speech synthesis
- **Adjustable**: Rate, pitch, and volume controls available

### 💬 Smart Integration
- Works seamlessly with text chat
- Visual indicators show when AI is listening
- Interim transcripts displayed in real-time
- File context automatically included in voice queries

## How to Use

### Activating Voice Mode
1. Click the **microphone button** in the header
2. Button changes from "Voice Off" to "Voice On"
3. Allow microphone permissions when prompted
4. Start talking!

### Voice Interaction Flow
```
1. Toggle Voice Mode ON → 🎤 Mic icon turns purple
2. Speak your question → "Listening..." indicator appears
3. Stop speaking → Transcript shown briefly
4. Message auto-sends → AI processes your question
5. AI responds → Response shown in chat AND spoken aloud
```

### Example Conversations

**Scheduling:**
```
You: "Help me create a study schedule for this week"
AI: [Spoken] "I'll help you create a study schedule. Opening the calendar now..."
→ Navigates to Calendar page
```

**File Analysis:**
```
You: "What are the main topics in my uploaded notes?"
AI: [Spoken] "Based on your uploaded notes, the main topics are..."
→ AI references your files automatically
```

**Quick Questions:**
```
You: "Explain thermodynamics"
AI: [Spoken] "Thermodynamics is the study of heat and energy..."
→ Detailed explanation
```

## Technical Details

### Voice Recognition (Input)
**Web Speech API** (Browser-based)
- Technology: Chrome's built-in speech recognition
- Languages: English (US) - can be configured for others
- Accuracy: ~95% for clear speech
- Latency: Real-time (< 1 second)
- No API calls needed: Free and fast

**Groq Whisper API** (Cloud-based backup)
- Model: `whisper-large-v3`
- Accuracy: ~99% professional-grade
- Use case: File uploads, offline recordings
- API Key: Stored in `.env`

### Text-to-Speech (Output)
**Browser Speech Synthesis**
- Technology: Native browser TTS
- Voices: Multiple English voices available
- Customizable: Rate, pitch, volume
- No API calls: Completely free

### Voice Flow Architecture
```
User speaks → Browser captures audio
           ↓
Web Speech API transcribes → Real-time text
           ↓
Text sent to OpenRouter AI → AI processes with file context
           ↓
AI response received → Displayed in chat
           ↓
Text-to-Speech speaks → User hears response
```

## Browser Compatibility

### ✅ Fully Supported
- Google Chrome (recommended)
- Microsoft Edge
- Opera

### ⚠️ Partial Support
- Safari (iOS/macOS) - TTS works, recognition limited
- Firefox - TTS works, no native recognition

### ❌ Not Supported
- Internet Explorer

## Configuration

### API Keys (in `.env`)
```env
REACT_APP_GROQ_API_KEY=your_groq_key_here
REACT_APP_OPENROUTER_API_KEY=your_openrouter_key_here
```

### Voice Settings (in `voice.js`)
```javascript
// Speech Recognition
recognition.continuous = true;  // Keep listening
recognition.interimResults = true;  // Show partial results
recognition.lang = 'en-US';  // Language

// Text-to-Speech
utterance.rate = 1.0;  // Speed (0.1-10)
utterance.pitch = 1.0;  // Pitch (0-2)
utterance.volume = 1.0;  // Volume (0-1)
```

## Troubleshooting

### "Microphone access denied"
**Solution:** Allow microphone permissions in browser settings
- Chrome: Settings → Privacy → Site Settings → Microphone
- Check browser address bar for blocked mic icon

### "Voice recognition not working"
**Solution:** 
1. Check browser compatibility (use Chrome)
2. Ensure HTTPS connection (required for mic access)
3. Check microphone is working in system settings

### "AI not speaking responses"
**Solution:**
1. Check browser supports TTS (try Chrome)
2. Unmute browser/system audio
3. Check browser console for errors

### "Voice cuts off too quickly"
**Solution:**
- Speak continuously without long pauses
- Recognition stops after 3-5 seconds of silence (by design)
- Use longer sentences or connect thoughts

## Best Practices

### 🎯 Clear Speech
- Speak clearly and at normal pace
- Avoid background noise
- Use a good microphone (built-in laptop mic works)

### 📝 Effective Questions
- Be specific: "Create a mind map for biology chapter 5"
- Use natural language: Talk like you would to a person
- Reference files: "Analyze my uploaded PDF on thermodynamics"

### 🔄 Workflow Tips
1. Upload study materials first
2. Enable voice mode
3. Ask questions naturally
4. Let AI speak responses
5. Switch to text mode for precise input

## Advanced Features

### Coming Soon
- [ ] Multiple language support (Spanish, French, etc.)
- [ ] Custom wake word ("Hey StudyOS")
- [ ] Voice commands for navigation
- [ ] Emotion detection in voice
- [ ] Voice note recording and transcription
- [ ] Group study voice chat rooms

### Experimental
- **Voice-only mode**: No text interface, pure voice interaction
- **Accent adaptation**: AI learns your accent over time
- **Noise cancellation**: Filter background sounds

## Privacy & Security

### Data Handling
- 🔒 **Browser Speech API**: Processed locally, no data sent to servers
- 🔒 **Groq Whisper**: Audio sent securely via HTTPS, not stored
- 🔒 **Voice data**: Not saved or logged anywhere
- 🔒 **Transcripts**: Only kept in session memory, cleared on refresh

### Permissions
- Microphone access required
- Can be revoked at any time in browser settings
- No camera or location access needed

## Performance

### Latency Benchmarks
- Speech recognition: < 1 second
- AI response: 2-5 seconds (depends on OpenRouter)
- Text-to-speech: < 1 second
- **Total**: ~3-7 seconds for full interaction

### Optimization Tips
- Use Chrome for best performance
- Close other tabs to reduce CPU load
- Wired internet connection recommended
- Good microphone improves accuracy

## Support

### Common Issues
| Issue | Cause | Solution |
|-------|-------|----------|
| Mic not working | Permissions | Allow in browser settings |
| Poor recognition | Background noise | Use quieter environment |
| No audio output | Muted | Check system/browser volume |
| Slow responses | Internet | Check connection speed |

### Getting Help
- Check browser console (F12) for errors
- Verify API keys in `.env` file
- Test microphone in system settings
- Try different browser (Chrome recommended)

---

## Quick Start Checklist

- [ ] Click voice button in header
- [ ] Allow microphone permissions
- [ ] See "Listening..." indicator
- [ ] Speak your question clearly
- [ ] Wait for auto-send
- [ ] Hear AI response
- [ ] Continue conversation!

🎉 **Enjoy hands-free studying with StudyOS!**
