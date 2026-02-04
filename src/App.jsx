import "./App.css";

function addLogEntry(text, success = true) {
  const log = document.getElementById("log");
  if (!log) return;

  const entry = document.createElement("div");
  entry.className = "log-entry";
  entry.style.color = success ? "#7CFC00" : "#FF6347";
  entry.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
  log.appendChild(entry);
  log.scrollTop = log.scrollHeight;
}

async function send(prefix) {
  const ip = document.getElementById("ip").value.trim();
  const speed = document.getElementById("speed").value;

  if (!ip) {
    addLogEntry("No IP set", false);
    return;
  }

  const cmd = prefix + speed;
  const url = `http://${ip}/data?cmd=${cmd}`;

  addLogEntry(`Sending ${cmd} to ${ip} ...`);

  try {
    const res = await fetch(url);
    res.ok
      ? addLogEntry(`✓ Sent ${cmd}`)
      : addLogEntry(`✗ Error ${res.status}`, false);
  } catch {
    addLogEntry(`✗ Failed to reach ${ip}`, false);
  }
}

async function sendStop() {
  const ip = document.getElementById("ip").value.trim();
  if (!ip) {
    addLogEntry("No IP set", false);
    return;
  }

  const url = `http://${ip}/data?cmd=b`;
  addLogEntry(`Sending stop to ${ip} ...`);

  try {
    const res = await fetch(url);
    res.ok
      ? addLogEntry("✓ Motor stopped")
      : addLogEntry(`✗ Error ${res.status}`, false);
  } catch {
    addLogEntry(`✗ Failed to reach ${ip}`, false);
  }
}

function App() {
  return (
    <>
      <h1 className="app-title">Motor & Brush Control</h1>

      <div className="app-container">
        {/* IP CARD */}
        <div className="card ip-card">
          <label className="label">Device IP Address</label>
          <input
            id="ip"
            className="ip-input"
            type="text"
            placeholder="e.g. 192.168.4.1"
          />
        </div>

        {/* DRIVE MOTOR */}
        <div className="card motor-card">
          <h2 className="card-title">Drive Motor</h2>

          <label className="label">
            Speed: <span id="speedVal">128</span>
          </label>

          <input
            id="speed"
            className="speed-slider"
            type="range"
            min="0"
            max="255"
            defaultValue="128"
            onInput={(e) =>
              (document.getElementById("speedVal").textContent = e.target.value)
            }
          />

          <div className="button-group">
            <button className="btn btn-forward" onClick={() => send("f")}>
              Forward
            </button>
            <button className="btn btn-reverse" onClick={() => send("r")}>
              Reverse
            </button>
            <button className="btn btn-stop" onClick={sendStop}>
              Stop
            </button>
          </div>
        </div>

        {/* COMMAND LOG */}
        <div className="card log-card">
          <h2 className="card-title">Command Log</h2>
          <div id="log" className="log-content"></div>
        </div>
      </div>
    </>
  );
}

export default App;
