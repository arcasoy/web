import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Scene from "./Scene";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Scene />}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
