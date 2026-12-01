
import { useState } from "react";
import { createPortal } from "react-dom";

type ScientificButtonsProps = {
  onScientificInput: (value: string) => void;
  hasUnclosedParenthesis: boolean;
};

const scientificButtons = [
  { label: "sin", value: "sin(", name: "Sine", description: "Calculates the sine of an angle in degrees. Example: sin(30) = 0.5" },
  { label: "cos", value: "cos(", name: "Cosine", description: "Calculates the cosine of an angle in degrees. Example: cos(60) = 0.5" },
  { label: "tan", value: "tan(", name: "Tangent", description: "Calculates the tangent of an angle in degrees. Example: tan(45) = 1" },
  { label: "asin", value: "asin(", name: "Inverse Sine", description: "Returns the angle whose sine is the given number." },
  { label: "acos", value: "acos(", name: "Inverse Cosine", description: "Returns the angle whose cosine is the given number." },
  { label: "atan", value: "atan(", name: "Inverse Tangent", description: "Returns the angle whose tangent is the given number." },
  { label: "sinh", value: "sinh(", name: "Hyperbolic Sine", description: "Calculates the hyperbolic sine. Formula: (eˣ − e⁻ˣ) / 2" },
  { label: "cosh", value: "cosh(", name: "Hyperbolic Cosine", description: "Calculates the hyperbolic cosine. Formula: (eˣ + e⁻ˣ) / 2" },
  { label: "tanh", value: "tanh(", name: "Hyperbolic Tangent", description: "Calculates the hyperbolic tangent of a number." },
  { label: "√", value: "sqrt(", name: "Square Root", description: "Calculates the square root of a number. Example: √25 = 5" },
  { label: "x²", value: "^2", name: "Square", description: "Raises a number to the power of 2." },
  { label: "x³", value: "^3", name: "Cube", description: "Raises a number to the power of 3." },
  { label: "xʸ", value: "^", name: "Power", description: "Raises a number to any specified exponent." },
  { label: "x!", value: "!", name: "Factorial", description: "Multiplies all positive integers up to the given number. Example: 5! = 120" },
  { label: "1/x", value: "1/(", name: "Reciprocal", description: "Calculates the inverse of a number. Example: 1/4 = 0.25" },
  { label: "10ˣ", value: "10^", name: "Power of Ten", description: "Raises 10 to the specified exponent." },
  { label: "log", value: "log10(", name: "Common Logarithm", description: "Calculates the logarithm with base 10." },
  { label: "ln", value: "log(", name: "Natural Logarithm", description: "Calculates the natural logarithm with base e." },
  { label: "π", value: "pi", name: "Pi Constant", description: "Inserts Pi (π), approximately 3.14159265." },
  { label: "e", value: "e", name: "Euler's Number", description: "Inserts Euler's number, approximately 2.71828183." },
  { label: "(", value: "(", name: "Open Parenthesis", description: "Starts a grouped mathematical expression." },
  { label: ")", value: ")", name: "Close Parenthesis", description: "Closes a grouped mathematical expression." },
  { label: "÷", value: "/", name: "Division", description: "Divides one number by another." },
  { label: "Ans", value: "Ans", name: "Previous Answer", description: "Inserts the result of your previous calculation." },
];

export default function ScientificButtons({
  onScientificInput,
  hasUnclosedParenthesis,
}: ScientificButtonsProps) {
  const [tooltip, setTooltip] = useState<{
    name: string;
    description: string;
    top: number;
    left: number;
  } | null>(null);

  const showTooltip = (
    event: React.MouseEvent<HTMLDivElement>,
    button: (typeof scientificButtons)[number]
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const tooltipWidth = 230;
    const tooltipHeight = 110;

    const left = Math.max(
      tooltipWidth / 2 + 8,
      Math.min(
        rect.left + rect.width / 2,
        window.innerWidth - tooltipWidth / 2 - 8
      )
    );

    const showBelow =
      rect.bottom + tooltipHeight + 12 < window.innerHeight;

    const top = showBelow
      ? rect.bottom + 10
      : Math.max(8, rect.top - tooltipHeight - 10);

    setTooltip({
      name: button.name,
      description: button.description,
      top,
      left,
    });
  };

  return (
    <>
      <div className="scientific-buttons">
        {scientificButtons.map((button) => (
          <div
            className="scientific-key-wrapper"
            key={button.label}
            onMouseEnter={(event) => showTooltip(event, button)}
            onMouseLeave={() => setTooltip(null)}
            onFocus={() => {
  const rect = document.activeElement?.getBoundingClientRect();

  if (rect) {
    setTooltip({
      name: button.name,
      description: button.description,
      top: rect.bottom + 10,
      left: rect.left + rect.width / 2,
    });
  }
}}
            onBlur={() => setTooltip(null)}
          >
            <button
              type="button"
              className={`scientific-key ${
  button.value === ")" && hasUnclosedParenthesis
    ? "parenthesis-highlight"
    : ""
}`}
              onClick={() => onScientificInput(button.value)}
              aria-label={`${button.name}: ${button.description}`}
            >
              <span>{button.label}</span>
            </button>
          </div>
        ))}
      </div>

      {tooltip &&
        createPortal(
          <div
            className="scientific-tooltip floating-tooltip"
            style={{
              position: "fixed",
              top: tooltip.top,
              left: tooltip.left,
              transform: "translateX(-50%)",
            }}
          >
            <strong>{tooltip.name}</strong>
            <p>{tooltip.description}</p>
          </div>,
          document.body
        )}
    </>
  );
}
