
import {
  Calculator as CalculatorIcon,
  History,
  Settings,
  Delete,
  Sun,
  Moon,
  Command,
  Sparkles,
  Clock3,
  ChevronRight,
  MoreHorizontal
} from "lucide-react";

const buttons = [
  ["AC", "±", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["⌫", "0", ".", "="],
];

export default function Calculator() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <CalculatorIcon size={23} />
          </div>
          <div>
            <h2>FANCY<span>.</span></h2>
            <small>CALCULATOR</small>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="side-nav">
          <button className="nav-item active">
            <CalculatorIcon size={19} />
            <span>Calculator</span>
            <ChevronRight size={16} className="nav-arrow" />
          </button>

          <button className="nav-item">
            <History size={19} />
            <span>History</span>
          </button>

          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="pro-card">
            <Sparkles size={20} />
            <h3>Precision mode</h3>
            <p>Designed for accurate calculations.</p>
            <span>PRO EDITION</span>
          </div>

          <div className="profile">
            <div className="profile-avatar">FC</div>
            <div>
              <strong>Fancy User</strong>
              <small>Personal workspace</small>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">WORKSPACE / <span>CALCULATOR</span></div>
            <h1>Calculator</h1>
          </div>

          <div className="topbar-actions">
            <div className="status">
              <span className="status-dot"></span>
              SYSTEM ONLINE
            </div>
            <button className="icon-button" aria-label="Light mode">
              <Sun size={19} />
            </button>
            <button className="icon-button selected" aria-label="Dark mode">
              <Moon size={19} />
            </button>
          </div>
        </header>

        <div className="calculator-layout">
          <div className="calculator-panel">
            <div className="panel-header">
              <div>
                <span className="eyebrow">STANDARD MODE</span>
                <h2>Let's calculate<span>.</span></h2>
              </div>
              <button className="icon-button" aria-label="More options">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="display">
              <div className="display-top">
                <span>YOUR EXPRESSION</span>
                <span className="display-mode">DEG</span>
              </div>

              <div className="expression">128 × 24</div>
              <div className="result">
                <span>=</span> 3,072
              </div>

              <div className="display-footer">
                <span><span className="tiny-dot"></span> Ready for input</span>
                <span>DECIMAL</span>
              </div>
            </div>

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
                  ].join(" ")}
                >
                  {key === "⌫" ? <Delete size={20} /> : key}
                </button>
              ))}
            </div>

            <div className="keyboard-hint">
              <Command size={14} />
              <span>KEYBOARD SUPPORTED</span>
              <span className="hint-right">PRESS ENTER TO CALCULATE</span>
            </div>
          </div>

          <aside className="right-panel">
            <div className="info-card">
              <div className="info-heading">
                <div>
                  <span className="eyebrow">OVERVIEW</span>
                  <h3>Quick stats</h3>
                </div>
                <Sparkles size={19} />
              </div>

              <div className="stat-item">
                <span>Today's calculations</span>
                <strong>24</strong>
              </div>
              <div className="stat-item">
                <span>Last calculation</span>
                <strong>3,072</strong>
              </div>
              <div className="stat-item">
                <span>Current precision</span>
                <strong>12 digits</strong>
              </div>
            </div>

            <div className="info-card history-card">
              <div className="info-heading">
                <div>
                  <span className="eyebrow">RECENT ACTIVITY</span>
                  <h3>Recent history</h3>
                </div>
                <History size={19} />
              </div>

              <div className="history-item">
                <div>
                  <span>128 × 24</span>
                  <small>Just now</small>
                </div>
                <strong>3,072</strong>
              </div>

              <div className="history-item">
                <div>
                  <span>450 ÷ 9</span>
                  <small>2 minutes ago</small>
                </div>
                <strong>50</strong>
              </div>

              <div className="history-item">
                <div>
                  <span>75 + 125</span>
                  <small>5 minutes ago</small>
                </div>
                <strong>200</strong>
              </div>

              <button className="view-history">
                View all history <ChevronRight size={15} />
              </button>
            </div>

            <div className="tip-card">
              <Sparkles size={20} />
              <div>
                <strong>Pro tip</strong>
                <p>Use your keyboard for faster calculations.</p>
              </div>
            </div>
          </aside>
        </div>

        <footer className="app-footer">
          <span>FANCY CALCULATOR <span className="footer-red">●</span> VERSION 1.0</span>
          <span><Clock3 size={13} /> BUILT FOR PRECISION</span>
        </footer>
      </section>
    </main>
  );
}
