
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
  const [isCalculated, setIsCalculated] = useState(false);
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

    const scope = {
      Ans: Number(result),
      sin: (x: number) => Math.sin((x * Math.PI) / 180),
      cos: (x: number) => Math.cos((x * Math.PI) / 180),
      tan: (x: number) => Math.tan((x * Math.PI) / 180),
    };

    const answer = evaluate(normalized, scope);

    if (typeof answer !== "number" || !Number.isFinite(answer)) {
      throw new Error("Invalid calculation");
    }

    return Number(answer.toPrecision(12)).toString();
  } catch {
    return "Error";
  }
}, [result]);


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

  const useHistoryItem = useCallback((item: HistoryItem) => {
    setExpression(item.result);
    setResult(item.result);
    setIsCalculated(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      if (/^[0-9]$/.test(key)) {
        handleInput(key);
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
      };

      const mappedKey = keyMap[key];

      if (mappedKey) {
        event.preventDefault();
        handleInput(mappedKey);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleInput]);
useEffect(() => {
  localStorage.setItem(
    "fancy-calculator-history",
    JSON.stringify(history)
  );
}, [history]);
  return {
    expression,
    result,
    handleInput,
    isCalculated,
    history,
    clearHistory,
    useHistoryItem,
    handleScientificInput,
  };
}
