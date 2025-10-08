import React, { useState } from 'react';
import './styles/App.css';
import SessionsSidebar from './components/SessionsSidebar';
import Header from './components/Header';
import ChatArea from './components/ChatArea';
import CalendarPage from './components/CalendarPage';
import QuestionPaperPage from './components/QuestionPaperPage';
import MindMapPage from './components/MindMapPage';
import VideoGenerationPage from './components/VideoGenerationPage';
import FileUploadPanel from './components/FileUploadPanel';
import { StudyStateProvider } from './context/StudyStateContext';
import { UIStateProvider } from './context/UIStateContext';

function App() {
  const [currentPage, setCurrentPage] = useState('chat'); // chat, calendar, questionpaper, mindmap, video
  const [voiceMode, setVoiceMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUploadPanel, setShowUploadPanel] = useState(false);

  return (
    <UIStateProvider>
      <StudyStateProvider>
        <div className="app" id="app-container">
          <SessionsSidebar 
            isOpen={isSidebarOpen} 
            setIsOpen={setIsSidebarOpen}
          />
          
          <div className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
            <Header 
              voiceMode={voiceMode}
              setVoiceMode={setVoiceMode}
              toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
              toggleUploadPanel={() => setShowUploadPanel(!showUploadPanel)}
            />
            
            <div className="page-container">
              {currentPage === 'chat' && <ChatArea setCurrentPage={setCurrentPage} voiceMode={voiceMode} />}
              {currentPage === 'calendar' && <CalendarPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'questionpaper' && <QuestionPaperPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'mindmap' && <MindMapPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'video' && <VideoGenerationPage setCurrentPage={setCurrentPage} />}
            </div>

            <FileUploadPanel isOpen={showUploadPanel} setIsOpen={setShowUploadPanel} />
          </div>
        </div>
      </StudyStateProvider>
    </UIStateProvider>
  );
}

export default App;
