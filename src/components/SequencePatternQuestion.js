import React, { useState } from 'react';

const SequencePatternQuestion = ({ onAnswer, answered }) => {
  const [revealedJumps, setRevealedJumps] = useState([false, false, false]);
  const [nextTerm, setNextTerm] = useState(null);
  const [showCalculation, setShowCalculation] = useState(false);
  const [feedbackState, setFeedbackState] = useState('idle');

  const sequence = [2, 6, 10, 14];
  const differences = [4, 4, 4];

  const handleJumpClick = (jumpIndex) => {
    if (revealedJumps[jumpIndex]) return;

    const newRevealed = [...revealedJumps];
    newRevealed[jumpIndex] = true;
    setRevealedJumps(newRevealed);

    // Check if all jumps are revealed
    if (newRevealed.every(jump => jump)) {
      setTimeout(() => {
        // Show message about the pattern
        setFeedbackState('pattern-found');
      }, 1000);
    }
  };

  const handleFinalNumberClick = () => {
    if (!revealedJumps.every(jump => jump)) return;

    setShowCalculation(true);
    
    setTimeout(() => {
      setNextTerm(18);
      setFeedbackState('correct');
      onAnswer(true);
    }, 2000);
  };

  const resetQuestion = () => {
    setRevealedJumps([false, false, false]);
    setNextTerm(null);
    setShowCalculation(false);
    setFeedbackState('idle');
  };

  const getInstruction = () => {
    if (feedbackState === 'pattern-found') {
      return "දැන් මෙම නීතිය යොදා ගෙන ඊළඟ සංඛ්‍යාව සොයන්න!";
    } else if (revealedJumps.some(jump => jump)) {
      return "අනෙක් අවකාශයන්ද ක්ලික් කර රටාව සම්පූර්ණ කරන්න.";
    } else {
      return "රටාව සොයා ගැනීමට සංඛ්‍යා අතර ඇති අවකාශයන් ක්ලික් කරන්න.";
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          2, 6, 10, 14, ... - මෙම අනුක්‍රමයේ ඊළඟ සංඛ්‍යාව කුමක්ද?
        </h2>
        <p className="text-lg text-gray-600">
          {getInstruction()}
        </p>
      </div>

      {/* Sequence Visualization */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <div className="flex items-center justify-center space-x-8 mb-8">
          {sequence.map((num, index) => (
            <React.Fragment key={index}>
              {/* Number Block */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-100 border-3 border-blue-500 rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-800">{num}</span>
                </div>
              </div>

              {/* Jump/Gap between numbers */}
              {index < sequence.length - 1 && (
                <div className="flex flex-col items-center">
                  {/* Clickable gap */}
                  <div
                    onClick={() => handleJumpClick(index)}
                    className={`w-20 h-8 border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer transition-all duration-300 ${
                      revealedJumps[index] 
                        ? 'border-green-500 bg-green-50' 
                        : 'border-gray-400 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'
                    }`}
                  >
                    {revealedJumps[index] ? (
                      <span className="text-lg font-bold text-green-600 animate-bounce">+{differences[index]}</span>
                    ) : (
                      <span className="text-gray-400">---</span>
                    )}
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}

          {/* Final gap and next term */}
          <div className="flex flex-col items-center">
            <div
              onClick={handleFinalNumberClick}
              className={`w-20 h-8 border-2 border-dashed rounded-lg flex items-center justify-center transition-all duration-300 ${
                revealedJumps.every(jump => jump)
                  ? 'border-green-500 bg-green-50 cursor-pointer hover:bg-green-100'
                  : 'border-gray-400 bg-gray-50 cursor-not-allowed'
              }`}
            >
              {showCalculation ? (
                <span className="text-lg font-bold text-green-600 animate-bounce">+4</span>
              ) : revealedJumps.every(jump => jump) ? (
                <span className="text-gray-600">---</span>
              ) : (
                <span className="text-gray-400">---</span>
              )}
            </div>
          </div>

          {/* Next term box */}
          <div className="flex flex-col items-center">
            <div
              onClick={handleFinalNumberClick}
              className={`w-16 h-16 border-3 rounded-xl flex items-center justify-center transition-all duration-300 ${
                nextTerm 
                  ? 'bg-green-100 border-green-500' 
                  : revealedJumps.every(jump => jump)
                  ? 'bg-yellow-100 border-yellow-500 cursor-pointer hover:bg-yellow-200'
                  : 'bg-gray-100 border-gray-400 cursor-not-allowed'
              }`}
            >
              <span className={`text-2xl font-bold ${
                nextTerm ? 'text-green-800' : 'text-gray-500'
              }`}>
                {nextTerm || '?'}
              </span>
            </div>
          </div>
        </div>

        {/* Calculation Animation */}
        {showCalculation && (
          <div className="text-center mb-6">
            <div className="inline-flex items-center space-x-4 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-xl animate-fade-in">
              <span className="text-xl font-bold text-gray-700">14</span>
              <span className="text-xl text-gray-600">+</span>
              <span className="text-xl font-bold text-green-600">4</span>
              <span className="text-xl text-gray-600">=</span>
              <span className="text-xl font-bold text-blue-600 animate-bounce">18</span>
            </div>
          </div>
        )}

        {/* Pattern Message */}
        {feedbackState === 'pattern-found' && (
          <div className="text-center p-4 bg-blue-50 border-2 border-blue-200 rounded-xl mb-4">
            <p className="text-lg font-semibold text-blue-800">
              පෙනෙන්නේ නීතිය සෑම වතාවකම 4 එකතු කිරීමයි!
            </p>
          </div>
        )}
      </div>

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
            නියමයි!
          </h3>
          <p className="text-lg text-green-700 mb-2">
            ඊළඟ පදය 18 වේ.
          </p>
          <div className="bg-white p-4 rounded-xl border-2 border-green-300 mt-4">
            <div className="flex items-center justify-center space-x-4 text-lg font-bold">
              <span className="text-blue-600">2</span>
              <span className="text-green-600">--(+4)--&gt;</span>
              <span className="text-blue-600">6</span>
              <span className="text-green-600">--(+4)--&gt;</span>
              <span className="text-blue-600">10</span>
              <span className="text-green-600">--(+4)--&gt;</span>
              <span className="text-blue-600">14</span>
              <span className="text-green-600">--(+4)--&gt;</span>
              <span className="text-blue-600">18</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SequencePatternQuestion;
