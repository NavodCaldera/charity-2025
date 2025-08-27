import React, { useState, useRef } from 'react';

const CircleChordQuestion = ({ onAnswer, answered }) => {
  const [startPoint, setStartPoint] = useState(null);
  const [currentPoint, setCurrentPoint] = useState(null);
  const [chords, setChords] = useState([]);
  const [isDiameter, setIsDiameter] = useState(false);
  const [maxLength, setMaxLength] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedbackState, setFeedbackState] = useState('idle');
  const svgRef = useRef(null);

  // Circle properties
  const centerX = 200;
  const centerY = 200;
  const radius = 120;

  // Helper functions
  const getPointOnCircle = (mouseX, mouseY) => {
    const rect = svgRef.current.getBoundingClientRect();
    const x = mouseX - rect.left;
    const y = mouseY - rect.top;
    
    // Calculate angle from center to mouse position
    const angle = Math.atan2(y - centerY, x - centerX);
    
    // Return point on circle circumference
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  };

  const calculateDistance = (p1, p2) => {
    return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
  };

  const distanceFromCenter = (p1, p2) => {
    // Calculate distance from center to line segment
    const A = p2.y - p1.y;
    const B = p1.x - p2.x;
    const C = p2.x * p1.y - p1.x * p2.y;
    
    return Math.abs(A * centerX + B * centerY + C) / Math.sqrt(A * A + B * B);
  };

  const handleMouseDown = (e) => {
    if (showQuestion) return;
    
    const point = getPointOnCircle(e.clientX, e.clientY);
    setStartPoint(point);
    setCurrentPoint(point);
  };

  const handleMouseMove = (e) => {
    if (!startPoint || showQuestion) return;
    
    const point = getPointOnCircle(e.clientX, e.clientY);
    setCurrentPoint(point);
    
    // Check if chord passes through center
    const distFromCenter = distanceFromCenter(startPoint, point);
    const length = calculateDistance(startPoint, point);
    
    if (distFromCenter < 5) { // Close to center
      setIsDiameter(true);
      if (length > maxLength) {
        setMaxLength(length);
      }
    } else {
      setIsDiameter(false);
    }
  };

  const handleMouseUp = (e) => {
    if (!startPoint || !currentPoint || showQuestion) return;
    
    const length = calculateDistance(startPoint, currentPoint);
    const distFromCenter = distanceFromCenter(startPoint, currentPoint);
    const isThisDiameter = distFromCenter < 5;
    
    const newChord = {
      start: startPoint,
      end: currentPoint,
      length: length,
      isDiameter: isThisDiameter
    };
    
    setChords([...chords, newChord]);
    setStartPoint(null);
    setCurrentPoint(null);
    setIsDiameter(false);
    
    // If user found diameter, enable the question
    if (isThisDiameter && length > radius * 1.8) {
      setTimeout(() => setShowQuestion(true), 1000);
    }
  };

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
    if (answer === 'diameter') {
      setFeedbackState('correct');
      onAnswer(true);
    } else {
      setFeedbackState('incorrect');
      setTimeout(() => setFeedbackState('idle'), 2000);
    }
  };

  const resetQuestion = () => {
    setChords([]);
    setStartPoint(null);
    setCurrentPoint(null);
    setIsDiameter(false);
    setMaxLength(0);
    setShowQuestion(false);
    setSelectedAnswer(null);
    setFeedbackState('idle');
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4">
      {/* Question Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
          වෘත්තයක දිගම ජ්‍යා කුමක්ද?
        </h2>
        <p className="text-base sm:text-lg text-gray-600">
          {!showQuestion
            ? "ජ්‍යා ඇඳීමෙන් සහ ඒවායේ දිග මැනීමෙන් සොයා ගන්න!"
            : "ඔබ සොයා ගත්තේ කුමක්ද?"
          }
        </p>
      </div>

      {/* Interactive Circle */}
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 mb-4 sm:mb-6">
        <div className="text-center mb-3 sm:mb-4">
          <p className="text-sm sm:text-base text-gray-600">
            වෘත්තයේ ඕනෑම ස්ථාන දෙකක් අතර ක්ලික් කර ඇදගෙන ජ්‍යා ඇඳින්න
          </p>
        </div>

        <div className="flex justify-center overflow-x-auto">
          <svg
            ref={svgRef}
            width="350"
            height="350"
            className="border-2 border-gray-200 rounded-lg cursor-crosshair min-w-[300px] sm:w-[400px] sm:h-[400px]"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
          >
            {/* Circle */}
            <circle
              cx={centerX}
              cy={centerY}
              r={radius}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
            />
            
            {/* Center point */}
            <circle
              cx={centerX}
              cy={centerY}
              r="4"
              fill="#ef4444"
            />
            <text x={centerX + 10} y={centerY - 10} fontSize="14" fontWeight="bold" fill="#ef4444">
              O
            </text>

            {/* Existing chords */}
            {chords.map((chord, index) => (
              <g key={index}>
                <line
                  x1={chord.start.x}
                  y1={chord.start.y}
                  x2={chord.end.x}
                  y2={chord.end.y}
                  stroke={chord.isDiameter ? "#10b981" : "#6b7280"}
                  strokeWidth={chord.isDiameter ? "4" : "2"}
                  className={chord.isDiameter ? "animate-pulse-glow" : ""}
                />
                
                {/* Length label */}
                <text
                  x={(chord.start.x + chord.end.x) / 2}
                  y={(chord.start.y + chord.end.y) / 2 - 10}
                  fontSize="12"
                  fontWeight="bold"
                  fill={chord.isDiameter ? "#10b981" : "#6b7280"}
                  textAnchor="middle"
                  className="bg-white"
                >
                  {chord.length.toFixed(1)} cm
                  {chord.isDiameter && " (MAX)"}
                </text>
                
                {/* Diameter label */}
                {chord.isDiameter && (
                  <text
                    x={(chord.start.x + chord.end.x) / 2}
                    y={(chord.start.y + chord.end.y) / 2 + 20}
                    fontSize="12"
                    fontWeight="bold"
                    fill="#10b981"
                    textAnchor="middle"
                  >
                    විෂ්කම්භය (Diameter)
                  </text>
                )}
              </g>
            ))}

            {/* Current drawing chord */}
            {startPoint && currentPoint && (
              <g>
                <line
                  x1={startPoint.x}
                  y1={startPoint.y}
                  x2={currentPoint.x}
                  y2={currentPoint.y}
                  stroke={isDiameter ? "#10b981" : "#8b5cf6"}
                  strokeWidth={isDiameter ? "4" : "3"}
                  strokeDasharray="5,5"
                  className={isDiameter ? "animate-pulse" : ""}
                />
                
                {/* Live length measurement */}
                <text
                  x={(startPoint.x + currentPoint.x) / 2}
                  y={(startPoint.y + currentPoint.y) / 2 - 10}
                  fontSize="12"
                  fontWeight="bold"
                  fill={isDiameter ? "#10b981" : "#8b5cf6"}
                  textAnchor="middle"
                >
                  {calculateDistance(startPoint, currentPoint).toFixed(1)} cm
                  {isDiameter && " (MAX)"}
                </text>
                
                {isDiameter && (
                  <text
                    x={(startPoint.x + currentPoint.x) / 2}
                    y={(startPoint.y + currentPoint.y) / 2 + 20}
                    fontSize="12"
                    fontWeight="bold"
                    fill="#10b981"
                    textAnchor="middle"
                  >
                    විෂ්කම්භය!
                  </text>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* Instructions */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            {!showQuestion 
              ? "වෘත්තයේ ඕනෑම ස්ථාන දෙකක් අතර ක්ලික් කර ඇදගෙන ජ්‍යා ඇඳින්න"
              : "ඔබ දිගම ජ්‍යාව සොයා ගත්තා!"
            }
          </p>
          {maxLength > 0 && !showQuestion && (
            <p className="text-blue-600 font-semibold mt-2">
              දිගම ජ්‍යාව: {maxLength.toFixed(1)} cm
            </p>
          )}
        </div>
      </div>

      {/* Multiple Choice Question */}
      {showQuestion && (
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
            වෘත්තයක දිගම ජ්‍යාව කුමක්ද?
          </h3>
          
          <div className="space-y-4">
            {[
              { id: 'radius', label: 'අර්ධ විෂ්කම්භය (Radius)' },
              { id: 'tangent', label: 'ස්පර්ශකය (Tangent)' },
              { id: 'diameter', label: 'විෂ්කම්භය (Diameter)' }
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswerSelect(option.id)}
                className={`w-full p-4 rounded-xl border-2 font-semibold text-left transition-all duration-300 ${
                  selectedAnswer === option.id
                    ? option.id === 'diameter'
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : 'border-red-500 bg-red-50 text-red-800'
                    : 'border-gray-300 bg-gray-50 text-gray-700 hover:border-blue-400 hover:bg-blue-50'
                }`}
              >
                {option.label}
              </button>
            ))}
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
            දිගම ජ්‍යාව විෂ්කම්භයයි!
          </p>
          <p className="text-base text-green-600">
            විෂ්කම්භය වෘත්තයේ මධ්‍යය හරහා ගමන් කරන ජ්‍යාවයි.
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
            ඔබ ඇඳූ දිගම ජ්‍යාව මධ්‍යය හරහා ගියේ නැද්ද?
          </p>
        </div>
      )}
    </div>
  );
};

export default CircleChordQuestion;
