
import React, { useState, useMemo } from 'react';
import { CalculatorIcon } from './IconComponents';

interface DoseCalculatorProps {
  pediatricDoseInfo: string;
}

const ProfileCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; className?: string }> = ({ title, icon, children, className = '' }) => (
    <div className={`bg-white p-6 rounded-xl shadow-lg border border-brand-pink-100 flex flex-col ${className}`}>
      <div className="flex items-center justify-center mb-4 text-center">
          {icon}
          <h3 className="text-xl font-semibold text-brand-pink-800">{title}</h3>
      </div>
      <div className="text-gray-700 space-y-3 flex-grow">
          {children}
      </div>
    </div>
);


export const DoseCalculator: React.FC<DoseCalculatorProps> = ({ pediatricDoseInfo }) => {
  const [weight, setWeight] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const dosePerKg = useMemo(() => {
    const match = pediatricDoseInfo.match(/(\d+(\.\d+)?)-?(\d+(\.\d+)?)?\s*mg\/kg/i);
    if (match) {
      return { min: parseFloat(match[1]), max: match[3] ? parseFloat(match[3]) : parseFloat(match[1]) };
    }
    return null;
  }, [pediatricDoseInfo]);

  const handleCalculate = () => {
    const weightNum = parseFloat(weight);
    if (isNaN(weightNum) || weightNum <= 0) {
      setResult('Please enter a valid weight.');
      return;
    }
    
    if (dosePerKg) {
      const minDose = (dosePerKg.min * weightNum).toFixed(2);
      const maxDose = (dosePerKg.max * weightNum).toFixed(2);
      if (minDose === maxDose) {
        setResult(`Recommended dose based on weight: ${maxDose} mg.`);
      } else {
        setResult(`Recommended dose range based on weight: ${minDose} mg to ${maxDose} mg.`);
      }
    } else {
      setResult('Automatic weight-based calculation not available for this drug. Please consult the dose information.');
    }
  };

  return (
    <ProfileCard title="Individual Dose Calculator" icon={<CalculatorIcon className="w-6 h-6 mr-3 text-brand-pink-600" />}>
        <p className="text-sm text-gray-500 mb-4 text-center">
            This calculator helps estimate dosage based on weight and is for informational purposes only. Always consult a healthcare professional for accurate dosage.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
            <label htmlFor="weight" className="block text-sm font-medium text-gray-700 text-left">Weight (kg)</label>
            <input
                type="number"
                id="weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-pink-500 focus:border-brand-pink-500 sm:text-sm"
                placeholder="e.g., 15"
            />
            </div>
            <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-700 text-left">Age (years)</label>
            <input
                type="number"
                id="age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-pink-500 focus:border-brand-pink-500 sm:text-sm"
                placeholder="e.g., 5"
            />
            </div>
        </div>
        <button
            onClick={handleCalculate}
            className="w-full bg-brand-pink-600 text-white font-bold py-2 px-4 rounded-md hover:bg-brand-pink-700 transition-colors"
        >
            Calculate Dose
        </button>
        {result && (
            <div className="mt-4 p-4 bg-brand-pink-50 border-l-4 border-brand-pink-500 text-brand-pink-900 rounded-r-lg text-left">
            <p className="font-semibold">{result}</p>
            </div>
        )}
    </ProfileCard>
  );
};
