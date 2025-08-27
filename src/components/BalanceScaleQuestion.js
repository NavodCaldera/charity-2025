import React, { useState } from 'react';

const BalanceScaleQuestion = ({ onAnswer, answered }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [leftPan, setLeftPan] = useState(['v']);
  const [rightPan, setRightPan] = useState(['u', 'at']);
  const [draggedItem, setDraggedItem] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Available tools for each step
  const getToolsForStep = (step) => {
    switch (step) {
      case 2:
        return [
          { id: 'subtract-u', label: '- u', operation: 'subtract', target: 'u' },
          { id: 'add-u', label: '+ u', operation: 'add', target: 'u' },
          { id: 'divide-t', label: '÷ t', operation: 'divide', target: 't' },
          { id: 'multiply-t', label: '× t', operation: 'multiply', target: 't' }
        ];
      case 3:
        return [
          { id: 'divide-t', label: '÷ t', operation: 'divide', target: 't' },
          { id: 'multiply-t', label: '× t', operation: 'multiply', target: 't' },
          { id: 'subtract-u', label: '- u', operation: 'subtract', target: 'u' },
          { id: 'add-u', label: '+ u', operation: 'add', target: 'u' }
        ];
      default:
        return [];
    }
  };

  const tools = getToolsForStep(currentStep);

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
    if (currentStep === 2 && tool.operation === 'subtract' && tool.target === 'u') {
      // Remove 'u' from right side, add '- u' to left side
      setLeftPan(['v - u']);
      setRightPan(['at']);
      setTimeout(() => setCurrentStep(3), 1000);
    } else if (currentStep === 3 && tool.operation === 'divide' && tool.target === 't') {
      // Divide both sides by t
      setLeftPan(['(v - u) / t']);
      setRightPan(['a']);
      setTimeout(() => {
        setCurrentStep(4);
        setShowSuccess(true);
        onAnswer(true);
      }, 1000);
    }
  };

  const resetQuestion = () => {
    setCurrentStep(1);
    setLeftPan(['v']);
    setRightPan(['u', 'at']);
    setShowSuccess(false);
    setDraggedItem(null);
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 1:
        return {
          title: "අපි 'a' විෂයය කරමු!",
          description: "v = u + at සමීකරණය සමතුලිත පරිමාණයක් මත දැක්වේ. අපගේ ඉලක්කය වන්නේ 'a' අඩංගු කොටස තනිවම එක් පැත්තකට ගෙන ඒම, පරිමාණය සමතුලිතව තබා ගනිමින්.",
          instruction: "ආරම්භ කිරීමට 'ඊළඟ' ක්ලික් කරන්න."
        };
      case 2:
        return {
          title: "පළමු පියවර - 'u' ඉවත් කිරීම",
          description: "දකුණු පැත්තේ සිට 'u' ඉවත් කිරීමට අපට එය දෙපැත්තෙන්ම අඩු කළ යුතුය.",
          instruction: "මෙවලම් පෙට්ටියෙන් '- u' ඇදගෙන පරිමාණයේ දෙපැත්තටම දමන්න."
        };
      case 3:
        return {
          title: "දෙවන පියවර - 'a' වෙන් කිරීම",
          description: "'a' සහ 't' ගුණ කර ඇත. 'a' වෙන් කිරීමට අපට 't' න් බෙදිය යුතුය.",
          instruction: "මෙවලම් පෙට්ටියෙන් '÷ t' ඇදගෙන පරිමාණයේ දෙපැත්තටම දමන්න."
        };
      case 4:
        return {
          title: "සාර්ථකයි! 🎉",
          description: "ඔබ සාර්ථකව 'a' විෂයය කළා!",
          instruction: "අවසන් සමීකරණය: a = (v - u) / t"
        };
      default:
        return { title: "", description: "", instruction: "" };
    }
  };

  const stepContent = getStepContent();

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{stepContent.title}</h2>
        <p className="text-lg text-gray-600 mb-2">{stepContent.description}</p>
        <p className="text-base text-blue-600 font-semibold">{stepContent.instruction}</p>
      </div>

      {/* Balance Scale */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
        <div className="flex justify-center items-end mb-8">
          {/* Left Pan */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'left')}
            className="w-32 h-20 bg-gray-100 border-3 border-gray-300 rounded-lg flex items-center justify-center mr-8 transition-all duration-300 hover:border-blue-400"
          >
            <div className="flex flex-wrap gap-1 justify-center">
              {leftPan.map((item, index) => (
                <div
                  key={index}
                  className="px-3 py-2 bg-blue-100 border-2 border-blue-300 rounded-lg text-blue-800 font-semibold text-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Balance Beam */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-1 bg-gray-800 mb-2"></div>
            <div className="w-0 h-0 border-l-8 border-r-8 border-b-12 border-l-transparent border-r-transparent border-b-gray-800"></div>
            <div className="w-4 h-8 bg-gray-800"></div>
          </div>

          {/* Right Pan */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'right')}
            className="w-32 h-20 bg-gray-100 border-3 border-gray-300 rounded-lg flex items-center justify-center ml-8 transition-all duration-300 hover:border-blue-400"
          >
            <div className="flex flex-wrap gap-1 justify-center">
              {rightPan.map((item, index) => (
                <div
                  key={index}
                  className={`px-3 py-2 border-2 rounded-lg font-semibold text-sm ${
                    item === 'a' ? 'bg-green-100 border-green-300 text-green-800' :
                    item.includes('at') ? 'bg-purple-100 border-purple-300 text-purple-800' :
                    'bg-orange-100 border-orange-300 text-orange-800'
                  }`}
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
              {leftPan.join(' ')} = {rightPan.join(' + ')}
            </span>
          </div>
        </div>
      </div>

      {/* Tools */}
      {tools.length > 0 && (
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

      {/* Navigation */}
      <div className="flex justify-center space-x-4 mb-8">
        {currentStep === 1 && (
          <button
            onClick={nextStep}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            ඊළඟ
          </button>
        )}
        
        <button
          onClick={resetQuestion}
          className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-gray-600 hover:to-gray-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
        >
          නැවත ආරම්භ කරන්න
        </button>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="text-center p-6 rounded-2xl shadow-lg mb-8 bg-green-50 border-2 border-green-200">
          <div className="flex justify-center mb-4">
            <svg className="w-16 h-16 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2 text-green-800">
            සාර්ථකයි!
          </h3>
          <p className="text-lg text-green-700 mb-2">
            ඔබ සාර්ථකව 'a' විෂයය කළා!
          </p>
          <div className="bg-white p-4 rounded-xl border-2 border-green-300 mt-4">
            <p className="text-xl font-bold text-gray-800">
              a = (v - u) / t
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BalanceScaleQuestion;
