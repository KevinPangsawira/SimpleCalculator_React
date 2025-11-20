import { useState } from 'react'
import Calculator from './Calculator'
import Support from './Support';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return(
    <>
      {/* <Calculator/> */}
      <Router>
            <Routes>
                <Route path="/" element={<Calculator />} />
                <Route path="/support" element={<Support />} />
            </Routes>
        </Router>
    </>
  );
}

export default App
