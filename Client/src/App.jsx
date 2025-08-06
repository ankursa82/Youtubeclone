import './App.css'
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './components/Register';
import Channels from './components/Channels';

function App() {
 
  const [isVisible, setIsVisible] = useState(false);
  function openModal() {
    setIsVisible(true);
  }
  
  function closeModal() {
    setIsVisible(false);
  }
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register isVisible={isVisible} onClose={closeModal}/>} />
        <Route path="/channels" element={<Channels />} />
      </Routes>
    </Router>
  );
}

export default App;

