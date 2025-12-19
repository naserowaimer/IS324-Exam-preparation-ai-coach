import React, { useState } from 'react';
import { Question, QuestionType, Feedback } from '../types';
import { checkAnswerWithAI } from '../services/geminiService';

interface QuestionCardProps {
  question: Question;
  existingAnswer: string | number | undefined;
  existingFeedback: Feedback | undefined;
  onAnswerSubmit: (answer: string | number, feedback: Feedback) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  existingAnswer,
  existingFeedback,
  onAnswerSubmit,
}) => {
  const [selectedOption, setSelectedOption] = useState<number | undefined>(
    typeof existingAnswer === 'number' ? existingAnswer : undefined
  );
  const [textAnswer, setTextAnswer] = useState<string>(
    typeof existingAnswer === 'string' ? existingAnswer : ''
  );
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    let answerToSend = '';

    if (question.type === QuestionType.MCQ) {
      if (selectedOption === undefined) return;
      answerToSend = question.options ? question.options[selectedOption] : '';
    } else {
      if (!textAnswer.trim()) return;
      answerToSend = textAnswer;
    }

    try {
      // For MCQs, we can do a quick client-side check if we have the index,
      // BUT the requirement says "send to ai their answer then responses with the reason".
      // So we will ask AI for the reasoning even if we know it's right/wrong strictly.
      
      const feedback = await checkAnswerWithAI(question, answerToSend);
      onAnswerSubmit(question.type === QuestionType.MCQ ? selectedOption! : textAnswer, feedback);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const isAnswered = existingFeedback !== undefined;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
            {question.type.replace('_', ' ')}
          </span>
          <span className="text-gray-400 text-xs font-mono">{question.lectureRef}</span>
        </div>

        <h2 className="text-lg font-medium mb-6 whitespace-pre-wrap">{question.text}</h2>

        {question.type === QuestionType.MCQ && question.options && (
          <div className="space-y-3">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedOption === idx
                    ? isAnswered
                      ? existingFeedback.isCorrect
                        ? 'bg-green-50 border-green-500 text-green-900'
                        : 'bg-red-50 border-red-500 text-red-900'
                      : 'bg-blue-50 border-blue-500 text-blue-900 ring-1 ring-blue-500'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                     selectedOption === idx ? 'border-current' : 'border-gray-300'
                  }`}>
                    {selectedOption === idx && <div className="w-2.5 h-2.5 rounded-full bg-current" />}
                  </div>
                  {opt}
                </div>
              </button>
            ))}
          </div>
        )}

        {(question.type === QuestionType.OPEN_ENDED || question.type === QuestionType.CODE_ANALYSIS) && (
          <div className="space-y-3">
             <textarea
              disabled={isAnswered}
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              className="w-full p-4 border border-gray-700 bg-gray-900 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm placeholder-gray-500"
              rows={8}
              placeholder="Type your answer or code here..."
            />
          </div>
        )}

        {!isAnswered && (
           <div className="mt-6 flex justify-end">
             <button
               onClick={handleCheck}
               disabled={loading || (question.type === QuestionType.MCQ ? selectedOption === undefined : !textAnswer.trim())}
               className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
             >
               {loading ? (
                 <>
                   <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                   </svg>
                   Checking...
                 </>
               ) : (
                 'Check Answer'
               )}
             </button>
           </div>
        )}

        {isAnswered && existingFeedback && (
          <div className={`mt-6 p-5 rounded-lg border ${existingFeedback.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="flex items-center gap-2 mb-2 font-bold">
               {existingFeedback.isCorrect ? (
                 <span className="text-green-700">✓ Correct</span>
               ) : (
                 <span className="text-red-700">✗ Incorrect</span>
               )}
            </div>
            <p className="text-gray-800 mb-3 text-sm leading-relaxed">{existingFeedback.explanation}</p>
            <div className="flex items-center text-xs font-medium text-gray-500 bg-white/50 inline-block px-2 py-1 rounded">
               📚 Reference: {existingFeedback.slideReference}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};