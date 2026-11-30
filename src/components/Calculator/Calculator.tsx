import { useState } from "react";

import {
  Calculator as CalculatorIcon,
  History,
  Settings,
  Delete,
  Command,
  Code2,
  ArrowUpRight,
} from "lucide-react";

import { useCalculator } from "../../hooks/useCalculator";
import ScientificButtons from "./ScientificButtons";
const buttons = [
  ["AC", "±", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "⌫", "="],
];

export default function Calculator() {
  const [scientificMode, setScientificMode] = useState(false);
  const {
    expression,
    result,
    handleInput,
    handleScientificInput,
    history,
    clearHistory,
    useHistoryItem,
} = useCalculator();

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Fancy Calculator home">
          <div className="brand-mark">
            <span>D</span>
            <span>R</span>
          </div>
          <div className="brand-text">
            <strong>FANCY<span>.</span></strong>
            <small>CALCULATOR</small>
          </div>
        </a>

        <div className="sidebar-section">
          <span className="section-label">MENU</span>
          <nav className="side-nav">
            <button className="nav-item active" type="button">
              <CalculatorIcon size={18} />
              <span>Calculator</span>
              <span className="active-indicator" />
            </button>

            <button className="nav-item" type="button">
              <History size={18} />
              <span>History</span>
            </button>

            <button className="nav-item" type="button">
              <Settings size={18} />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-divider" />
          <a
            className="github-link"
            href="https://github.com/codewithdusan"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={17} />
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </a>

          <div className="sidebar-version">
            <span className="version-dot" />
            VERSION 1.0.0
          </div>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div className="page-heading">
            <div className="breadcrumb">
              HOME <span>/</span> <strong>CALCULATOR</strong>
            </div>
            <h1>Calculator<span>.</span></h1>
            <p>A clean space for precise calculations.</p>
          </div>

          <div className="topbar-right">
            <div className="system-status">
              <span className="status-dot" />
              ALL SYSTEMS NORMAL
            </div>
            <div className="topbar-divider" />
            <div className="topbar-avatar">DR</div>
          </div>
        </header>

        <div className="workspace">
          <section className="calculator-section">
            <div className="section-topline">
              <div>
                <span className="eyebrow">01 / WORKSPACE</span>
                <h2>Standard mode</h2>
              </div>
              <button
  className="mode-label mode-toggle"
  type="button"
  onClick={() => setScientificMode((current) => !current)}
>
  {scientificMode ? "SCIENTIFIC" : "BASIC"}
</button>
            </div>

            <div className="calculator-card">
              <div className="display">
                <div className="display-meta">
                  <span>EXPRESSION</span>
                  <span className="display-indicator">
                    <span />
                    READY
                  </span>
                </div>

                <div className="expression">{expression}</div>

                <div className="display-bottom">
                  <span className="result-label">RESULT</span>
                  <strong>
                    {result}
                    <span className="cursor">_</span>
                  </strong>
                </div>
              </div>
              {scientificMode && (
                  <ScientificButtons  onScientificInput={handleScientificInput}/>)}
              <div className="keypad">
                {buttons.flat().map((key, index) => (
                  <button
                    key={`${key}-${index}`}
                    className={[
                      "key",
                      ["÷", "×", "−", "+"].includes(key) ? "operator" : "",
                      key === "=" ? "equals" : "",
                      key === "AC" ? "clear" : "",
                      key === "⌫" ? "delete" : "",
                    ].filter(Boolean).join(" ")}
                    type="button"
                    onClick={() => handleInput(key)}
                  >
                    {key === "⌫" ? <Delete size={19} /> : key}
                  </button>
                ))}
              </div>

              <div className="calculator-footer">
                <div>
                  <Command size={14} />
                  <span>KEYBOARD SUPPORT</span>
                </div>
                <span>DECIMAL SYSTEM</span>
              </div>
            </div>

            <div className="bottom-note">
              <span className="note-line" />
              <p>Simple interface. Powerful calculations.</p>
            </div>
          </section>

          
<aside className="details-section">
  <div className="details-heading">
    <span className="eyebrow">02 / ACTIVITY</span>
    <div className="history-heading">
      <h3>History<span>.</span></h3>
      {history.length > 0 && (
        <button
          className="clear-history"
          type="button"
          onClick={clearHistory}
        >
          CLEAR ALL
        </button>
      )}
    </div>
  </div>

  <div className="history-list">
    {history.length === 0 ? (
      <div className="history-empty">
        <History size={28} />
        <h4>No calculations yet</h4>
        <p>Your recent calculations will appear here.</p>
      </div>
    ) : (
      history.map((item) => (
        <button
          className="history-item"
          key={item.id}
          type="button"
          onClick={() => useHistoryItem(item)}
        >
          <div className="history-item-top">
            <span>{item.time}</span>
            <ArrowUpRight size={14} />
          </div>
          <span className="history-expression">
            {item.expression}
          </span>
          <strong className="history-result">
            = {item.result}
          </strong>
        </button>
      ))
    )}
  </div>

  <div className="tech-card">
    <span className="eyebrow">BUILT WITH</span>
    <div className="tech-tags">
      <span>REACT</span>
      <span>TYPESCRIPT</span>
      <span>VITE</span>
    </div>
    <div className="tech-footer">
      <span>FANCY CALCULATOR</span>
      <span className="red-dot" />
    </div>
  </div>
</aside>

        </div>

        <footer className="app-footer">
          <span>© 2026 FANCY CALCULATOR</span>
          <span>DESIGNED WITH <strong>PRECISION</strong></span>
        </footer>
      </section>
    </main>
  );
}
