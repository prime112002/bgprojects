import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [color, setColor] = useState("white");

  return (
    <>
      <div
        className="h-screen flex flex-col items-center justify-center"
        style={{ backgroundColor: color }}
      >
        <h1 className="text-2xl font-bold mb-6">Background Color Changer</h1>

        <div className="flex gap-4">
          <button
            onClick={() => setColor("red")}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Red
          </button>

          <button
            onClick={() => setColor("blue")}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Blue
          </button>

          <button
            onClick={() => setColor("green")}
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            Green
          </button>

          <button
            onClick={() => changeColor("yellow")}
            className="px-4 py-2 bg-yellow-500 text-black rounded"
          >
            Yellow
          </button>

          <button
            onClick={() => changeColor("white")}
            className="px-4 py-2 bg-gray-200 text-black rounded"
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
