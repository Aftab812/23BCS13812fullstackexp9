import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://<BACKEND-ALB-DNS-NAME>/") // Replace with your backend ALB endpoint
      .then(res => res.text())
      .then(data => setMessage(data))
      .catch(err => setMessage("Error connecting to backend"));
  }, []);

  return (
    <div className="App">
      <h1>🚀 Full Stack App on AWS</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
