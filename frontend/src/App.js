import React, { useEffect } from "react";
import { testAPI } from "./services/api";

function App() {
  useEffect(() => {
    testAPI(); // check backend connection
  }, []);

  return (
    <div className="App">
      <h1>WorkPulse Frontend Connected to Backend ✅</h1>
    </div>
  );
}

export default App;