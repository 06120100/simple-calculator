import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface CalculatorProps {
  className?: string;
}

export function Calculator({ className = '' }: CalculatorProps) {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(-value));
  };

  const inputPercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const buttonClass = "h-16 text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95";
  const numberClass = `${buttonClass} bg-white/80 hover:bg-white text-gray-800 shadow-lg hover:shadow-xl backdrop-blur-sm`;
  const operatorClass = `${buttonClass} bg-amber-500 hover:bg-amber-400 text-white shadow-lg hover:shadow-xl`;
  const functionClass = `${buttonClass} bg-gray-400/80 hover:bg-gray-400 text-white shadow-lg hover:shadow-xl backdrop-blur-sm`;
  const equalsClass = `${buttonClass} bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg hover:shadow-xl`;

  return (
    <div className={`bg-white/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/30 ${className}`}>
      {/* Display */}
      <div className="bg-gray-900/90 rounded-2xl p-4 mb-4 shadow-inner">
        <div className="text-right text-4xl font-mono text-white overflow-hidden">
          {display}
        </div>
      </div>

      {/* Button Grid */}
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1 */}
        <Button onClick={clear} className={functionClass}>
          AC
        </Button>
        <Button onClick={toggleSign} className={functionClass}>
          ±
        </Button>
        <Button onClick={inputPercent} className={functionClass}>
          %
        </Button>
        <Button onClick={() => performOperation('÷')} className={operatorClass}>
          ÷
        </Button>

        {/* Row 2 */}
        <Button onClick={() => inputNumber('7')} className={numberClass}>
          7
        </Button>
        <Button onClick={() => inputNumber('8')} className={numberClass}>
          8
        </Button>
        <Button onClick={() => inputNumber('9')} className={numberClass}>
          9
        </Button>
        <Button onClick={() => performOperation('×')} className={operatorClass}>
          ×
        </Button>

        {/* Row 3 */}
        <Button onClick={() => inputNumber('4')} className={numberClass}>
          4
        </Button>
        <Button onClick={() => inputNumber('5')} className={numberClass}>
          5
        </Button>
        <Button onClick={() => inputNumber('6')} className={numberClass}>
          6
        </Button>
        <Button onClick={() => performOperation('-')} className={operatorClass}>
          −
        </Button>

        {/* Row 4 */}
        <Button onClick={() => inputNumber('1')} className={numberClass}>
          1
        </Button>
        <Button onClick={() => inputNumber('2')} className={numberClass}>
          2
        </Button>
        <Button onClick={() => inputNumber('3')} className={numberClass}>
          3
        </Button>
        <Button onClick={() => performOperation('+')} className={operatorClass}>
          +
        </Button>

        {/* Row 5 */}
        <Button onClick={() => inputNumber('0')} className={`${numberClass} col-span-2`}>
          0
        </Button>
        <Button onClick={inputDecimal} className={numberClass}>
          .
        </Button>
        <Button onClick={performCalculation} className={equalsClass}>
          =
        </Button>
      </div>
    </div>
  );
}
