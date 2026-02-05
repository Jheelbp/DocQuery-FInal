import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from './HomePage';
import Ai from './Ai';

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/Ai" element={<Ai />} />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
