// Groq API Integration for Voice Transcription using Whisper
// Uses speech recognition for voice input

const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/audio/transcriptions';

export const voiceService = {
  /**
   * Check if browser supports Web Speech API
   */
  isSupported: () => {
    return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  },

  /**
   * Start listening for voice input using Web Speech API (for real-time)
   * @param {Function} onResult - Callback when speech is recognized
   * @param {Function} onError - Callback when error occurs
   * @returns {Object} Recognition instance
   */
  startListening: (onResult, onError) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(result => result[0])
        .map(result => result.transcript)
        .join('');
      
      const isFinal = event.results[event.results.length - 1].isFinal;
      
      onResult(transcript, isFinal);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      onError(event.error);
    };

    recognition.onend = () => {
      console.log('Speech recognition ended');
    };

    recognition.start();
    return recognition;
  },

  /**
   * Stop listening
   * @param {Object} recognition - Recognition instance to stop
   */
  stopListening: (recognition) => {
    if (recognition) {
      recognition.stop();
    }
  },

  /**
   * Transcribe audio file using Groq Whisper API
   * @param {File} audioFile - Audio file to transcribe
   * @returns {Promise<string>} - Transcribed text
   */
  transcribeAudio: async (audioFile) => {
    try {
      const formData = new FormData();
      formData.append('file', audioFile);
      formData.append('model', 'whisper-large-v3');
      formData.append('response_format', 'verbose_json');

      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Groq API error: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      return data.text || '';

    } catch (error) {
      console.error('Transcription error:', error);
      throw error;
    }
  },

  /**
   * Record audio from microphone
   * @returns {Promise<Object>} - MediaRecorder and methods to control recording
   */
  startRecording: async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const audioChunks = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      return {
        recorder: mediaRecorder,
        start: () => mediaRecorder.start(),
        stop: () => {
          return new Promise((resolve) => {
            mediaRecorder.onstop = () => {
              const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
              const audioFile = new File([audioBlob], 'recording.webm', { type: 'audio/webm' });
              stream.getTracks().forEach(track => track.stop());
              resolve(audioFile);
            };
            mediaRecorder.stop();
          });
        }
      };
    } catch (error) {
      console.error('Error accessing microphone:', error);
      throw new Error('Microphone access denied. Please allow microphone permissions.');
    }
  },

  /**
   * Text to Speech - Read text aloud
   * @param {string} text - Text to speak
   * @param {Object} options - Speech options (rate, pitch, voice)
   */
  speak: (text, options = {}) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = options.rate || 1.0;
      utterance.pitch = options.pitch || 1.0;
      utterance.volume = options.volume || 1.0;

      // Get available voices and select one
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        utterance.voice = voices.find(voice => voice.lang.startsWith('en')) || voices[0];
      }

      window.speechSynthesis.speak(utterance);

      return utterance;
    } else {
      console.error('Text-to-speech not supported');
      return null;
    }
  },

  /**
   * Stop speaking
   */
  stopSpeaking: () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
};

export default voiceService;
