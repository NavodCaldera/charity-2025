import React, { useState } from 'react';

const CylinderVolumeQuestion = ({ onAnswer, answered }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [baseSelected, setBaseSelected] = useState(false);
  const [cylinderHeight, setCylinderHeight] = useState(0);
  const [showFormula, setShowFormula] = useState(false);
  const [finalAnswer, setFinalAnswer] = useState('');
  const [feedbackState, setFeedbackState] = useState('idle');

  // Available shapes for the base
  const shapes = [
    { id: 'circle', name: 'වෘත්තය', formula: 'πr²', correct: true },
    { id: 'square', name: 'චතුරස්‍රය', formula: 's²', correct: false },
    { id: 'rectangle', name: 'සෘජුකෝණාස්‍රය', formula: 'lw', correct: false }
  ];

  const handleShapeSelect = (shape) => {
    if (shape.correct) {
      setBaseSelected(true);
      setTimeout(() => setCurrentStep(2), 1000);
    } else {
      // Shake animation for wrong shape
      const element = document.getElementById(`shape-${shape.id}`);
      if (element) {
        element.classList.add('animate-shake');
        setTimeout(() => element.classList.remove('animate-shake'), 500);
      }
    }
  };

  const handleHeightDrag = (e) => {
    if (!baseSelected) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const maxHeight = 200;
    const newHeight = Math.max(0, Math.min(maxHeight, maxHeight - y));
    
    setCylinderHeight(newHeight);
    
    if (newHeight > 150) {
      setShowFormula(true);
      setCurrentStep(3);
    }
  };

  const handleFormulaSubmit = () => {
    if (finalAnswer.toLowerCase().includes('πr²h') || finalAnswer.toLowerCase().includes('πr2h')) {
      setFeedbackState('correct');
      onAnswer(true);
    } else {
      setFeedbackState('incorrect');
      setTimeout(() => setFeedbackState('idle'), 2000);
    }
  };

  const resetQuestion = () => {
    setCurrentStep(1);
    setBaseSelected(false);
    setCylinderHeight(0);
    setShowFormula(false);
    setFinalAnswer('');
    setFeedbackState('idle');
  };

  const getStepInstruction = () => {
    switch (currentStep) {
      case 1:
        return "මුලින්ම, සිලින්ඩරය සාදමු. එහි පාදයේ හැඩය කුමක්ද?";
      case 2:
        return "හොඳයි! දැන් උස ඇදගෙන සිලින්ඩරය සාදන්න.";
      case 3:
        return "සිලින්ඩරයේ පරිමාව සඳහා සූත්‍රය ලියන්න:";
      default:
        return "";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4">
      {/* Question Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
          අර්ධ විෂ්කම්භය r සහ උස h සහිත සිලින්ඩරයක පරිමාව සඳහා සූත්‍රය කුමක්ද?
        </h2>
        <p className="text-base sm:text-lg text-gray-600">
          {getStepInstruction()}
        </p>
      </div>

      {/* Interactive Workspace */}
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 mb-4 sm:mb-6">
        <div className="flex justify-center items-end mb-6 sm:mb-8" style={{ height: '250px', minHeight: '200px' }}>
          {/* Base Circle */}
          {baseSelected && (
            <div className="relative">
              {/* 2D Circle Base */}
              <div className="w-24 h-24 border-4 border-blue-500 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-sm font-bold text-blue-800">πr²</span>
              </div>
              
              {/* Cylinder Body */}
              {cylinderHeight > 0 && (
                <div 
                  className="absolute bottom-0 left-0 w-24 bg-gradient-to-t from-blue-200 to-blue-300 border-l-4 border-r-4 border-blue-500"
                  style={{ height: `${cylinderHeight}px` }}
                >
                  {/* Height indicator */}
                  <div className="absolute -right-8 top-0 h-full flex items-center">
                    <div className="w-6 h-full border-l-2 border-gray-600 relative">
                      <span className="absolute -right-4 top-1/2 transform -translate-y-1/2 text-sm font-bold text-gray-700">h</span>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Top Circle (3D effect) */}
              {cylinderHeight > 50 && (
                <div 
                  className="absolute left-0 w-24 h-6 border-4 border-blue-500 rounded-full bg-blue-200"
                  style={{ bottom: `${cylinderHeight}px` }}
                ></div>
              )}
              
              {/* Draggable Height Handle */}
              {currentStep === 2 && (
                <div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-yellow-400 border-2 border-yellow-600 rounded-full cursor-grab flex items-center justify-center"
                  onMouseMove={handleHeightDrag}
                  onMouseDown={(e) => e.currentTarget.addEventListener('mousemove', handleHeightDrag)}
                  onMouseUp={(e) => e.currentTarget.removeEventListener('mousemove', handleHeightDrag)}
                >
                  ↕
                </div>
              )}
            </div>
          )}
          
          {/* Placeholder for base selection */}
          {!baseSelected && (
            <div className="w-32 h-32 border-4 border-dashed border-gray-400 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">පාදය මෙහි දමන්න</span>
            </div>
          )}
        </div>

        {/* Formula Building Area */}
        {showFormula && (
          <div className="text-center mb-6">
            <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
              <h4 className="text-lg font-semibold text-gray-700 mb-4">සූත්‍රය සාදමු:</h4>
              <div className="space-y-2 text-lg">
                <div>පරිමාව = (පාදයේ ප්‍රදේශය) × (උස)</div>
                <div>පරිමාව = (πr²) × (h)</div>
                <div className="text-xl font-bold text-blue-600">V = πr²h</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Shape Palette */}
      {currentStep === 1 && (
        <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 border-2 border-gray-200">
          <h4 className="text-center text-base sm:text-lg font-semibold text-gray-700 mb-3 sm:mb-4">
            හැඩ තෝරන්න:
          </h4>

          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            {shapes.map((shape) => (
              <div
                key={shape.id}
                id={`shape-${shape.id}`}
                onClick={() => handleShapeSelect(shape)}
                className="flex flex-col items-center p-4 bg-white border-2 border-gray-300 rounded-xl cursor-pointer transition-all duration-200 hover:border-blue-400 hover:scale-105 shadow-md hover:shadow-lg"
              >
                <div className="w-16 h-16 mb-2 flex items-center justify-center">
                  {shape.id === 'circle' && (
                    <div className="w-12 h-12 border-4 border-blue-500 rounded-full bg-blue-100"></div>
                  )}
                  {shape.id === 'square' && (
                    <div className="w-12 h-12 border-4 border-red-500 bg-red-100"></div>
                  )}
                  {shape.id === 'rectangle' && (
                    <div className="w-16 h-10 border-4 border-green-500 bg-green-100"></div>
                  )}
                </div>
                <span className="text-sm font-semibold text-gray-700">{shape.name}</span>
                <span className="text-xs text-gray-500">ප්‍රදේශය = {shape.formula}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Final Answer Input */}
      {currentStep === 3 && (
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h4 className="text-center text-lg font-semibold text-gray-700 mb-6">
            සිලින්ඩරයේ පරිමාව සඳහා සූත්‍රය:
          </h4>
          
          <div className="flex items-center justify-center space-x-4">
            <span className="text-xl font-semibold text-gray-700">V =</span>
            <input
              type="text"
              value={finalAnswer}
              onChange={(e) => setFinalAnswer(e.target.value)}
              placeholder="සූත්‍රය ලියන්න"
              className={`px-4 py-2 border-2 rounded-lg text-lg font-semibold text-center transition-all duration-300 ${
                feedbackState === 'correct' ? 'border-green-500 bg-green-50' :
                feedbackState === 'incorrect' ? 'border-red-500 bg-red-50 animate-shake' :
                'border-gray-300 focus:border-blue-500'
              }`}
            />
            <button
              onClick={handleFormulaSubmit}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300"
            >
              පරීක්ෂා කරන්න
            </button>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4 mb-6 sm:mb-8">
        <button
          onClick={resetQuestion}
          className="w-full sm:w-auto bg-gradient-to-r from-gray-500 to-gray-600 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold hover:from-gray-600 hover:to-gray-700 transform hover:scale-105 transition-all duration-300 shadow-lg text-sm sm:text-base"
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
            සිලින්ඩරයේ පරිමාව V = πr²h
          </p>
          <p className="text-base text-green-600">
            පාදයේ ප්‍රදේශය (πr²) උස (h) න් ගුණ කළ විටයි.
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
            ඉඟිය: පාදයේ ප්‍රදේශය (πr²) උස (h) න් ගුණ කරන්න.
          </p>
        </div>
      )}
    </div>
  );
};

export default CylinderVolumeQuestion;
