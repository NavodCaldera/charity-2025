import React, { useState, useEffect } from 'react';

const SpeedQuestion = ({ onAnswer, answered }) => {
  const [slot1, setSlot1] = useState(null);
  const [operator, setOperator] = useState(null);
  const [slot2, setSlot2] = useState(null);
  const [result, setResult] = useState(null);
  const [feedback, setFeedback] = useState('idle'); // 'idle', 'correct', 'incorrect'
  const [draggedItem, setDraggedItem] = useState(null);
  const [showCheckButton, setShowCheckButton] = useState(false);

  // Available draggable items
  const draggableItems = [
    { id: 'distance', value: '100 km', type: 'number' },
    { id: 'time', value: '2 hr', type: 'number' },
    { id: 'add', value: '+', type: 'operator' },
    { id: 'subtract', value: '-', type: 'operator' },
    { id: 'multiply', value: '×', type: 'operator' },
    { id: 'divide', value: '÷', type: 'operator' }
  ];

  // Calculate result when all slots are filled
  useEffect(() => {
    if (slot1 && slot2 && operator) {
      let calculatedResult = null;
      const num1 = parseFloat(slot1.value);
      const num2 = parseFloat(slot2.value);
      
      switch (operator.value) {
        case '+':
          calculatedResult = num1 + num2;
          break;
        case '-':
          calculatedResult = num1 - num2;
          break;
        case '×':
          calculatedResult = num1 * num2;
          break;
        case '÷':
          calculatedResult = num1 / num2;
          break;
        default:
          calculatedResult = null;
      }
      
      if (calculatedResult !== null) {
        setResult(calculatedResult);
        setShowCheckButton(true);
      }
    } else {
      setResult(null);
      setShowCheckButton(false);
    }
  }, [slot1, slot2, operator]);

  // Drag handlers
  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, slotType) => {
    e.preventDefault();
    
    if (!draggedItem) return;

    // Check if the item type matches the slot type
    if (slotType === 'operator' && draggedItem.type !== 'operator') {
      // Shake animation for wrong type
      e.target.classList.add('animate-shake');
      setTimeout(() => e.target.classList.remove('animate-shake'), 500);
      return;
    }
    
    if (slotType !== 'operator' && draggedItem.type !== 'number') {
      // Shake animation for wrong type
      e.target.classList.add('animate-shake');
      setTimeout(() => e.target.classList.remove('animate-shake'), 500);
      return;
    }

    // Place the item in the correct slot
    if (slotType === 'slot1') {
      setSlot1(draggedItem);
    } else if (slotType === 'slot2') {
      setSlot2(draggedItem);
    } else if (slotType === 'operator') {
      setOperator(draggedItem);
    }

    setDraggedItem(null);
  };

  const checkAnswer = () => {
    // Correct answer: 100 ÷ 2 = 50
    const isCorrect = slot1?.id === 'distance' && operator?.id === 'divide' && slot2?.id === 'time';
    
    if (isCorrect) {
      setFeedback('correct');
      onAnswer(true);
    } else {
      setFeedback('incorrect');
      // Reset after animation
      setTimeout(() => {
        setSlot1(null);
        setSlot2(null);
        setOperator(null);
        setResult(null);
        setShowCheckButton(false);
        setFeedback('idle');
      }, 2000);
    }
  };

  const resetQuestion = () => {
    setSlot1(null);
    setSlot2(null);
    setOperator(null);
    setResult(null);
    setShowCheckButton(false);
    setFeedback('idle');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Problem Statement */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8 border-2 border-blue-200">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            මෝටර් රථයක් පැය 2කදී කිලෝමීටර් 100ක් ගමන් කරයි. එහි සාමාන්‍ය ශීඝ්‍රතාවය කුමක්ද?
          </h3>
          
          {/* Simple car animation */}
          <div className="flex items-center justify-center space-x-8 mb-4">
            <div className="text-center">
              <div className="w-4 h-4 bg-green-500 rounded-full mb-2"></div>
              <span className="text-sm font-semibold text-gray-600">ආරම්භය</span>
            </div>
            
            <div className="flex-1 relative">
              <div className="h-1 bg-gray-300 rounded-full"></div>
              <div className="absolute top-0 left-0 h-1 bg-blue-500 rounded-full animate-pulse" style={{width: '100%'}}></div>
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                <span className="text-xs bg-blue-100 px-2 py-1 rounded-full text-blue-800 font-semibold">100 km</span>
              </div>
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                <span className="text-xs bg-orange-100 px-2 py-1 rounded-full text-orange-800 font-semibold">2 hr</span>
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-4 h-4 bg-red-500 rounded-full mb-2"></div>
              <span className="text-sm font-semibold text-gray-600">අවසානය</span>
            </div>
          </div>
        </div>
      </div>

      {/* Equation Builder */}
      <div className={`bg-white rounded-2xl shadow-xl p-8 mb-6 transition-all duration-300 ${
        feedback === 'incorrect' ? 'animate-shake border-4 border-red-500' : 
        feedback === 'correct' ? 'border-4 border-green-500' : 'border-2 border-gray-200'
      }`}>
        <h4 className="text-lg font-semibold text-center text-gray-700 mb-6">
          සමීකරණය සාදන්න:
        </h4>
        
        <div className="flex items-center justify-center space-x-4 mb-8">
          <span className="text-xl font-bold text-gray-800">ශීඝ්‍රතාව =</span>
          
          {/* Slot 1 */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'slot1')}
            className={`w-24 h-16 border-3 border-dashed rounded-xl flex items-center justify-center transition-all duration-200 ${
              slot1 ? 'border-blue-400 bg-blue-50' : 'border-gray-400 bg-gray-50 hover:border-gray-500'
            }`}
          >
            {slot1 ? (
              <span className="text-sm font-semibold text-blue-800">{slot1.value}</span>
            ) : (
              <span className="text-xs text-gray-400">ස්ථානය 1</span>
            )}
          </div>

          {/* Operator Slot */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'operator')}
            className={`w-16 h-16 border-3 border-dashed rounded-full flex items-center justify-center transition-all duration-200 ${
              operator ? 'border-purple-400 bg-purple-50' : 'border-gray-400 bg-gray-50 hover:border-gray-500'
            }`}
          >
            {operator ? (
              <span className="text-xl font-bold text-purple-800">{operator.value}</span>
            ) : (
              <span className="text-xs text-gray-400">+−×÷</span>
            )}
          </div>

          {/* Slot 2 */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'slot2')}
            className={`w-24 h-16 border-3 border-dashed rounded-xl flex items-center justify-center transition-all duration-200 ${
              slot2 ? 'border-blue-400 bg-blue-50' : 'border-gray-400 bg-gray-50 hover:border-gray-500'
            }`}
          >
            {slot2 ? (
              <span className="text-sm font-semibold text-blue-800">{slot2.value}</span>
            ) : (
              <span className="text-xs text-gray-400">ස්ථානය 2</span>
            )}
          </div>

          {/* Result display */}
          {result !== null && (
            <>
              <span className="text-xl font-bold text-gray-800">=</span>
              <div className="w-24 h-16 border-3 border-green-400 bg-green-50 rounded-xl flex items-center justify-center">
                <span className="text-sm font-bold text-green-800">{result} km/h</span>
              </div>
            </>
          )}
        </div>

        {/* Check Answer Button */}
        {showCheckButton && (
          <div className="text-center">
            <button
              onClick={checkAnswer}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              පිළිතුර පරීක්ෂා කරන්න
            </button>
          </div>
        )}
      </div>

      {/* Draggable Items Palette */}
      <div className="bg-gray-50 rounded-2xl p-6 mb-6 border-2 border-gray-200">
        <h4 className="text-center text-lg font-semibold text-gray-700 mb-4">
          මෙම අංග ඇදගෙන ඉහත ස්ථානවලට දමන්න:
        </h4>
        
        <div className="flex flex-wrap justify-center gap-4">
          {draggableItems.map((item) => {
            // Check if item is already used
            const isUsed = (slot1?.id === item.id) || (slot2?.id === item.id) || (operator?.id === item.id);
            
            return (
              <div
                key={item.id}
                draggable={!isUsed}
                onDragStart={(e) => handleDragStart(e, item)}
                className={`px-4 py-3 rounded-xl border-2 font-semibold text-center cursor-move transition-all duration-200 ${
                  isUsed 
                    ? 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed opacity-50'
                    : item.type === 'number'
                    ? 'bg-blue-100 border-blue-300 text-blue-800 hover:bg-blue-200 hover:scale-105 shadow-md hover:shadow-lg'
                    : 'bg-purple-100 border-purple-300 text-purple-800 hover:bg-purple-200 hover:scale-105 shadow-md hover:shadow-lg'
                }`}
              >
                {item.value}
              </div>
            );
          })}
        </div>
        
        <p className="text-center text-sm text-gray-500 mt-4">
          සංඛ්‍යා නිල් පැහැයෙන් සහ ක්‍රියාකරුවන් දම් පැහැයෙන් දැක්වේ
        </p>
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

      {/* Feedback Messages */}
      {feedback === 'correct' && (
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
            ශීඝ්‍රතාව = දුර / කාලය සූත්‍රය නිවැරදියි.
          </p>
          <p className="text-base text-green-600">
            100 km ÷ 2 hr = 50 km/h
          </p>
        </div>
      )}

      {feedback === 'incorrect' && (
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
            ඉඟිය: ශීඝ්‍රතාව සොයා ගැනීමට, එක් පැයකදී කොපමණ දුරක් ගමන් කරන්නේද යන්න බලන්න.
          </p>
        </div>
      )}
    </div>
  );
};

export default SpeedQuestion;
