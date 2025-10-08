import React, { useContext, useEffect, useState } from 'react';
import { StudyStateContext } from '../context/StudyStateContext';
import Icon from './Icon';
import '../styles/QuizView.css';

const QuizView = () => {
  const { currentSession, quiz, generateQuiz, submitQuizAnswer } = useContext(StudyStateContext);
  const [loading, setLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await generateQuiz();
    } catch (error) {
      alert('Failed to generate quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (selectedAnswer === null) return;

    try {
      await submitQuizAnswer(quiz.questions[currentQuestion].id, selectedAnswer);
      setShowResult(true);
      
      setTimeout(() => {
        if (currentQuestion < quiz.questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          setSelectedAnswer(null);
          setShowResult(false);
        }
      }, 2000);
    } catch (error) {
      alert('Failed to submit answer');
    }
  };

  if (!currentSession) {
    return (
      <div className="quiz-view empty-state">
        <div className="empty-icon"><Icon name="pencil" size={64} color="#94a3b8" /></div>
        <h3>No Active Session</h3>
        <p>Start a study session to take quizzes</p>
      </div>
    );
  }

  if (!quiz && !loading) {
    return (
      <div className="quiz-view empty-state">
        <div className="empty-icon"><Icon name="target" size={64} color="#94a3b8" /></div>
        <h3>Quiz Not Generated Yet</h3>
        <p>Test your understanding with an adaptive quiz</p>
        <button className="btn-primary generate-btn" onClick={handleGenerate}>
          Generate Quiz
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="quiz-view loading-state">
        <div className="loading-spinner"></div>
        <p>Generating your adaptive quiz...</p>
      </div>
    );
  }

  const question = quiz?.questions[currentQuestion];
  const progress = quiz ? ((currentQuestion + 1) / quiz.questions.length) * 100 : 0;

  return (
    <div className="quiz-view">
      <div className="quiz-header">
        <h2><Icon name="target" size={24} color="#CF6DFC" /> Adaptive Quiz</h2>
        <div className="quiz-progress">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          <span className="progress-text">{currentQuestion + 1} / {quiz?.questions.length}</span>
        </div>
      </div>

      {question && (
        <div className="quiz-question">
          <h3 className="question-text">{question.question}</h3>
          
          <div className="options-list">
            {question.options.map((option, index) => (
              <label
                key={index}
                className={`option-item ${selectedAnswer === index ? 'selected' : ''} ${
                  showResult ? (question.correct === index ? 'correct' : selectedAnswer === index ? 'incorrect' : '') : ''
                }`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={index}
                  checked={selectedAnswer === index}
                  onChange={() => setSelectedAnswer(index)}
                  disabled={showResult}
                />
                <span className="option-text">{option}</span>
                {showResult && question.correct === index && <span className="check-icon">✓</span>}
                {showResult && selectedAnswer === index && question.correct !== index && <span className="cross-icon">✗</span>}
              </label>
            ))}
          </div>

          {!showResult && (
            <button 
              className="btn-primary submit-answer-btn"
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
            >
              Submit Answer
            </button>
          )}

          {showResult && (
            <div className={`result-message ${question.correct === selectedAnswer ? 'correct-result' : 'incorrect-result'}`}>
              {question.correct === selectedAnswer ? (
                <>
                  <span className="result-icon"><Icon name="party" size={24} color="#27AE60" /></span>
                  <p>Correct! Well done!</p>
                </>
              ) : (
                <>
                  <span className="result-icon"><Icon name="lightbulb" size={24} color="#F39C12" /></span>
                  <p>Incorrect. The correct answer is: {question.options[question.correct]}</p>
                </>
              )}
              {question.explanation && <p className="explanation">{question.explanation}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuizView;
