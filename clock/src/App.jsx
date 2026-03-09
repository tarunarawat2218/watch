import { useState } from "react";
import "./App.css";
import DigitalWatch from "./Components/DigitalWatch";
import AnalogWatch from "./Components/AnalogWatch";

function App() {
  const [watchType, setWatchType] = useState("analog");

  return (
    <>
      <div>
        <h1 style={{ textAlign: "center", marginTop: "10rem" }}>
          This is Digital and Analog Watch App
        </h1>

        <select
          style={{ display: "block", margin: "2rem auto", padding: "1rem 3rem" }}
          onChange={(e) => setWatchType(e.target.value)}
        >
          <option value="digital">Digital Watch</option>
          <option value="analog">Analog Watch</option>
        </select>

        {watchType === "digital" ? <DigitalWatch /> : <AnalogWatch />}
      </div>
    </>
  );
}

export default App;