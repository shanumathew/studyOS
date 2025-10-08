# File Access Integration

## Overview
The AI assistant can now access and analyze your uploaded study materials to provide context-aware responses.

## How It Works

### 1. File Upload
- Click the **Upload Files** button in the header
- Drag & drop or browse to upload files
- Supported formats: PDF, PPT, PPTX, TXT, DOC, DOCX, Images

### 2. AI File Access
When you upload files:
- Text files (.txt) are automatically read and stored
- Other files (PDF, PPT, images) are registered with metadata
- The AI is made aware of all uploaded files
- File content is automatically included in AI conversations

### 3. Asking About Files
You can ask the AI questions about your files:

**Examples:**
- "Summarize the content of my uploaded notes"
- "What are the key topics in my study materials?"
- "Create a study schedule based on my uploaded content"
- "Help me understand the concepts in my notes"
- "Make a mind map from my uploaded materials"

### 4. Visual Indicator
- When files are uploaded, you'll see a notification above the chat input
- Shows: "X files available for AI to reference"
- AI can access this context in all responses

## Technical Details

### File Storage
- Files are stored in the `StudyStateContext` (global state)
- Text content is extracted and stored for `.txt` files
- Other file types store metadata only (name, size, type)
- Content is limited to 10,000 characters per file for performance

### AI Integration
- File context is automatically appended to user messages
- Format: `[File: filename.txt]\n<content>`
- AI receives file information with every query
- AI can reference multiple files simultaneously

### Limitations
- Text files only: Full content analysis
- PDFs/Images: Metadata only (name and type)
- Maximum 10,000 characters per file sent to AI
- Future: OCR for PDFs, image analysis for diagrams

## Future Enhancements
- [ ] PDF text extraction using PDF.js
- [ ] Image OCR for handwritten notes
- [ ] PowerPoint text extraction
- [ ] File content search and indexing
- [ ] Automatic topic extraction from files
- [ ] File-based quiz generation
- [ ] Smart recommendations based on file content

## Usage Tips

### Best Practices
1. **Upload before asking**: Upload files first, then ask questions
2. **Be specific**: Mention file names when asking questions
3. **Text files work best**: Upload .txt files for full content analysis
4. **Multiple files**: AI can analyze multiple files at once

### Example Workflow
```
1. Upload "Biology_Chapter5.txt"
2. Ask: "What are the main concepts in my biology notes?"
3. AI analyzes the file and provides a summary
4. Ask: "Create a mind map for these concepts"
5. AI navigates to Mind Map page with context
```

## Security & Privacy
- Files are stored only in browser memory (no server upload yet)
- Files are cleared when you close the browser
- No file content is stored in databases
- Future: Optional cloud storage with encryption
