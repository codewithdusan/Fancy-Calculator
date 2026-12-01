
type ScientificButtonsProps = {
  onScientificInput: (value: string) => void;
};

const scientificButtons = [
  { label: "sin", value: "sin(" },
  { label: "cos", value: "cos(" },
  { label: "tan", value: "tan(" },
  { label: "√", value: "sqrt(" },
  { label: "x²", value: "^2" },
  { label: "xʸ", value: "^" },
  { label: "log", value: "log10(" },
  { label: "ln", value: "log(" },
  { label: "π", value: "pi" },
  { label: "e", value: "e" },
  { label: "(", value: "(" },
  { label: ")", value: ")" },
  { label: "÷", value: "/" },
  { label: "Ans", value: "Ans" },
];

export default function ScientificButtons({
  onScientificInput,
}: ScientificButtonsProps) {
  return (
    <div className="scientific-buttons">
      {scientificButtons.map((button) => (
        <button
          key={button.label}
          type="button"
          className="scientific-key"
          onClick={() => onScientificInput(button.value)}
        >
          <span>{button.label}</span>
        </button>
      ))}
    </div>
  );
}
