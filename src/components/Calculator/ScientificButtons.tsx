
import {
  Radical,
  Superscript,
  Pi,
  Divide,
  Parentheses,
  Calculator,
} from "lucide-react";

type ScientificButtonsProps = {
  onScientificInput: (value: string) => void;
};

const scientificButtons = [
  { label: "sin", value: "sin(", icon: null },
  { label: "cos", value: "cos(", icon: null },
  { label: "tan", value: "tan(", icon: null },
  { label: "√", value: "sqrt(", icon: Radical },
  { label: "x²", value: "^2", icon: Superscript },
  { label: "xʸ", value: "^", icon: Superscript },
  { label: "log", value: "log10(", icon: null },
  { label: "ln", value: "log(", icon: null },
  { label: "π", value: "pi", icon: Pi },
  { label: "e", value: "e", icon: null },
  { label: "(", value: "(", icon: Parentheses },
  { label: ")", value: ")", icon: null },
  { label: "÷", value: "/", icon: Divide },
  { label: "Ans", value: "Ans", icon: Calculator },
];

export default function ScientificButtons({
  onScientificInput,
}: ScientificButtonsProps) {
  return (
    <div className="scientific-buttons">
      {scientificButtons.map((button) => {
        const Icon = button.icon;

        return (
          <button
            key={button.label}
            type="button"
            className="scientific-key"
            onClick={() => onScientificInput(button.value)}
          >
            {Icon && <Icon size={15} />}
            <span>{button.label}</span>
          </button>
        );
      })}
    </div>
  );
}
