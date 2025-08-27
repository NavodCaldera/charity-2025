import React, { useState } from 'react';

const DistanceFormulaQuestion = ({ onAnswer, answered }) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [droppedItem, setDroppedItem] = useState(null);
  const [feedbackState, setFeedbackState] = useState('idle');
  const [showAnimation, setShowAnimation] = useState(true);

  // Available icons for dragging
  const icons = [
    { 
      id: 'time', 
      name: 'කාලය', 
      icon: '🕐', 
      description: 'Time',
      correct: true 
    },
    { 
      id: 'distance', 
      name: 'දුර', 
      icon: '📏', 
      description: 'Distance',
      correct: false 
    },
    { 
      id: 'speed', 
      name: 'ශීඝ්‍රතාව', 
      icon: '⚡', 
      description: 'Speed',
      correct: false 
    }
  ];

  // Drag handlers
  const handleDragStart = (e, icon) => {
    setDraggedItem(icon);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    
    if (!draggedItem) return;

    if (draggedItem.correct) {
      setDroppedItem(draggedItem);
      setFeedbackState('correct');
      onAnswer(true);
    } else {
      setFeedbackState('incorrect');
      // Shake animation for wrong answer
      setTimeout(() => setFeedbackState('idle'), 2000);
    }
    
    setDraggedItem(null);
  };

  const resetQuestion = () => {
    setDraggedItem(null);
    setDroppedItem(null);
    setFeedbackState('idle');
    setShowAnimation(true);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          හිස් ස්ථානය පුරවන්න: දුර = ශීඝ්‍රතාව × _______
        </h2>
        <p className="text-lg text-gray-600">
          දුර ගණනය කිරීමට, ශීඝ්‍රතාව කුමකින් ගුණ කළ යුතුද?
        </p>
      </div>

      {/* Animated Scene */}
      {showAnimation && (
        <div className="bg-gradient-to-b from-blue-100 to-green-100 rounded-2xl shadow-xl p-8 mb-6">
          <div className="relative h-32 overflow-hidden">
            {/* Road */}
            <div className="absolute bottom-0 w-full h-8 bg-gray-600 rounded-lg"></div>
            <div className="absolute bottom-2 w-full h-1 bg-yellow-400 rounded-full"></div>
            
            {/* Moving Car */}
            <div className="absolute bottom-8 animate-pulse">
              <div className="text-4xl animate-bounce">🚗</div>
            </div>
            
            {/* Distance Signpost */}
            <div className="absolute right-4 bottom-12 bg-white p-2 rounded-lg border-2 border-gray-400">
              <div className="text-sm font-bold text-gray-700">දුර</div>
              <div className="text-lg font-bold text-blue-600 animate-pulse">25 km</div>
            </div>
            
            {/* Speedometer */}
            <div className="absolute left-4 top-4 bg-white p-3 rounded-full border-2 border-gray-400">
              <div className="text-2xl">⚡</div>
              <div className="text-xs font-bold text-gray-700">50 km/h</div>
            </div>
            
            {/* Timer */}
            <div className="absolute right-4 top-4 bg-white p-3 rounded-full border-2 border-gray-400">
              <div className="text-2xl animate-pulse">🕐</div>
              <div className="text-xs font-bold text-gray-700">0.5 h</div>
            </div>
          </div>
        </div>
      )}

      {/* Formula Builder */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-gray-700 mb-6">සූත්‍රය සම්පූර්ණ කරන්න:</h3>
          
          <div className="flex items-center justify-center space-x-4 text-2xl font-bold">
            <span className="text-blue-600">දුර</span>
            <span className="text-gray-600">=</span>
            <span className="text-green-600">ශීඝ්‍රතාව</span>
            <span className="text-gray-600">×</span>
            
            {/* Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className={`w-32 h-16 border-4 border-dashed rounded-xl flex items-center justify-center transition-all duration-300 ${
                droppedItem 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-400 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'
              }`}
            >
              {droppedItem ? (
                <div className="text-center">
                  <div className="text-2xl mb-1">{droppedItem.icon}</div>
                  <div className="text-sm font-semibold text-green-800">{droppedItem.name}</div>
                </div>
              ) : (
                <span className="text-gray-500 text-lg">?</span>
              )}
            </div>
          </div>
        </div>

        {/* Draggable Icons */}
        <div className="flex justify-center gap-6">
          {icons.map((icon) => (
            <div
              key={icon.id}
              draggable={!droppedItem}
              onDragStart={(e) => handleDragStart(e, icon)}
              className={`flex flex-col items-center p-4 bg-white border-3 border-gray-300 rounded-xl cursor-move transition-all duration-200 shadow-md ${
                !droppedItem ? 'hover:border-blue-400 hover:scale-105 hover:shadow-lg' : 'opacity-50 cursor-not-allowed'
              } ${
                feedbackState === 'incorrect' && draggedItem?.id === icon.id ? 'animate-shake' : ''
              }`}
            >
              <div className="text-4xl mb-2">{icon.icon}</div>
              <div className="text-sm font-semibold text-gray-700">{icon.name}</div>
              <div className="text-xs text-gray-500">{icon.description}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <p className="text-gray-600">
            නිවැරදි අයිකනය හිස් ස්ථානයට ඇදගෙන දමන්න
          </p>
        </div>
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
            හරි!
          </h3>
          <p className="text-lg text-green-700 mb-2">
            දුර = ශීඝ්‍රතාව × කාලය
          </p>
          <p className="text-base text-green-600">
            ඔබ වැඩි කාලයක් ගමන් කළහොත් (කාලය), ඔබ වැඩි දුරක් යනවා (දුර).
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
            මෝටර් රථයක් ගමන් කරන විට වෙනස් වන දෙයක් ගැන සිතන්න.
          </p>
        </div>
      )}
    </div>
  );
};

export default DistanceFormulaQuestion;
