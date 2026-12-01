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
import { AnimatePresence, motion } from "motion/react";
const buttons = [
  ["AC", "±", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "⌫", "="],
];

export default function Calculator() {
  const [scientificMode, setScientificMode] = useState(false);
  const [activePage, setActivePage] = useState("calculator");
const [historySearch, setHistorySearch] = useState("");
const [theme, setTheme] = useState("dark");
const [defaultScientific, setDefaultScientific] = useState(false);
  const {
  hasUnclosedParenthesis,
  expression,
  liveResult,
  isThinking,
  handleInput,
  handleScientificInput,
  history,
  clearHistory,
  useHistoryItem,
  angleMode,
  setAngleMode,
} = useCalculator();

  return (
    <main className={`app-shell ${theme === "light" ? "light-theme" : ""}`}>
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Fancy Calculator home">
          <div className="brand-mark">
              <img src="/dr-logo.png" alt="DR Logo" />
          </div>
          <div className="brand-text">
            <strong>FANCY<span>.</span></strong>
            <small>CALCULATOR</small>
          </div>
        </a>

        <div className="sidebar-section">
          <span className="section-label">MENU</span>
          <nav className="side-nav">
            <button
  className={`nav-item ${activePage === "calculator" ? "active" : ""}`}
  type="button"
  onClick={() => setActivePage("calculator")}
>
  <CalculatorIcon size={18} />
  <span>Calculator</span>
  {activePage === "calculator" && <span className="active-indicator" />}
</button>

<button
  className={`nav-item ${activePage === "history" ? "active" : ""}`}
  type="button"
  onClick={() => setActivePage("history")}
>
  <History size={18} />
  <span>History</span>
  {activePage === "history" && <span className="active-indicator" />}
</button>

<button
  className={`nav-item ${activePage === "settings" ? "active" : ""}`}
  type="button"
  onClick={() => setActivePage("settings")}
>
  <Settings size={18} />
  <span>Settings</span>
  {activePage === "settings" && <span className="active-indicator" />}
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

        {activePage === "calculator" && (
  <div className="workspace">
          <section className="calculator-section">
            <div className="section-topline">
              <div>
                <span className="eyebrow">01 / WORKSPACE</span>
                <h2>Standard mode</h2>
              </div>
              <div className="calculator-mode-switch">
  <button
    type="button"
    className={`mode-option ${!scientificMode ? "active" : ""}`}
    onClick={() => setScientificMode(false)}
  >
    <CalculatorIcon size={15} />
    <span>Basic</span>
  </button>

  <button
    type="button"
    className={`mode-option ${scientificMode ? "active" : ""}`}
    onClick={() => setScientificMode(true)}
  >
    <Command size={15} />
    <span>Scientific</span>
    <span className="mode-new">PRO</span>
  </button>
</div>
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
                  <strong
  className={
  liveResult === "Error"
    ? "error-result"
    : liveResult === "Finish it..."
    ? "incomplete-result"
    : liveResult === "Close the parenthesis..."
    ? "parenthesis-result"
    : isThinking
    ? "thinking-result"
    : ""
}
>
  {isThinking ? "Thinking..." : liveResult}
</strong>
                </div>
              </div>
              <AnimatePresence initial={false}>
  {scientificMode && (
    <motion.div
      key="scientific-panel"
      className="scientific-panel-wrapper"
      initial={{ opacity: 0, height: 0, y: -12 }}
      animate={{ opacity: 1, height: "auto", y: 0 }}
      exit={{ opacity: 0, height: 0, y: -12 }}
      transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ overflow: "hidden" }}
    >
      <div className="scientific-panel-heading">
        <div>
  <span className="scientific-eyebrow">ADVANCED MODE</span>
  <h3>Scientific functions</h3>
</div>

<div className="angle-mode-switch">
  <button
    type="button"
    className={angleMode === "DEG" ? "active" : ""}
    onClick={() => setAngleMode("DEG")}
  >
    DEG
  </button>

  <button
    type="button"
    className={angleMode === "RAD" ? "active" : ""}
    onClick={() => setAngleMode("RAD")}
  >
    RAD
  </button>
</div>

        <span className="new-badge">
          <span className="new-badge-dot" />
          NEW
        </span>
      </div>

      <ScientificButtons
  onScientificInput={handleScientificInput}
  hasUnclosedParenthesis={hasUnclosedParenthesis}
/>
    </motion.div>
  )}
</AnimatePresence>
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
)}

