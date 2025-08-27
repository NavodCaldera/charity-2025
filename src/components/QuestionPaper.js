import React, { useState } from 'react';
import LogarithmQuestion from './LogarithmQuestion';
import SpeedQuestion from './SpeedQuestion';
import BalanceScaleQuestion from './BalanceScaleQuestion';
import CommonDifferenceQuestion from './CommonDifferenceQuestion';
import InequalityQuestion from './InequalityQuestion';
import CircleChordQuestion from './CircleChordQuestion';
import CylinderVolumeQuestion from './CylinderVolumeQuestion';
import DiceProbabilityQuestion from './DiceProbabilityQuestion';
import SemicircleAngleQuestion from './SemicircleAngleQuestion';
import DistanceFormulaQuestion from './DistanceFormulaQuestion';
import SequencePatternQuestion from './SequencePatternQuestion';

const QuestionPaper = () => {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  // Question data
  const questions = [
    {
      id: 1,
      type: 'logarithm',
      question: '2³ = 8 නම්, එය ලඝුගණක ආකාරයෙන් ලියන්න.',
      component: 'LogarithmQuestion'
    },
    {
      id: 2,
      type: 'speed',
      question: 'මෝටර් රථයක් පැය 2කදී කිලෝමීටර් 100ක් ගමන් කරයි. එහි සාමාන්‍ය ශීඝ්‍රතාවය කුමක්ද?',
      component: 'SpeedQuestion'
    },
    {
      id: 3,
      type: 'balance',
      question: 'v = u + at සූත්‍රයේ \'a\' උක්ත කරන්න.',
      component: 'BalanceScaleQuestion'
    },
    {
      id: 4,
      type: 'common-difference',
      question: '5, 8, 11, 14, ... යන සමාන්තර ශ්‍රේඪියේ පොදු අන්තරය කුමක්ද?',
      component: 'CommonDifferenceQuestion'
    },
    {
      id: 5,
      type: 'inequality',
      question: 'x + 5 > 8 අසමානතාවය විසඳන්න.',
      component: 'InequalityQuestion'
    },
    {
      id: 6,
      type: 'circle-chord',
      question: 'වෘත්තයක දිගම ජ්‍යා කුමක්ද?',
      component: 'CircleChordQuestion'
    },
    {
      id: 7,
      type: 'cylinder-volume',
      question: 'අර්ධ විෂ්කම්භය r සහ උස h සහිත සිලින්ඩරයක පරිමාව සඳහා සූත්‍රය කුමක්ද?',
      component: 'CylinderVolumeQuestion'
    },
    {
      id: 8,
      type: 'dice-probability',
      question: 'සාධාරණ හය පැත්තක දාදු කැටයක් පෙරළන විට \'3\' ලැබීමේ සම්භාවිතාව කුමක්ද?',
      component: 'DiceProbabilityQuestion'
    },
    {
      id: 9,
      type: 'semicircle-angle',
      question: 'අර්ධ වෘත්තයක කෝණය _____ අංශයි.',
      component: 'SemicircleAngleQuestion'
    },
    {
      id: 10,
      type: 'distance-formula',
      question: 'හිස් ස්ථානය පුරවන්න: දුර = ශීඝ්‍රතාව × _______',
      component: 'DistanceFormulaQuestion'
    },
    {
      id: 11,
      type: 'sequence-pattern',
      question: '2, 6, 10, 14, ... - මෙම අනුක්‍රමයේ ඊළඟ සංඛ්‍යාව කුමක්ද?',
      component: 'SequencePatternQuestion'
    }
  ];

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitPaper = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      // All questions are interactive now
      const answer = answers[q.id];
      if (answer === true) {
        correct++;
      }
    });
    return correct;
  };

  const currentQ = questions[currentQuestion - 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 sm:py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
            <div className="mb-4 sm:mb-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
                ගණිත ප්‍රශ්න පත්‍රය
              </h1>
              <p className="text-sm sm:text-base text-gray-600">
                ප්‍රශ්න සංඛ්‍යාව: {questions.length} | අන්තර්ක්‍රියාකාරී ප්‍රශ්න
              </p>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>ප්‍රගතිය</span>
              <span>{currentQuestion} / {questions.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentQuestion / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {!showResults ? (
          <>
            {/* Question Navigation */}
            <div className="bg-white rounded-xl shadow-lg p-3 sm:p-4 mb-4 sm:mb-6">
              <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-11 gap-2">
                {questions.map((q, index) => (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestion(index + 1)}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-200 ${
                      currentQuestion === index + 1
                        ? 'bg-blue-600 text-white shadow-lg'
                        : answers[q.id]
                        ? 'bg-green-100 text-green-800 border-2 border-green-300'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Current Question */}
            <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 mb-4 sm:mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center mb-4 sm:mb-6">
                <div className="bg-blue-100 text-blue-800 px-3 py-2 sm:px-4 rounded-full font-semibold mb-2 sm:mb-0 sm:mr-4 text-sm sm:text-base">
                  ප්‍රශ්නය {currentQuestion}
                </div>
                <div className="text-sm text-gray-500">
                  {currentQ.type === 'logarithm' ? 'ඇදගෙන දමන ප්‍රශ්නය' :
                   currentQ.type === 'speed' ? 'අන්තර්ක්‍රියාකාරී ශීඝ්‍රතා ප්‍රශ්නය' :
                   currentQ.type === 'balance' ? 'අන්තර්ක්‍රියාකාරී සමතුලිත පරිමාණ ප්‍රශ්නය' :
                   currentQ.type === 'common-difference' ? 'අන්තර්ක්‍රියාකාරී සංඛ්‍යා රේඛා ප්‍රශ්නය' :
                   currentQ.type === 'inequality' ? 'අන්තර්ක්‍රියාකාරී අසමානතා ප්‍රශ්නය' :
                   currentQ.type === 'circle-chord' ? 'අන්තර්ක්‍රියාකාරී වෘත්ත ප්‍රශ්නය' :
                   currentQ.type === 'cylinder-volume' ? 'අන්තර්ක්‍රියාකාරී සිලින්ඩර් ප්‍රශ්නය' :
                   currentQ.type === 'dice-probability' ? 'අන්තර්ක්‍රියාකාරී සම්භාවිතා ප්‍රශ්නය' :
                   currentQ.type === 'semicircle-angle' ? 'අන්තර්ක්‍රියාකාරී අර්ධ වෘත්ත ප්‍රශ්නය' :
                   currentQ.type === 'distance-formula' ? 'අන්තර්ක්‍රියාකාරී සූත්‍ර සාදන ප්‍රශ්නය' :
                   currentQ.type === 'sequence-pattern' ? 'අන්තර්ක්‍රියාකාරී රටා ප්‍රශ්නය' :
                   currentQ.type === 'multiple-choice' ? 'බහුවරණ ප්‍රශ්නය' : 'පිරවුම් ප්‍රශ්නය'}
                </div>
              </div>

              {currentQ.type === 'logarithm' ? (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
                    {currentQ.question}
                  </h2>
                  <LogarithmQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'speed' ? (
                <div>
                  <SpeedQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'balance' ? (
                <div>
                  <BalanceScaleQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'common-difference' ? (
                <div>
                  <CommonDifferenceQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'inequality' ? (
                <div>
                  <InequalityQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'circle-chord' ? (
                <div>
                  <CircleChordQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'cylinder-volume' ? (
                <div>
                  <CylinderVolumeQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'dice-probability' ? (
                <div>
                  <DiceProbabilityQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'semicircle-angle' ? (
                <div>
                  <SemicircleAngleQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'distance-formula' ? (
                <div>
                  <DistanceFormulaQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : currentQ.type === 'sequence-pattern' ? (
                <div>
                  <SequencePatternQuestion
                    onAnswer={(isCorrect) => {
                      if (isCorrect) {
                        handleAnswer(currentQ.id, true);
                      }
                    }}
                    answered={!!answers[currentQ.id]}
                  />
                </div>
              ) : (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                    {currentQ.question}
                  </h2>
                  
                  {currentQ.type === 'multiple-choice' ? (
                    <div className="space-y-3">
                      {currentQ.options.map((option, index) => (
                        <label
                          key={index}
                          className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                            answers[currentQ.id] === option
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`question-${currentQ.id}`}
                            value={option}
                            checked={answers[currentQ.id] === option}
                            onChange={(e) => handleAnswer(currentQ.id, e.target.value)}
                            className="mr-4 w-5 h-5 text-blue-600"
                          />
                          <span className="text-lg">{option}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center space-x-4">
                      <input
                        type="text"
                        value={answers[currentQ.id] || ''}
                        onChange={(e) => handleAnswer(currentQ.id, e.target.value)}
                        className="w-32 h-12 text-xl font-semibold text-center border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none"
                        placeholder="පිළිතුර"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
              <button
                onClick={prevQuestion}
                disabled={currentQuestion === 1}
                className="w-full sm:w-auto flex items-center justify-center px-4 sm:px-6 py-3 bg-gray-500 text-white rounded-xl font-semibold hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm sm:text-base"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                පෙර ප්‍රශ්නය
              </button>

              <div className="w-full sm:w-auto flex space-x-4">
                {currentQuestion === questions.length ? (
                  <button
                    onClick={submitPaper}
                    className="w-full sm:w-auto px-4 sm:px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all duration-200 text-sm sm:text-base"
                  >
                    ප්‍රශ්න පත්‍රය ඉදිරිපත් කරන්න
                  </button>
                ) : (
                  <button
                    onClick={nextQuestion}
                    className="w-full sm:w-auto flex items-center justify-center px-4 sm:px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 text-sm sm:text-base"
                  >
                    ඊළඟ ප්‍රශ්නය
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          /* Results Section */
          <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">ප්‍රතිඵල</h2>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-600 mb-2">
                {calculateScore()} / {questions.length}
              </div>
              <p className="text-lg sm:text-xl text-gray-600">
                ඔබගේ ලකුණු: {Math.round((calculateScore() / questions.length) * 100)}%
              </p>
            </div>

            {/* Detailed Results */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
              {questions.map((q) => {
                let isCorrect = false;
                // All questions are interactive now
                isCorrect = answers[q.id] === true;

                return (
                  <div
                    key={q.id}
                    className={`p-3 sm:p-4 rounded-xl border-2 ${
                      isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                      <span className="font-semibold text-sm sm:text-base">ප්‍රශ්නය {q.id}</span>
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold self-start sm:self-auto ${
                        isCorrect ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                      }`}>
                        {isCorrect ? 'නිවැරදි' : 'වැරදි'}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-2 text-xs sm:text-sm line-clamp-2">{q.question}</p>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-6 sm:mt-8">
              <button
                onClick={() => window.location.reload()}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 text-sm sm:text-base"
              >
                නැවත ආරම්භ කරන්න
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionPaper;
