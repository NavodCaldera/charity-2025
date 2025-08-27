import React, { useState } from 'react';

const LogarithmQuestion = ({ onAnswer, answered }) => {
  const [slots, setSlots] = useState({
    base: '',
    exponent: '',
    result: ''
  });
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [draggedNumber, setDraggedNumber] = useState(null);
  const [usedNumbers, setUsedNumbers] = useState([]);

  // Correct answers: log₂(8) = 3
  const correctAnswers = {
    base: '2',
    exponent: '3',
    result: '8'
  };

  // Available numbers to drag
  const availableNumbers = ['2', '3', '8'];

  const handleDragStart = (e, number) => {
    setDraggedNumber(number);
    e.dataTransfer.effectAllowed = 'move';
    e.target.classList.add('dragging');
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
    setDraggedNumber(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.target.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.target.classList.remove('drag-over');
  };

  const handleDrop = (e, slotType) => {
    e.preventDefault();
    e.target.classList.remove('drag-over');

    if (draggedNumber && !usedNumbers.includes(draggedNumber)) {
      // Remove the previous value from used numbers if it exists
      const previousValue = slots[slotType];
      if (previousValue) {
        setUsedNumbers(prev => prev.filter(num => num !== previousValue));
      }

      // Set the new value
      setSlots(prev => ({
        ...prev,
        [slotType]: draggedNumber
      }));

      // Add to used numbers
      setUsedNumbers(prev => [...prev, draggedNumber]);
      setShowFeedback(false);
    }
    setDraggedNumber(null);
  };

  const handleSlotClick = (slotType) => {
    // Allow removing numbers by clicking on filled slots
    const currentValue = slots[slotType];
    if (currentValue) {
      setSlots(prev => ({
        ...prev,
        [slotType]: ''
      }));
      setUsedNumbers(prev => prev.filter(num => num !== currentValue));
      setShowFeedback(false);
    }
  };

  const checkAnswer = () => {
    const correct = 
      slots.base === correctAnswers.base &&
      slots.exponent === correctAnswers.exponent &&
      slots.result === correctAnswers.result;

    setIsCorrect(correct);
    setShowFeedback(true);
    onAnswer(correct);
  };

  const resetQuestion = () => {
    setSlots({ base: '', exponent: '', result: '' });
    setUsedNumbers([]);
    setShowFeedback(false);
    setIsCorrect(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Instructions */}
      <div className="text-center mb-6">
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          සමීකරණය නිවැරදිව සම්පූර්ණ කරන්න. පදනම, ඝාතය සහ ප්‍රතිඵලය ඇතුළත් කරන්න.
        </p>
      </div>

      {/* Enhanced Logarithm Interface */}
      <div className="relative bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-10 rounded-3xl shadow-2xl border-2 border-blue-200 mb-8">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-200/20 to-pink-200/20 rounded-full translate-y-12 -translate-x-12"></div>

        <div className="relative">
          {/* Main equation display */}
          <div className="text-center mb-12">
            <div className="text-6xl font-bold mb-8 tracking-wide flex items-center justify-center space-x-4">
              <span className="text-gray-800">log</span>

              {/* Base drop zone */}
              <div className="relative">
                <div
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, 'base')}
                  onClick={() => handleSlotClick('base')}
                  className={`drop-zone w-16 h-16 text-3xl font-bold text-center rounded-xl border-3 border-dashed transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer flex items-center justify-center ${
                    slots.base
                      ? 'bg-blue-200 border-blue-400 text-blue-800'
                      : 'bg-blue-100 border-blue-300 text-blue-400 hover:bg-blue-150 hover:border-blue-400'
                  }`}
                >
                  {slots.base || '?'}
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                    පදනම
                  </span>
                </div>
              </div>

              <span className="text-gray-800">(</span>

              {/* Result drop zone */}
              <div className="relative">
                <div
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, 'result')}
                  onClick={() => handleSlotClick('result')}
                  className={`drop-zone w-16 h-16 text-3xl font-bold text-center rounded-xl border-3 border-dashed transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer flex items-center justify-center ${
                    slots.result
                      ? 'bg-orange-200 border-orange-400 text-orange-800'
                      : 'bg-orange-100 border-orange-300 text-orange-400 hover:bg-orange-150 hover:border-orange-400'
                  }`}
                >
                  {slots.result || '?'}
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                  <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                    ප්‍රතිඵලය
                  </span>
                </div>
              </div>

              <span className="text-gray-800">) = </span>

              {/* Exponent drop zone */}
              <div className="relative">
                <div
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, 'exponent')}
                  onClick={() => handleSlotClick('exponent')}
                  className={`drop-zone w-16 h-16 text-3xl font-bold text-center rounded-xl border-3 border-dashed transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer flex items-center justify-center ${
                    slots.exponent
                      ? 'bg-green-200 border-green-400 text-green-800'
                      : 'bg-green-100 border-green-300 text-green-400 hover:bg-green-150 hover:border-green-400'
                  }`}
                >
                  {slots.exponent || '?'}
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                    ඝාතය
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Draggable Numbers Section */}
          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">සංඛ්‍යා ඇදගෙන යන්න:</h3>
            <div className="flex justify-center space-x-6">
              {availableNumbers.map((number) => (
                <div
                  key={number}
                  draggable={!usedNumbers.includes(number)}
                  onDragStart={(e) => handleDragStart(e, number)}
                  onDragEnd={handleDragEnd}
                  className={`w-16 h-16 text-3xl font-bold text-center rounded-xl border-2 transition-all duration-300 shadow-lg flex items-center justify-center ${
                    usedNumbers.includes(number)
                      ? 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed opacity-50'
                      : 'bg-white border-gray-400 text-gray-800 hover:bg-gray-50 hover:border-gray-500 hover:scale-110 hover:shadow-xl cursor-move'
                  }`}
                >
                  {number}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              සංඛ්‍යා ඇදගෙන ඉහත කොටුවලට දමන්න • භාවිතා කළ සංඛ්‍යා ඉවත් කිරීමට ඒවා මත ක්ලික් කරන්න
            </p>
          </div>

          {/* Helper equation display */}
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 p-6 rounded-r-2xl shadow-lg inline-block max-w-2xl">
              <div className="flex items-start">
                <svg className="w-6 h-6 text-amber-600 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <div className="text-left">
                  <h4 className="text-lg font-semibold text-amber-800 mb-2">මතක තබා ගන්න:</h4>
                  <p className="text-amber-700 mb-2">
                    <strong>2³ = 8</strong> යන්නෙන් අදහස් කරන්නේ <span className="font-mono">"2 ගුණ කිරීම 3 වතාවක් = 8"</span> යන්නයි
                  </p>
                  <p className="text-amber-600 text-sm">
                    ගණනය: 2 × 2 × 2 = 8
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex justify-center space-x-4 mb-8">
        <button
          onClick={checkAnswer}
          disabled={!slots.base || !slots.exponent || !slots.result}
          className="group bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-blue-600 hover:via-indigo-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          <span className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            පිළිතුර පරීක්ෂා කරන්න
          </span>
        </button>

        <button
          onClick={resetQuestion}
          className="group bg-gradient-to-r from-gray-500 to-gray-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-gray-600 hover:to-gray-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
        >
          <span className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            නැවත ආරම්භ කරන්න
          </span>
        </button>
      </div>

      {/* Feedback section */}
      {showFeedback && (
        <div className={`text-center p-6 rounded-2xl shadow-lg animate-fadeIn ${
          isCorrect 
            ? 'bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-300' 
            : 'bg-gradient-to-r from-red-100 to-pink-100 border-2 border-red-300'
        }`}>
          <div className="flex items-center justify-center mb-4">
            {isCorrect ? (
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
          <h3 className={`text-2xl font-bold mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
            {isCorrect ? 'සාදු! නිවැරදියි!' : 'වැරදියි. නැවත උත්සාහ කරන්න.'}
          </h3>
          <p className={`text-lg ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {isCorrect 
              ? 'ඔබ ලඝුගණක සමීකරණය නිවැරදිව සම්පූර්ණ කර ඇත!'
              : 'නිවැරදි පිළිතුර: log₂(8) = 3'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default LogarithmQuestion;