{activePage === "history" && (
  <section className="page-panel history-page">
    <div className="page-panel-heading">
      <div>
        <span className="eyebrow">02 / ACTIVITY</span>
        <h2>Calculation history<span>.</span></h2>
        <p>Review and manage your previous calculations.</p>
      </div>

      <span className="history-count">
        {history.length} {history.length === 1 ? "RECORD" : "RECORDS"}
      </span>
    </div>

    <div className="history-toolbar">
      <input
        type="text"
        placeholder="Search calculations..."
        value={historySearch}
        onChange={(e) => setHistorySearch(e.target.value)}
      />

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

    <div className="full-history-list">
      {history.filter((item) =>
        `${item.expression} ${item.result}`
          .toLowerCase()
          .includes(historySearch.toLowerCase())
      ).length === 0 ? (
        <div className="history-empty">
          <History size={30} />
          <h4>No calculations found</h4>
          <p>Try another search or perform a new calculation.</p>
        </div>
      ) : (
        history
          .filter((item) =>
            `${item.expression} ${item.result}`
              .toLowerCase()
              .includes(historySearch.toLowerCase())
          )
          .map((item) => (
            <button
              className="full-history-item"
              key={item.id}
              type="button"
              onClick={() => {
                useHistoryItem(item);
                setActivePage("calculator");
              }}
            >
              <div>
                <span className="history-item-time">{item.time}</span>
                <strong>{item.expression}</strong>
              </div>

              <div className="full-history-result">
                <span>= {item.result}</span>
                <ArrowUpRight size={17} />
              </div>
            </button>
          ))
      )}
    </div>
  </section>
)}

{activePage === "settings" && (
  <section className="page-panel settings-page">
    <div className="page-panel-heading">
      <div>
        <span className="eyebrow">03 / PREFERENCES</span>
        <h2>Settings<span>.</span></h2>
        <p>Customize your calculator experience.</p>
      </div>
    </div>

    <div className="settings-group">
      <div className="settings-group-heading">
        <h3>Appearance</h3>
        <span>PERSONALIZATION</span>
      </div>

      <div className="setting-item">
        <div className="setting-description">
          <strong>Interface theme</strong>
          <p>Choose your preferred application appearance.</p>
        </div>

        <div className="setting-options">
          <button
            type="button"
            className={theme === "dark" ? "selected" : ""}
            onClick={() => setTheme("dark")}
          >
            Dark
          </button>

          <button
            type="button"
            className={theme === "light" ? "selected" : ""}
            onClick={() => setTheme("light")}
          >
            Light
          </button>
        </div>
      </div>
    </div>

    <div className="settings-group">
      <div className="settings-group-heading">
        <h3>Calculator preferences</h3>
        <span>WORKSPACE</span>
      </div>

      <div className="setting-item">
        <div className="setting-description">
          <strong>Default calculator mode</strong>
          <p>Choose which calculator mode opens by default.</p>
        </div>

        <div className="setting-options">
          <button
            type="button"
            className={!defaultScientific ? "selected" : ""}
            onClick={() => {
              setDefaultScientific(false);
              setScientificMode(false);
            }}
          >
            Basic
          </button>

          <button
            type="button"
            className={defaultScientific ? "selected" : ""}
            onClick={() => {
              setDefaultScientific(true);
              setScientificMode(true);
            }}
          >
            Scientific
          </button>
        </div>
      </div>
    </div>

        <div className="settings-footer">
      <span className="red-dot" />
      FANCY CALCULATOR · PERSONAL SETTINGS
    </div>
  </section>
)}

<footer className="app-footer">
  <span>© 2026 FANCY CALCULATOR</span>
  <span>DESIGNED BY <strong>DUSAN RISTIC</strong></span>
</footer>
      </section>
    </main>
  );
}
