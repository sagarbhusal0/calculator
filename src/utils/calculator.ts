// Calculator utility functions

export class CalculatorError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CalculatorError';
  }
}

// Convert degrees to radians
const toRadians = (degrees: number): number => degrees * (Math.PI / 180);

// Convert radians to degrees
const toDegrees = (radians: number): number => radians * (180 / Math.PI);

// Factorial function
export const factorial = (n: number): number => {
  if (n < 0) throw new CalculatorError('Factorial undefined for negative numbers');
  if (n > 170) throw new CalculatorError('Number too large');
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
};

// Scientific functions
export const scientificFunctions = {
  sin: (x: number) => Math.sin(toRadians(x)),
  cos: (x: number) => Math.cos(toRadians(x)),
  tan: (x: number) => Math.tan(toRadians(x)),
  asin: (x: number) => toDegrees(Math.asin(x)),
  acos: (x: number) => toDegrees(Math.acos(x)),
  atan: (x: number) => toDegrees(Math.atan(x)),
  sinh: (x: number) => Math.sinh(x),
  cosh: (x: number) => Math.cosh(x),
  tanh: (x: number) => Math.tanh(x),
  log: (x: number) => Math.log10(x),
  ln: (x: number) => Math.log(x),
  sqrt: (x: number) => Math.sqrt(x),
  cbrt: (x: number) => Math.cbrt(x),
  square: (x: number) => x * x,
  cube: (x: number) => x * x * x,
  pow: (base: number, exp: number) => Math.pow(base, exp),
  factorial: factorial,
  abs: (x: number) => Math.abs(x),
  exp: (x: number) => Math.exp(x),
};

// Constants
export const constants = {
  pi: Math.PI,
  e: Math.E,
};

// Format number for display
export const formatNumber = (num: number): string => {
  if (!isFinite(num)) {
    throw new CalculatorError('Invalid number');
  }
  
  // Scientific notation for very large or very small numbers
  if (Math.abs(num) >= 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
    return num.toExponential(6);
  }
  
  // Regular formatting with max 10 decimal places
  const str = num.toString();
  if (str.includes('.')) {
    const parts = str.split('.');
    if (parts[1].length > 10) {
      return num.toFixed(10).replace(/\.?0+$/, '');
    }
  }
  
  return str;
};

// Evaluate mathematical expression
export const evaluateExpression = (expression: string): number => {
  try {
    // Replace special symbols
    let expr = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, Math.PI.toString())
      .replace(/e/g, Math.E.toString())
      .replace(/√/g, 'Math.sqrt');

    // Handle scientific functions
    expr = expr
      .replace(/sin\(/g, `(${toRadians(1)} * Math.sin(`)
      .replace(/cos\(/g, `(${toRadians(1)} * Math.cos(`)
      .replace(/tan\(/g, `(${toRadians(1)} * Math.tan(`)
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(');

    // Evaluate using Function constructor (safer than eval)
    const result = new Function('return ' + expr)();
    
    if (!isFinite(result)) {
      throw new CalculatorError('Invalid result');
    }
    
    return result;
  } catch (error) {
    throw new CalculatorError('Invalid expression');
  }
};

// Memory operations
export class Memory {
  private value: number = 0;

  add(num: number): void {
    this.value += num;
  }

  subtract(num: number): void {
    this.value -= num;
  }

  recall(): number {
    return this.value;
  }

  clear(): void {
    this.value = 0;
  }

  hasValue(): boolean {
    return this.value !== 0;
  }
}
