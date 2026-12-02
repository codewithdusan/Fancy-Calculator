
import { useState, useCallback, useEffect } from "react";
import { evaluate } from "mathjs";

export type HistoryItem = {
  id: number;
  expression: string;
  result: string;
  time: string;
};

export function useCalculator() {
  const [expression, setExpression] = useState("0");
  const [result, setResult] = useState("0");
  const [memory, setMemory] = useState(0);
  const [liveResult, setLiveResult] = useState("0");
  const [isThinking, setIsThinking] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [angleMode, setAngleMode] = useState<"DEG" | "RAD">("DEG");
  const [history, setHistory] = useState<HistoryItem[]>(() => {
  try {
    const savedHistory = localStorage.getItem("fancy-calculator-history");
    return savedHistory ? JSON.parse(savedHistory) as HistoryItem[] : [];
  } catch {
    return [];
  }
});

 

const calculate = useCallback((value: string) => {
  try {
    const normalized = value
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-");

   const toRadians = (x: number) =>
  angleMode === "DEG" ? (x * Math.PI) / 180 : x;

const toAngle = (x: number) =>
  angleMode === "DEG" ? (x * 180) / Math.PI : x;

const scope = {
  Ans: Number(result),

  sin: (x: number) => Math.sin(toRadians(x)),
  cos: (x: number) => Math.cos(toRadians(x)),
  tan: (x: number) => Math.tan(toRadians(x)),

  asin: (x: number) => toAngle(Math.asin(x)),
  acos: (x: number) => toAngle(Math.acos(x)),
  atan: (x: number) => toAngle(Math.atan(x)),

  sinh: (x: number) => Math.sinh(x),
  cosh: (x: number) => Math.cosh(x),
  tanh: (x: number) => Math.tanh(x),
};

    const answer = evaluate(normalized, scope);

    if (typeof answer !== "number" || !Number.isFinite(answer)) {
      throw new Error("Invalid calculation");
    }

    return Number(answer.toPrecision(12)).toString();
  } catch {
    return "Error";
  }
}, [result, angleMode]);


  const handleInput = useCallback(
    (key: string) => {
      if (key === "AC") {
        setExpression("0");
        setResult("0");
        setIsCalculated(false);
        return;
      }

      if (key === "⌫") {
        setExpression((current) =>
          current.length <= 1 ? "0" : current.slice(0, -1)
        );
        setIsCalculated(false);
        return;
      }

      if (key === "=") {
        const currentExpression = expression;
        const answer = calculate(currentExpression);

        setResult(answer);

        if (answer !== "Error") {
          setHistory((current) => [
            {
              id: Date.now(),
              expression: currentExpression,
              result: answer,
              time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
            ...current,
          ].slice(0, 10));

          setExpression(answer);
        }

        setIsCalculated(true);
        return;
      }

      if (key === "±") {
        setExpression((current) =>
          current.startsWith("-") ? current.slice(1) : `-${current}`
        );
        setIsCalculated(false);
        return;
      }

      if (key === "%") {
        setExpression((current) => {
          const value = Number(current);

          return Number.isFinite(value)
            ? (value / 100).toString()
            : current;
        });

        setIsCalculated(false);
        return;
      }

      if (key === ".") {
        setExpression((current) => {
          const parts = current.split(/[+\-×÷]/);
          const lastPart = parts[parts.length - 1];

          return lastPart.includes(".") ? current : `${current}.`;
        });

        setIsCalculated(false);
        return;
      }

      if (["+", "−", "×", "÷"].includes(key)) {
        setExpression((current) => `${current}${key}`);
        setIsCalculated(false);
        return;
      }

      setExpression((current) => {
        if (isCalculated) {
          setResult("0");
          setIsCalculated(false);
          return key;
        }

        return current === "0" ? key : `${current}${key}`;
      });
    },
    [calculate, expression, isCalculated]
  );
const handleScientificInput = useCallback((value: string) => {
  if (value === "Ans") {
    setExpression((current) =>
      current === "0" || isCalculated
        ? result
        : `${current}${result}`
    );
    setIsCalculated(false);
    return;
  }

  setExpression((current) => {
    const base = isCalculated ? "0" : current;

    if (base === "0" && /^[0-9.]$/.test(value)) {
      return value;
    }

    return base === "0" ? value : `${base}${value}`;
  });

  setIsCalculated(false);
}, [isCalculated, result]);
  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);
const memoryClear = useCallback(() => {
  setMemory(0);
}, []);

const memoryRecall = useCallback(() => {
  setExpression(memory.toString());
  setResult(memory.toString());
  setIsCalculated(false);
}, [memory]);

const memoryStore = useCallback(() => {
  const answer = calculate(expression);

  if (answer !== "Error") {
    setMemory(Number(answer));
  }
}, [calculate, expression]);

const memoryAdd = useCallback(() => {
  const answer = calculate(expression);

  if (answer !== "Error") {
    setMemory((current) => current + Number(answer));
  }
}, [calculate, expression]);

const memorySubtract = useCallback(() => {
  const answer = calculate(expression);

  if (answer !== "Error") {
    setMemory((current) => current - Number(answer));
  }
}, [calculate, expression]);
  const useHistoryItem = useCallback((item: HistoryItem) => {
    setExpression(item.result);
    setResult(item.result);
    setIsCalculated(true);
  }, []);

  
useEffect(() => {
  const handleKeyDown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;

if (
  target instanceof HTMLInputElement ||
  target instanceof HTMLTextAreaElement ||
  target.isContentEditable
) {
  return;
}
    const key = event.key.toLowerCase();

    const scientificKeys: Record<string, string> = {
      s: "sin(",
      c: "cos(",
      t: "tan(",
      p: "pi",
      e: "e",
    };

    if (scientificKeys[key]) {
      event.preventDefault();
      handleScientificInput(scientificKeys[key]);
      return;
    }

    const keyMap: Record<string, string> = {
      "*": "×",
      "/": "÷",
      "-": "−",
      "+": "+",
      ".": ".",
      ",": ".",
      Enter: "=",
      "=": "=",
      Backspace: "⌫",
      Escape: "AC",
      "%": "%",
      "(": "(",
      ")": ")",
    };

    if (/^[0-9]$/.test(key)) {
      handleInput(key);
      return;
    }

    if (keyMap[event.key]) {
      event.preventDefault();
      handleInput(keyMap[event.key]);
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [handleInput, handleScientificInput]);

useEffect(() => {
  localStorage.setItem(
    "fancy-calculator-history",
    JSON.stringify(history)
  );
}, [history]);
useEffect(() => {
  if (!expression || expression === "0") {
    setLiveResult("0");
    setIsThinking(false);
    return;
  }

  const normalized = expression.trim();

  const openParentheses =
  (normalized.match(/\(/g) || []).length;

const closeParentheses =
  (normalized.match(/\)/g) || []).length;

const hasUnclosedParenthesis =
  openParentheses > closeParentheses;

const incompleteExpression =
  /[+\-−×÷*/^.]$/.test(normalized) ||
  /\($/.test(normalized);
  if (hasUnclosedParenthesis && !incompleteExpression) {
  setLiveResult("Close the parenthesis...");
  setIsThinking(false);
  return;
}

  if (incompleteExpression) {
    setLiveResult("Finish it...");
    setIsThinking(false);
    return;
  }

  setIsThinking(true);

  const timeout = setTimeout(() => {
    const answer = calculate(expression);

    setLiveResult(answer);
    setIsThinking(false);
  }, 1000);

  return () => clearTimeout(timeout);
}, [expression, calculate]);
  return {
    hasUnclosedParenthesis:
  (expression.match(/\(/g) || []).length >
  (expression.match(/\)/g) || []).length,
    liveResult,
    isThinking,
    expression,
    result,
    handleInput,
    isCalculated,
    history,
    clearHistory,
    useHistoryItem,
    handleScientificInput,
    angleMode,
    setAngleMode,
    memory,
    memoryClear,
    memoryRecall,
    memoryStore,
    memoryAdd,
    memorySubtract,
  };
}
