import { useEffect, useState } from "react";
import "./Loader.css";

function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-container">

      <h1>Prakayush</h1>
      <p>Loading Portfolio...</p>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <span className="percentage">{progress}%</span>

    </div>
  );
}

export default Loader;