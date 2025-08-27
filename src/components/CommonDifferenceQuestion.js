import React, { useState } from 'react';

const CommonDifferenceQuestion = ({ onAnswer, answered }) => {
  const [revealedJumps, setRevealedJumps] = useState([]);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedbackState, setFeedbackState] = useState('idle');
  const [showCalculation, setShowCalculation] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  const sequence = [5, 8, 11, 14];
  const correctAnswer = 3;

  const handleJumpClick = (jumpIndex) => {
    if (revealedJumps.includes(jumpIndex)) return;

    const from = sequence[jumpIndex];
    const to = sequence[jumpIndex + 1];
    const difference = to - from;

    // Show calculation animation
    setShowCalculation({ from, to, difference, jumpIndex });

    setTimeout(() => {
      setRevealedJumps([...revealedJumps, jumpIndex]);
      setUserAnswer(difference.toString());
      setShowCalculation(null);
      
      if (jumpIndex === 0) {
        setCurrentStep(1);
      } else if (jumpIndex === 1) {
        setCurrentStep(2);
      }
    }, 2000);
  };

  const checkAnswer = () => {
    if (parseInt(userAnswer) === correctAnswer) {
      setFeedbackState('correct');
      onAnswer(true);
      // Show all jumps
      setRevealedJumps([0, 1, 2]);
    } else {
      setFeedbackState('incorrect');
      setTimeout(() => setFeedbackState('idle'), 2000);
    }
  };

  const resetQuestion = () => {
    setRevealedJumps([]);
    setUserAnswer('');
    setFeedbackState('idle');
    setShowCalculation(null);
    setCurrentStep(0);
  };

  const getStepMessage = () => {
    switch (currentStep) {
      case 0:
        return "සංඛ්‍යා අතර ඇති පරතරය සොයා ගැනීමට සංඛ්‍යා අතර ඇති ඉඩ ක්ලික් කරන්න.";
      case 1:
        return "හොඳයි! දැන් 8 සහ 11 අතර ඇති පරතරය පරීක්ෂා කරන්න.";
      case 2:
        return "පරතරය නැවතත් 3! සියලු පරතර සමාන බව පෙනේ.";
      default:
        return "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          5, 8, 11, 14, ... යන සමාන්තර ශ්‍රේඪියේ පොදු අන්තරය කුමක්ද?
        </h2>
        <p className="text-lg text-gray-600">
          {getStepMessage()}
        </p>
      </div>

      {/* Number Line */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <div className="flex justify-center mb-8">
          <svg width="600" height="200" className="border rounded-lg">
            {/* Number line */}
            <line x1="50" y1="100" x2="550" y2="100" stroke="#374151" strokeWidth="3"/>
            
            {/* Numbers and tick marks */}
            {sequence.map((num, index) => {
              const x = 100 + index * 120;
              return (
                <g key={num}>
                  {/* Tick mark */}
                  <line x1={x} y1="90" x2={x} y2="110" stroke="#374151" strokeWidth="3"/>
                  
                  {/* Number */}
                  <text x={x} y="130" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#374151">
                    {num}
                  </text>
                  
                  {/* Circle around number */}
                  <circle cx={x} cy="100" r="20" fill="#3b82f6" fillOpacity="0.2" stroke="#3b82f6" strokeWidth="2"/>
                </g>
              );
            })}

            {/* Jump arrows and clickable areas */}
            {sequence.slice(0, -1).map((num, index) => {
              const startX = 100 + index * 120;
              const endX = 100 + (index + 1) * 120;
              const midX = (startX + endX) / 2;
              const isRevealed = revealedJumps.includes(index);

              return (
                <g key={`jump-${index}`}>
                  {/* Clickable area */}
                  <rect
                    x={startX + 25}
                    y="60"
                    width="70"
                    height="80"
                    fill="transparent"
                    className="cursor-pointer hover:fill-blue-100 hover:fill-opacity-30"
                    onClick={() => handleJumpClick(index)}
                  />
                  
                  {/* Arrow (shown after click) */}
                  {isRevealed && (
                    <>
                      <path
                        d={`M ${startX + 25} 70 Q ${midX} 50 ${endX - 25} 70`}
                        stroke="#10b981"
                        strokeWidth="3"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                        className="animate-pulse"
                      />
                      <text x={midX} y="45" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#10b981">
                        +3
                      </text>
                    </>
                  )}
                  
                  {/* Hover hint */}
                  {!isRevealed && (
                    <text x={midX} y="75" textAnchor="middle" fontSize="12" fill="#6b7280" className="opacity-50">
                      ක්ලික් කරන්න
                    </text>
                  )}
                </g>
              );
            })}

            {/* Arrow marker definition */}
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Answer Input */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-4">
            <span className="text-lg font-semibold text-gray-700">
              එක් සංඛ්‍යාවේ සිට ඊළඟ සංඛ්‍යාවට පනින්නේ:
            </span>
            <div className={`w-16 h-12 border-3 rounded-lg flex items-center justify-center transition-all duration-300 ${
              feedbackState === 'correct' ? 'border-green-500 bg-green-50' :
              feedbackState === 'incorrect' ? 'border-red-500 bg-red-50 animate-shake' :
              'border-gray-400 bg-white'
            }`}>
              <span className="text-xl font-bold text-gray-800">{userAnswer || '?'}</span>
            </div>
            
            {userAnswer && (
              <button
                onClick={checkAnswer}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300"
              >
                පිළිතුර පරීක්ෂා කරන්න
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Calculation Animation */}
      {showCalculation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 shadow-2xl animate-fade-in">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-800 mb-4">ගණනය කරමු:</h3>
              <div className="flex items-center justify-center space-x-4 text-2xl font-bold">
                <span className="text-blue-600 animate-slide-in-left">{showCalculation.to}</span>
                <span className="text-gray-600">-</span>
                <span className="text-blue-600 animate-slide-in-right">{showCalculation.from}</span>
                <span className="text-gray-600">=</span>
                <span className="text-green-600 animate-bounce">{showCalculation.difference}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4 mb-8">
        <button
          onClick={resetQuestion}
          className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-gray-600 hover:to-gray-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
        >
          නැවත ආරම්භ කරන්න
        </button>
      </div>

      {/* Success Message */}
      {feedbackState === 'correct' && (
        <div className="text-center p-6 rounded-2xl shadow-lg mb-8 bg-green-50 border-2 border-green-200">
          <div className="flex justify-center mb-4">
            <svg className="w-16 h-16 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2 text-green-800">
            හරි!
          </h3>
          <p className="text-lg text-green-700 mb-2">
            පොදු අන්තරය 3 වේ!
          </p>
          <p className="text-base text-green-600">
            සෑම සංඛ්‍යාවක් අතරම ඇති පරතරය සමාන බැවින් මෙය සමාන්තර ශ්‍රේඪියකි.
          </p>
        </div>
      )}

      {/* Error Message */}
      {feedbackState === 'incorrect' && (
        <div className="text-center p-6 rounded-2xl shadow-lg mb-8 bg-red-50 border-2 border-red-200">
          <div className="flex justify-center mb-4">
            <svg className="w-16 h-16 text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2 text-red-800">
            වැරදියි. නැවත උත්සාහ කරන්න.
          </h3>
          <p className="text-lg text-red-700">
            සංඛ්‍යා රේඛාවේ පරතර ක්ලික් කර ගණනය බලන්න.
          </p>
        </div>
      )}
    </div>
  );
};

export default CommonDifferenceQuestion;
