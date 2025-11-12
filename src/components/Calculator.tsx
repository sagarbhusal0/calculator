'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import Display from './Display';
import { scientificFunctions, constants, formatNumber, Memory, CalculatorError } from '@/utils/calculator';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [error, setError] = useState('');
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const memoryRef = useRef(new Memory());

  const clearError = () => {
    if (error) {
      setError('');
    }
  };

  const handleNumber = useCallback((num: string) => {
    clearError();
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  }, [display, waitingForOperand, error]);

  const handleOperator = useCallback((op: string) => {
    clearError();
    const value = display;
    setExpression(expression + value + ' ' + op + ' ');
    setWaitingForOperand(true);
  }, [display, expression, error]);

  const handleFunction = useCallback((func: string) => {
    clearError();
    try {
      const num = parseFloat(display);
      let result: number;

      switch (func) {
        case 'sin':
          result = scientificFunctions.sin(num);
          break;
        case 'cos':
          result = scientificFunctions.cos(num);
          break;
        case 'tan':
          result = scientificFunctions.tan(num);
          break;
        case 'log':
          result = scientificFunctions.log(num);
          break;
        case 'ln':
          result = scientificFunctions.ln(num);
          break;
        case '√':
          result = scientificFunctions.sqrt(num);
          break;
        case 'x²':
          result = scientificFunctions.square(num);
          break;
        case 'x³':
          result = scientificFunctions.cube(num);
          break;
        case 'x!':
          result = scientificFunctions.factorial(Math.floor(num));
          break;
        case '1/x':
          result = 1 / num;
          break;
        case '|x|':
          result = scientificFunctions.abs(num);
          break;
        case 'eˣ':
          result = scientificFunctions.exp(num);
          break;
        default:
          return;
      }

      setDisplay(formatNumber(result));
      setExpression('');
      setWaitingForOperand(true);
    } catch (err) {
      if (err instanceof CalculatorError) {
        setError(err.message);
      } else {
        setError('Error');
      }
    }
  }, [display]);

  const handleEquals = useCallback(() => {
    clearError();
    try {
      const fullExpression = expression + display;
      const result = eval(fullExpression.replace(/×/g, '*').replace(/÷/g, '/'));
      setDisplay(formatNumber(result));
      setExpression('');
      setWaitingForOperand(true);
    } catch (err) {
      setError('Invalid Expression');
    }
  }, [expression, display]);

  const handleClear = useCallback(() => {
    setDisplay('0');
    setExpression('');
    setError('');
    setWaitingForOperand(false);
  }, []);

  const handleBackspace = useCallback(() => {
    clearError();
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  }, [display, error]);

  const handleDecimal = useCallback(() => {
    clearError();
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  }, [display, waitingForOperand, error]);

  const handleConstant = useCallback((constant: string) => {
    clearError();
    if (constant === 'π') {
      setDisplay(formatNumber(constants.pi));
    } else if (constant === 'e') {
      setDisplay(formatNumber(constants.e));
    }
    setWaitingForOperand(true);
  }, []);

  const handlePercent = useCallback(() => {
    clearError();
    const num = parseFloat(display);
    setDisplay(formatNumber(num / 100));
    setWaitingForOperand(true);
  }, [display, error]);

  const handlePlusMinus = useCallback(() => {
    clearError();
    const num = parseFloat(display);
    setDisplay(formatNumber(-num));
  }, [display, error]);

  const handleMemory = useCallback((operation: string) => {
    const num = parseFloat(display);
    switch (operation) {
      case 'MC':
        memoryRef.current.clear();
        break;
      case 'MR':
        setDisplay(formatNumber(memoryRef.current.recall()));
        setWaitingForOperand(true);
        break;
      case 'M+':
        memoryRef.current.add(num);
        setWaitingForOperand(true);
        break;
      case 'M-':
        memoryRef.current.subtract(num);
        setWaitingForOperand(true);
        break;
    }
  }, [display]);

  const handleButtonClick = useCallback((value: string) => {
    if (value >= '0' && value <= '9') {
      handleNumber(value);
    } else if (['+', '-', '×', '÷'].includes(value)) {
      handleOperator(value);
    } else if (['sin', 'cos', 'tan', 'log', 'ln', '√', 'x²', 'x³', 'x!', '1/x', '|x|', 'eˣ'].includes(value)) {
      handleFunction(value);
    } else if (value === '=') {
      handleEquals();
    } else if (value === 'C') {
      handleClear();
    } else if (value === '⌫') {
      handleBackspace();
    } else if (value === '.') {
      handleDecimal();
    } else if (['π', 'e'].includes(value)) {
      handleConstant(value);
    } else if (value === '%') {
      handlePercent();
    } else if (value === '±') {
      handlePlusMinus();
    } else if (['MC', 'MR', 'M+', 'M-'].includes(value)) {
      handleMemory(value);
    }
  }, [handleNumber, handleOperator, handleFunction, handleEquals, handleClear, 
      handleBackspace, handleDecimal, handleConstant, handlePercent, 
      handlePlusMinus, handleMemory]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      
      if (e.key >= '0' && e.key <= '9') {
        handleNumber(e.key);
      } else if (e.key === '+') {
        handleOperator('+');
      } else if (e.key === '-') {
        handleOperator('-');
      } else if (e.key === '*') {
        handleOperator('×');
      } else if (e.key === '/') {
        handleOperator('÷');
      } else if (e.key === 'Enter' || e.key === '=') {
        handleEquals();
      } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        handleClear();
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === '.') {
        handleDecimal();
      } else if (e.key === '%') {
        handlePercent();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNumber, handleOperator, handleEquals, handleClear, handleBackspace, handleDecimal, handlePercent]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto bg-zinc-900 rounded-2xl shadow-2xl p-4 sm:p-5 border border-zinc-800 select-none"
    >
      <Display expression={expression} value={display} error={error} />

      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {/* Row 1: Memory & Clear functions */}
        <Button value="MC" onClick={handleButtonClick} variant="function" />
        <Button value="MR" onClick={handleButtonClick} variant="function" />
        <Button value="M+" onClick={handleButtonClick} variant="function" />
        <Button value="M-" onClick={handleButtonClick} variant="function" />
        <Button value="C" onClick={handleButtonClick} variant="clear" />

        {/* Row 2: Scientific functions */}
        <Button value="sin" onClick={handleButtonClick} variant="function" />
        <Button value="cos" onClick={handleButtonClick} variant="function" />
        <Button value="tan" onClick={handleButtonClick} variant="function" />
        <Button value="log" onClick={handleButtonClick} variant="function" />
        <Button value="ln" onClick={handleButtonClick} variant="function" />

        {/* Row 3: More scientific functions */}
        <Button value="x²" onClick={handleButtonClick} variant="function" />
        <Button value="x³" onClick={handleButtonClick} variant="function" />
        <Button value="√" onClick={handleButtonClick} variant="function" />
        <Button value="x!" onClick={handleButtonClick} variant="function" />
        <Button value="⌫" onClick={handleButtonClick} variant="function" ariaLabel="Backspace" />

        {/* Row 4: Constants and operations */}
        <Button value="π" onClick={handleButtonClick} variant="special" />
        <Button value="e" onClick={handleButtonClick} variant="special" />
        <Button value="1/x" onClick={handleButtonClick} variant="function" />
        <Button value="|x|" onClick={handleButtonClick} variant="function" />
        <Button value="eˣ" onClick={handleButtonClick} variant="function" />

        {/* Row 5: Numbers and operators */}
        <Button value="7" onClick={handleButtonClick} variant="number" />
        <Button value="8" onClick={handleButtonClick} variant="number" />
        <Button value="9" onClick={handleButtonClick} variant="number" />
        <Button value="÷" onClick={handleButtonClick} variant="operator" />
        <Button value="%" onClick={handleButtonClick} variant="function" />

        {/* Row 6 */}
        <Button value="4" onClick={handleButtonClick} variant="number" />
        <Button value="5" onClick={handleButtonClick} variant="number" />
        <Button value="6" onClick={handleButtonClick} variant="number" />
        <Button value="×" onClick={handleButtonClick} variant="operator" />
        <Button value="±" onClick={handleButtonClick} variant="function" />

        {/* Row 7 */}
        <Button value="1" onClick={handleButtonClick} variant="number" />
        <Button value="2" onClick={handleButtonClick} variant="number" />
        <Button value="3" onClick={handleButtonClick} variant="number" />
        <Button value="-" onClick={handleButtonClick} variant="operator" />
        <Button value="=" onClick={handleButtonClick} variant="equals" className="row-span-2" />

        {/* Row 8 */}
        <Button value="0" onClick={handleButtonClick} variant="number" colspan={2} />
        <Button value="." onClick={handleButtonClick} variant="number" />
        <Button value="+" onClick={handleButtonClick} variant="operator" />
      </div>

      {memoryRef.current.hasValue() && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-center text-xs text-gray-400"
        >
          Memory: {formatNumber(memoryRef.current.recall())}
        </motion.div>
      )}
    </motion.div>
  );
}
