import { useState, useRef } from "react";
 
export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);
 
  function tick(current: number) {
    const next = current + 1;
    setSeconds(next);
    timeoutId.current = setTimeout(() => tick(next), 1000);
  }
 
  function stop() {
    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
      timeoutId.current = null;
    }
    setRunning(false);
  }
 
  function start() {
    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
      timeoutId.current = null;
    }
    setSeconds(0);
    setRunning(true);
    timeoutId.current = setTimeout(() => tick(0), 1000);
  }
 
  function reset() {
    stop();
    setSeconds(0);
  }
 
  return (
    <div className="device">
      <div className="eyebrow">
        <span className={`dot ${running ? "live" : ""}`}></span>
        <span>{running ? "Running" : "Idle"}</span>
      </div>
 
      <div className="readout">{seconds}</div>
      <div className="unit">seconds elapsed</div>
 
      <div className="controls">
        <button className={running ? "running" : ""} onClick={start}>
          {running ? "Restart" : "Start"}
        </button>
        <button onClick={reset}>Reset</button>
      </div>
 
      <div className="note">
        Restarting while running cancels the previous run.
      </div>
    </div>
  );
}
