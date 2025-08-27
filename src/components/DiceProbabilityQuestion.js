import React, { useState } from 'react';

const DiceProbabilityQuestion = ({ onAnswer, answered }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [rolledOutcomes, setRolledOutcomes] = useState([]);
  const [currentRoll, setCurrentRoll] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [favorableSelected, setFavorableSelected] = useState(false);
  const [numerator, setNumerator] = useState('');
  const [denominator, setDenominator] = useState('');
  const [feedbackState, setFeedbackState] = useState('idle');

  const allOutcomes = [1, 2, 3, 4, 5, 6];

  const rollDice = () => {
    if (isRolling || rolledOutcomes.length === 6) return;

    setIsRolling(true);
    
    // Simulate rolling animation
    let rollCount = 0;
    const rollInterval = setInterval(() => {
      setCurrentRoll(Math.floor(Math.random() * 6) + 1);
      rollCount++;
      
      if (rollCount > 10) {
        clearInterval(rollInterval);
        
        // Get final result
        const availableOutcomes = allOutcomes.filter(num => !rolledOutcomes.includes(num));
        if (availableOutcomes.length > 0) {
          const finalRoll = availableOutcomes[Math.floor(Math.random() * availableOutcomes.length)];
          setCurrentRoll(finalRoll);
          setRolledOutcomes([...rolledOutcomes, finalRoll]);
          
          if (rolledOutcomes.length + 1 === 6) {
            setTimeout(() => setCurrentStep(2), 1000);
          }
        }
        
        setIsRolling(false);
      }
    }, 100);
  };

  const selectFavorableOutcome = (outcome) => {
    if (outcome === 3) {
      setFavorableSelected(true);
      setCurrentStep(3);
    }
  };

  const handleFormulaSubmit = () => {
    if (numerator === '1' && denominator === '6') {
      setFeedbackState('correct');
      onAnswer(true);
    } else {
      setFeedbackState('incorrect');
      setTimeout(() => setFeedbackState('idle'), 2000);
    }
  };

  const resetQuestion = () => {
    setCurrentStep(1);
    setRolledOutcomes([]);
    setCurrentRoll(null);
    setIsRolling(false);
    setFavorableSelected(false);
    setNumerator('');
    setDenominator('');
    setFeedbackState('idle');
  };

  const getStepInstruction = () => {
    switch (currentStep) {
      case 1:
        return `සම්භාවිතාව සොයා ගැනීමට, මුලින්ම සියලු හැකි ප්‍රතිඵල සොයමු. දාදු කැටය ක්ලික් කරන්න! (${rolledOutcomes.length}/6)`;
      case 2:
        return "හොඳයි! ඔබ සියලු ප්‍රතිඵල 6ක් සොයා ගත්තා. දැන් අපට අවශ්‍ය ප්‍රතිඵලය '3' ක්ලික් කරන්න.";
      case 3:
        return "දැන් සම්භාවිතා සූත්‍රය සාදන්න!";
      default:
        return "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          සාධාරණ හය පැත්තක දාදු කැටයක් පෙරළන විට '3' ලැබීමේ සම්භාවිතාව කුමක්ද?
        </h2>
        <p className="text-lg text-gray-600">
          {getStepInstruction()}
        </p>
      </div>

      {/* Interactive Area */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Dice Area */}
          <div className="flex flex-col items-center">
            <h4 className="text-lg font-semibold text-gray-700 mb-4">දාදු කැටය</h4>
            
            <div
              onClick={rollDice}
              className={`w-24 h-24 bg-white border-4 border-gray-800 rounded-lg flex items-center justify-center text-4xl font-bold cursor-pointer transition-all duration-200 ${
                isRolling ? 'animate-bounce' : 'hover:scale-110'
              }`}
            >
              {currentRoll || '?'}
            </div>
            
            {currentStep === 1 && (
              <p className="text-sm text-gray-500 mt-2 text-center">
                ක්ලික් කර දාදු කැටය පෙරළන්න
              </p>
            )}
          </div>

          {/* Outcomes Area */}
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold text-gray-700 mb-4">ප්‍රතිඵල</h4>
            
            <div className="grid grid-cols-3 gap-3 mb-4">
              {allOutcomes.map((outcome) => {
                const isRolled = rolledOutcomes.includes(outcome);
                const isFavorable = favorableSelected && outcome === 3;
                
                return (
                  <div
                    key={outcome}
                    onClick={() => currentStep === 2 && selectFavorableOutcome(outcome)}
                    className={`w-16 h-16 border-2 rounded-lg flex items-center justify-center text-xl font-bold transition-all duration-300 ${
                      isFavorable 
                        ? 'border-green-500 bg-green-100 text-green-800 animate-pulse'
                        : isRolled 
                        ? 'border-blue-500 bg-blue-100 text-blue-800 cursor-pointer hover:scale-110'
                        : 'border-gray-300 bg-gray-100 text-gray-400'
                    }`}
                  >
                    {isRolled ? outcome : '?'}
                  </div>
                );
              })}
            </div>

            {/* Favorable vs Total */}
            {favorableSelected && (
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-green-50 border-2 border-green-200 rounded-lg">
                  <span className="font-semibold text-green-800">අනුකූල ප්‍රතිඵල සංඛ්‍යාව:</span>
                  <span className="text-xl font-bold text-green-800">1</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 border-2 border-blue-200 rounded-lg">
                  <span className="font-semibold text-blue-800">සම්පූර්ණ ප්‍රතිඵල සංඛ්‍යාව:</span>
                  <span className="text-xl font-bold text-blue-800">6</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Formula Building */}
      {currentStep === 3 && (
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h4 className="text-center text-lg font-semibold text-gray-700 mb-6">
            සම්භාවිතා සූත්‍රය සාදන්න:
          </h4>
          
          <div className="flex items-center justify-center space-x-4 mb-6">
            <span className="text-xl font-semibold text-gray-700">සම්භාවිතාව =</span>
            
            <div className="flex flex-col items-center">
              <input
                type="text"
                value={numerator}
                onChange={(e) => setNumerator(e.target.value)}
                placeholder="?"
                className="w-16 h-12 border-2 border-gray-300 rounded-lg text-center text-lg font-bold focus:border-blue-500"
              />
              <div className="w-20 h-0.5 bg-gray-800 my-1"></div>
              <input
                type="text"
                value={denominator}
                onChange={(e) => setDenominator(e.target.value)}
                placeholder="?"
                className="w-16 h-12 border-2 border-gray-300 rounded-lg text-center text-lg font-bold focus:border-blue-500"
              />
            </div>
            
            <button
              onClick={handleFormulaSubmit}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300"
            >
              පරීක්ෂා කරන්න
            </button>
          </div>

          <div className="text-center text-gray-600">
            <p>අනුකූල ප්‍රතිඵල සංඛ්‍යාව / සම්පූර්ණ ප්‍රතිඵල සංඛ්‍යාව</p>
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
            නිවැරදියි!
          </h3>
          <p className="text-lg text-green-700 mb-2">
            සම්භාවිතාව = 1/6
          </p>
          <p className="text-base text-green-600">
            '3' ලැබීමේ සම්භාවිතාව 1/6 වේ.
          </p>
        </div>
      )}

      {/* Error Message */}
      {feedbackState === 'incorrect' && (
        <div className="text-center p-6 rounded-2xl shadow-lg mb-8 bg-red-50 border-2 border-red-200 animate-shake">
          <div className="flex justify-center mb-4">
            <svg className="w-16 h-16 text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2 text-red-800">
            වැරදියි. නැවත උත්සාහ කරන්න.
          </h3>
          <p className="text-lg text-red-700">
            ඉඟිය: අනුකූල ප්‍රතිඵල 1ක් සහ සම්පූර්ණ ප්‍රතිඵල 6ක් ඇත.
          </p>
        </div>
      )}
    </div>
  );
};

export default DiceProbabilityQuestion;
