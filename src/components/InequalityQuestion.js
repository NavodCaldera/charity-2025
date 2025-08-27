import React, { useState } from 'react';

const InequalityQuestion = ({ onAnswer, answered }) => {
  const [leftPan, setLeftPan] = useState(['x', '5']);
  const [rightPan, setRightPan] = useState(['8']);
  const [draggedItem, setDraggedItem] = useState(null);
  const [showNumberLine, setShowNumberLine] = useState(false);
  const [numberLineAnswer, setNumberLineAnswer] = useState(null);
  const [feedbackState, setFeedbackState] = useState('idle');

  // Available tools
  const tools = [
    { id: 'subtract-5', label: '- 5', operation: 'subtract', value: 5 },
    { id: 'add-5', label: '+ 5', operation: 'add', value: 5 },
    { id: 'subtract-3', label: '- 3', operation: 'subtract', value: 3 },
    { id: 'add-3', label: '+ 3', operation: 'add', value: 3 }
  ];

  // Drag handlers
  const handleDragStart = (e, tool) => {
    setDraggedItem(tool);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, side) => {
    e.preventDefault();
    
    if (!draggedItem) return;

    // Apply the operation to both sides
    applyOperation(draggedItem);
    setDraggedItem(null);
  };

  const applyOperation = (tool) => {
    if (tool.operation === 'subtract' && tool.value === 5) {
      // Remove '5' from left side, subtract 5 from right side
      setLeftPan(['x']);
      setRightPan(['3']);
      setTimeout(() => {
        setShowNumberLine(true);
      }, 1000);
    }
  };

  const handleNumberLineClick = (value) => {
    setNumberLineAnswer(value);
    if (value === 'greater-than-3') {
      setFeedbackState('correct');
      onAnswer(true);
    } else {
      setFeedbackState('incorrect');
      setTimeout(() => setFeedbackState('idle'), 2000);
    }
  };

  const resetQuestion = () => {
    setLeftPan(['x', '5']);
    setRightPan(['8']);
    setShowNumberLine(false);
    setNumberLineAnswer(null);
    setFeedbackState('idle');
    setDraggedItem(null);
  };

  const getCurrentEquation = () => {
    const left = leftPan.join(' + ');
    const right = rightPan.join(' + ');
    return `${left} > ${right}`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          x + 5 > 8 අසමානතාවය විසඳන්න
        </h2>
        <p className="text-lg text-gray-600">
          {!showNumberLine
            ? "x තනිවම ලබා ගැනීමට අසමානතාවය සමතුලිතව තබා ගනිමින් ක්‍රියා කරන්න."
            : "සංඛ්‍යා රේඛාවේ x > 3 පෙන්වන්න."
          }
        </p>
      </div>

      {/* Unbalanced Scale */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <div className="flex justify-center items-end mb-8">
          {/* Left Pan (Higher) */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'left')}
            className="w-32 h-20 bg-gray-100 border-3 border-gray-300 rounded-lg flex items-center justify-center mr-8 transition-all duration-300 hover:border-blue-400 transform -translate-y-4"
          >
            <div className="flex flex-wrap gap-1 justify-center">
              {leftPan.map((item, index) => (
                <div
                  key={index}
                  className={`px-3 py-2 border-2 rounded-lg font-semibold text-sm ${
                    item === 'x' ? 'bg-purple-100 border-purple-300 text-purple-800' :
                    'bg-blue-100 border-blue-300 text-blue-800'
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Balance Beam (Tilted) */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-1 bg-gray-800 mb-2 transform rotate-12"></div>
            <div className="text-2xl font-bold text-red-600 mb-2">{'>'}</div>
            <div className="w-0 h-0 border-l-8 border-r-8 border-b-12 border-l-transparent border-r-transparent border-b-gray-800"></div>
            <div className="w-4 h-8 bg-gray-800"></div>
          </div>

          {/* Right Pan (Lower) */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'right')}
            className="w-32 h-20 bg-gray-100 border-3 border-gray-300 rounded-lg flex items-center justify-center ml-8 transition-all duration-300 hover:border-blue-400 transform translate-y-4"
          >
            <div className="flex flex-wrap gap-1 justify-center">
              {rightPan.map((item, index) => (
                <div
                  key={index}
                  className="px-3 py-2 bg-orange-100 border-orange-300 border-2 rounded-lg text-orange-800 font-semibold text-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Current Equation Display */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center bg-gray-50 px-6 py-3 rounded-xl border-2 border-gray-200">
            <span className="text-xl font-bold text-gray-800">
              {getCurrentEquation()}
            </span>
          </div>
        </div>
      </div>

      {/* Tools */}
      {!showNumberLine && (
        <div className="bg-gray-50 rounded-2xl p-6 mb-6 border-2 border-gray-200">
          <h4 className="text-center text-lg font-semibold text-gray-700 mb-4">
            මෙවලම් පෙට්ටිය:
          </h4>
          
          <div className="flex justify-center gap-4">
            {tools.map((tool) => (
              <div
                key={tool.id}
                draggable
                onDragStart={(e) => handleDragStart(e, tool)}
                className="px-4 py-3 bg-yellow-100 border-2 border-yellow-300 text-yellow-800 rounded-xl font-semibold text-center cursor-move transition-all duration-200 hover:bg-yellow-200 hover:scale-105 shadow-md hover:shadow-lg"
              >
                {tool.label}
              </div>
            ))}
          </div>
          
          <p className="text-center text-sm text-gray-500 mt-4">
            මෙවලම් ඇදගෙන පරිමාණයේ දෙපැත්තටම දමන්න
          </p>
        </div>
      )}

      {/* Number Line */}
      {showNumberLine && (
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h4 className="text-center text-lg font-semibold text-gray-700 mb-6">
            x &gt; 3 සංඛ්‍යා රේඛාවේ පෙන්වන්න:
          </h4>
          
          <div className="flex justify-center mb-6">
            <svg width="500" height="100">
              {/* Number line */}
              <line x1="50" y1="50" x2="450" y2="50" stroke="#374151" strokeWidth="3"/>
              
              {/* Numbers and tick marks */}
              {[-1, 0, 1, 2, 3, 4, 5, 6].map((num) => {
                const x = 50 + (num + 1) * 50;
                return (
                  <g key={num}>
                    {/* Tick mark */}
                    <line x1={x} y1="40" x2={x} y2="60" stroke="#374151" strokeWidth="2"/>
                    
                    {/* Number */}
                    <text x={x} y="80" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#374151">
                      {num}
                    </text>
                    
                    {/* Special marking for 3 */}
                    {num === 3 && (
                      <circle cx={x} cy="50" r="6" fill="white" stroke="#ef4444" strokeWidth="3"/>
                    )}
                  </g>
                );
              })}

              {/* Shaded region for x > 3 */}
              {numberLineAnswer === 'greater-than-3' && (
                <>
                  <line x1="200" y1="50" x2="450" y2="50" stroke="#10b981" strokeWidth="8" opacity="0.6"/>
                  <polygon points="440,45 450,50 440,55" fill="#10b981"/>
                </>
              )}
            </svg>
          </div>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => handleNumberLineClick('greater-than-3')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                numberLineAnswer === 'greater-than-3'
                  ? 'bg-green-500 text-white'
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
              }`}
            >
              x &gt; 3 (3 ට වඩා විශාල)
            </button>
            <button
              onClick={() => handleNumberLineClick('less-than-3')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                numberLineAnswer === 'less-than-3'
                  ? 'bg-red-500 text-white'
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
              }`}
            >
              x &lt; 3 (3 ට වඩා කුඩා)
            </button>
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
            x &gt; 3 නිවැරදි පිළිතුරයි!
          </p>
          <p className="text-base text-green-600">
            x හි අගය 3 ට වඩා විශාල ඕනෑම සංඛ්‍යාවක් විය හැකිය.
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
            x &gt; 3 යන්නෙන් අදහස් කරන්නේ x 3 ට වඩා විශාල බවයි.
          </p>
        </div>
      )}
    </div>
  );
};

export default InequalityQuestion;
