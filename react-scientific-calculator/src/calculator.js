import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const factorial = (n) => {
    if (n < 0) return NaN;
    return n === 0 ? 1 : n * factorial(n - 1);
  };

  const handleClick = (value) => {
    if (value === '=') {
      try {
      
        let exp = expression
          .replace(/sqrt/g, 'Math.sqrt')
          .replace(/pow/g, 'Math.pow')
          .replace(/sin/g, 'Math.sin')
          .replace(/cos/g, 'Math.cos')
          .replace(/tan/g, 'Math.tan')
          .replace(/log/g, 'Math.log')
          .replace(/(\d+)!/g, 'factorial($1)');

        setResult(eval(exp).toString());
      } catch (e) {
        setResult("Error");
      }
    } else if (value === 'C') {
      setExpression('');
      setResult('');
    } else {
      setExpression(expression + value);
    }
  };


  const buttons = [
    "7", "8", "9", "/", "sqrt",
    "4", "5", "6", "*", "pow",
    "1", "2", "3", "-", "log",
    "0", ".", "=", "+", "!",
    "sin", "cos", "tan", "(", ")",
    "C"
  ];

  return (
    <div className="calculator">
      <h2>Scientific Calculator</h2>
      <input type="text" value={expression} readOnly />
      <div className="output">Output: {result}</div>
      <div className="buttons">
        {buttons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
