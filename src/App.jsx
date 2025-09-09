import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // ---------- CLOCK ----------
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // ---------- STOPWATCH ----------
  const [swTime, setSwTime] = useState(0);
  const [swRunning, setSwRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (swRunning) {
      interval = setInterval(() => setSwTime((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [swRunning]);

  // ---------- TIMER ----------
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (timerRunning && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timer]);

  return (
    <div className="container">
      <h1>⏰ Clock App</h1>

      {/* Clock */}
      <div className="card clock">
        <h2>Clock</h2>
        <p>{time.toLocaleTimeString()}</p>
      </div>

      {/* Stopwatch */}
      <div className="card stopwatch">
        <h2>Stopwatch</h2>
        <p>{swTime}s</p>
        <button onClick={() => setSwRunning(true)}>Start</button>
        <button onClick={() => setSwRunning(false)}>Stop</button>
        <button onClick={() => setSwTime(0)}>Reset</button>
      </div>

      {/* Timer */}
      <div className="card timer">
        <h2>Timer</h2>
        <p>{timer}s</p>
        <input
          type="number"
          placeholder="Enter seconds"
          onChange={(e) => setTimer(Number(e.target.value))}
        />
        <div>
          <button onClick={() => setTimerRunning(true)}>Start</button>
          <button onClick={() => setTimerRunning(false)}>Pause</button>
          <button onClick={() => setTimer(0)}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;
