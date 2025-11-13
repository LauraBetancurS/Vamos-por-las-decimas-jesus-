import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FieldList from "./pages/FieldList";
import Dex from "./pages/dex";

function App() {
  return (
    <>
      <Router>
        <Routes>
         
          <Route index element={<FieldList />} />

          
          <Route path="/field" element={<FieldList />} />
          <Route path="/dex" element={<Dex />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
