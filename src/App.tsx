import { Exercise } from "./pages/Exercise";
import { Warmup } from "./pages/Warmup";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/warmup" element={<Warmup />} />
          <Route path="/exercise" element={<Exercise />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
