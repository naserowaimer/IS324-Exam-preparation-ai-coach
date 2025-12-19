import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { QuestionCard } from './components/QuestionCard';
import { generateExamQuestions } from './services/geminiService';
import { ExamState, STORAGE_KEY, Feedback } from './types';

function App() {
  const [state, setState] = useState<ExamState>({
    status: 'idle',
    questions: [],
    currentQuestionIndex: 0,
    answers: {},
    feedbacks: {},
    startTime: 0,
    elapsedTime: 0,
  });

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Determine status based on saved data
      if (parsed.status === 'active') {
        // Calculate elapsed time adjustment if reloaded page
        const now = Date.now();
        // Just keeping previous elapsed + diff might be safer for simplicity
      }
      setState(parsed);
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (state.status !== 'idle') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  // Timer logic
  useEffect(() => {
    let interval: number;
    if (state.status === 'active') {
      interval = window.setInterval(() => {
        setState(prev => ({ ...prev, elapsedTime: prev.elapsedTime + 1 }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [state.status]);

  const startExam = async () => {
    setState(prev => ({ ...prev, status: 'loading' }));
    try {
      const questions = await generateExamQuestions();
      setState({
        status: 'active',
        questions,
        currentQuestionIndex: 0,
        answers: {},
        feedbacks: {},
        startTime: Date.now(),
        elapsedTime: 0,
      });
    } catch (error) {
      alert("Failed to generate exam. Please check API Key or internet.");
      setState(prev => ({ ...prev, status: 'idle' }));
    }
  };

  const handleAnswerSubmit = (answer: string | number, feedback: Feedback) => {
    const currentQ = state.questions[state.currentQuestionIndex];
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [currentQ.id]: answer },
      feedbacks: { ...prev.feedbacks, [currentQ.id]: feedback },
    }));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const finishExam = () => {
     setState(prev => ({ ...prev, status: 'finished' }));
  };

  const resetExam = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
        status: 'idle',
        questions: [],
        currentQuestionIndex: 0,
        answers: {},
        feedbacks: {},
        startTime: 0,
        elapsedTime: 0,
    });
  }

  // Render Logic
  if (state.status === 'idle') {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[70vh] text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 max-w-md w-full">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Ready for the Final?</h2>
            <p className="text-gray-500 mb-8">
              Generate a unique exam covering Lectures 1-6 & 9-13. 
              Get instant AI feedback with specific slide references.
            </p>
            <button 
              onClick={startExam}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02] shadow-blue-200 shadow-lg"
            >
              Start Final Exam Test
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  if (state.status === 'loading') {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[70vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 animate-pulse">Consulting the AI Professor...</p>
        </div>
      </Layout>
    );
  }

  if (state.status === 'finished') {
    const correctCount = Object.values(state.feedbacks).filter(f => f.isCorrect).length;
    const total = state.questions.length;
    const score = Math.round((correctCount / total) * 100);
    
    return (
      <Layout>
         <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-2">Exam Completed!</h2>
            <p className="text-gray-500 mb-8">Here is how you performed</p>
            
            <div className="flex justify-center items-center mb-8">
                <div className="w-40 h-40 rounded-full border-8 border-blue-100 flex items-center justify-center relative">
                    <span className="text-4xl font-bold text-blue-600">{score}%</span>
                    <span className="absolute bottom-8 text-sm text-gray-400">Score</span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8 bg-gray-50 p-4 rounded-xl">
                <div>
                    <div className="text-2xl font-bold text-gray-800">{state.questions.length}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Questions</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-green-600">{correctCount}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Correct</div>
                </div>
                 <div>
                    <div className="text-2xl font-bold text-blue-600">{formatTime(state.elapsedTime)}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Time</div>
                </div>
            </div>

            <button onClick={resetExam} className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800">
                Start New Exam
            </button>
         </div>
      </Layout>
    )
  }

  const currentQ = state.questions[state.currentQuestionIndex];
  const isLastQuestion = state.currentQuestionIndex === state.questions.length - 1;
  const answeredCount = Object.keys(state.answers).length;

  return (
    <Layout>
      <div className="flex flex-col gap-6">
        {/* Progress Bar & Timer */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 sticky top-20 z-10">
            <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-700">Question {state.currentQuestionIndex + 1} / {state.questions.length}</span>
                <div className="flex items-center gap-2 text-blue-600 font-mono bg-blue-50 px-3 py-1 rounded-md">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    {formatTime(state.elapsedTime)}
                </div>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
                <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((state.currentQuestionIndex + 1) / state.questions.length) * 100}%` }}
                ></div>
            </div>
            <div className="mt-2 text-right text-xs text-gray-400">
                Answered: {answeredCount}
            </div>
        </div>

        {/* Question Area */}
        <QuestionCard 
            key={currentQ.id}
            question={currentQ}
            existingAnswer={state.answers[currentQ.id]}
            existingFeedback={state.feedbacks[currentQ.id]}
            onAnswerSubmit={handleAnswerSubmit}
        />

        {/* Navigation */}
        <div className="flex justify-between mt-4">
            <button 
                onClick={() => setState(p => ({ ...p, currentQuestionIndex: Math.max(0, p.currentQuestionIndex - 1) }))}
                disabled={state.currentQuestionIndex === 0}
                className="px-4 py-2 text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
                Previous
            </button>

            {isLastQuestion ? (
                 <button 
                 onClick={finishExam}
                 className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-md shadow-green-200"
             >
                 Finish Exam
             </button>
            ) : (
                <button 
                onClick={() => setState(p => ({ ...p, currentQuestionIndex: Math.min(p.questions.length - 1, p.currentQuestionIndex + 1) }))}
                className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
            >
                Next Question
            </button>
            )}
        </div>
      </div>
    </Layout>
  );
}

export default App;