import React, { useState, useRef } from 'react';

const SemicircleAngleQuestion = ({ onAnswer, answered }) => {
  const [pointP, setPointP] = useState({ x: 200, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedbackState, setFeedbackState] = useState('idle');
  const svgRef = useRef(null);

  // Circle properties
  const centerX = 200;
  const centerY = 200;
  const radius = 120;
  const pointA = { x: centerX - radius, y: centerY }; // Left end of diameter
  const pointB = { x: centerX + radius, y: centerY }; // Right end of diameter

  // Calculate angle APB
  const calculateAngle = (p) => {
    // Vectors PA and PB
    const vectorPA = { x: pointA.x - p.x, y: pointA.y - p.y };
    const vectorPB = { x: pointB.x - p.x, y: pointB.y - p.y };
    
    // Dot product
    const dotProduct = vectorPA.x * vectorPB.x + vectorPA.y * vectorPB.y;
    
    // Magnitudes
    const magnitudePA = Math.sqrt(vectorPA.x * vectorPA.x + vectorPA.y * vectorPA.y);
    const magnitudePB = Math.sqrt(vectorPB.x * vectorPB.x + vectorPB.y * vectorPB.y);
    
    // Angle in radians
    const angleRad = Math.acos(dotProduct / (magnitudePA * magnitudePB));
    
    // Convert to degrees
    return Math.round(angleRad * (180 / Math.PI));
  };

  const getPointOnCircle = (mouseX, mouseY) => {
    const rect = svgRef.current.getBoundingClientRect();
    const x = mouseX - rect.left;
    const y = mouseY - rect.top;
    
    // Only allow points on the upper semicircle
    if (y > centerY) return pointP; // Don't allow below diameter
    
    // Calculate angle from center to mouse position
    const angle = Math.atan2(y - centerY, x - centerX);
    
    // Return point on circle circumference (upper semicircle only)
    if (angle >= 0 && angle <= Math.PI) {
      return pointP; // Don't allow lower semicircle
    }
    
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const newPoint = getPointOnCircle(e.clientX, e.clientY);
    setPointP(newPoint);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleAnswerSubmit = () => {
    if (userAnswer === '90') {
      setFeedbackState('correct');
      onAnswer(true);
    } else {
      setFeedbackState('incorrect');
      setTimeout(() => setFeedbackState('idle'), 2000);
    }
  };

  const resetQuestion = () => {
    setPointP({ x: 200, y: 100 });
    setUserAnswer('');
    setFeedbackState('idle');
    setIsDragging(false);
  };

  const currentAngle = calculateAngle(pointP);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Question Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          අර්ධ වෘත්තයක කෝණය _____ අංශයි.
        </h2>
        <p className="text-lg text-gray-600">
          සොයා ගන්න. හිස් ස්ථානය පුරවන්න: කෝණය ______ අංශයි.
        </p>
      </div>

      {/* Interactive Circle */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <div className="text-center mb-4">
          <p className="text-gray-600">
            P ලක්ෂ්‍යය වෘත්තයේ ඉහළ චාපය ඔස්සේ ඕනෑම තැනකට ඇදගෙන යන්න.
          </p>
        </div>
        
        <div className="flex justify-center">
          <svg
            ref={svgRef}
            width="400"
            height="300"
            className="border-2 border-gray-200 rounded-lg"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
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
            
            {/* Diameter AB */}
            <line
              x1={pointA.x}
              y1={pointA.y}
              x2={pointB.x}
              y2={pointB.y}
              stroke="#ef4444"
              strokeWidth="4"
            />
            
            {/* Center point O */}
            <circle cx={centerX} cy={centerY} r="4" fill="#ef4444" />
            <text x={centerX + 10} y={centerY + 15} fontSize="14" fontWeight="bold" fill="#ef4444">
              O
            </text>
            
            {/* Point A */}
            <circle cx={pointA.x} cy={pointA.y} r="6" fill="#ef4444" />
            <text x={pointA.x - 20} y={pointA.y + 5} fontSize="14" fontWeight="bold" fill="#ef4444">
              A
            </text>
            
            {/* Point B */}
            <circle cx={pointB.x} cy={pointB.y} r="6" fill="#ef4444" />
            <text x={pointB.x + 10} y={pointB.y + 5} fontSize="14" fontWeight="bold" fill="#ef4444">
              B
            </text>
            
            {/* Point P (draggable) */}
            <circle
              cx={pointP.x}
              cy={pointP.y}
              r="8"
              fill="#10b981"
              stroke="#065f46"
              strokeWidth="2"
              className="cursor-move"
              onMouseDown={handleMouseDown}
            />
            <text x={pointP.x + 10} y={pointP.y - 10} fontSize="14" fontWeight="bold" fill="#10b981">
              P
            </text>
            
            {/* Lines AP and BP */}
            <line
              x1={pointA.x}
              y1={pointA.y}
              x2={pointP.x}
              y2={pointP.y}
              stroke="#6b7280"
              strokeWidth="2"
            />
            <line
              x1={pointB.x}
              y1={pointB.y}
              x2={pointP.x}
              y2={pointP.y}
              stroke="#6b7280"
              strokeWidth="2"
            />
            
            {/* Right angle symbol */}
            {currentAngle === 90 && (
              <g>
                <path
                  d={`M ${pointP.x - 15} ${pointP.y} L ${pointP.x - 15} ${pointP.y - 15} L ${pointP.x} ${pointP.y - 15}`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                />
                <text x={pointP.x - 25} y={pointP.y - 20} fontSize="12" fontWeight="bold" fill="#10b981">
                  90°
                </text>
              </g>
            )}
            
            {/* Angle measurement */}
            <text x="20" y="30" fontSize="18" fontWeight="bold" fill="#374151">
              P හි කෝණය = {currentAngle}°
            </text>
          </svg>
        </div>

        {/* Live angle display */}
        <div className="text-center mt-6">
          <div className={`inline-flex items-center px-6 py-3 rounded-xl border-2 ${
            currentAngle === 90 
              ? 'border-green-500 bg-green-50 text-green-800' 
              : 'border-blue-500 bg-blue-50 text-blue-800'
          }`}>
            <span className="text-xl font-bold">
              ∠APB = {currentAngle}°
            </span>
            {currentAngle === 90 && (
              <span className="ml-2 text-green-600">✓ සෑම විටම!</span>
            )}
          </div>
        </div>
      </div>

      {/* Answer Input */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <h4 className="text-center text-lg font-semibold text-gray-700 mb-6">
          ඔබ කෝණය ගැන දැක්කේ කුමක්ද?
        </h4>
        
        <div className="flex items-center justify-center space-x-4">
          <span className="text-xl font-semibold text-gray-700">කෝණය</span>
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="?"
            className={`w-20 h-12 border-2 rounded-lg text-center text-lg font-bold transition-all duration-300 ${
              feedbackState === 'correct' ? 'border-green-500 bg-green-50' :
              feedbackState === 'incorrect' ? 'border-red-500 bg-red-50 animate-shake' :
              'border-gray-300 focus:border-blue-500'
            }`}
          />
          <span className="text-xl font-semibold text-gray-700">අංශයි.</span>
          <button
            onClick={handleAnswerSubmit}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300"
          >
            පරීක්ෂා කරන්න
          </button>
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
            නිවැරදියි!
          </h3>
          <p className="text-lg text-green-700 mb-2">
            අර්ධ වෘත්තයක කෝණය සෑම විටම 90° වේ!
          </p>
          <p className="text-base text-green-600">
            විෂ්කම්භයේ කෙළවරවලින් පරිධියේ සෑම කෝණයක්ම සෘජු කෝණයකි (90°).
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
            P ලක්ෂ්‍යය ඇදගෙන යන විට කෝණය කෙසේ වෙනස් වේද?
          </p>
        </div>
      )}
    </div>
  );
};

export default SemicircleAngleQuestion;
