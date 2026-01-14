import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Outlet } from 'react-router-dom'
import Login from './components/Login';
import HateSpeechDetector from './pages/Hatespeechdetector.jsx';

function App() {

  return (
    <>
     <div>
      <Router>
        <Routes>
          <Route path="/" element={<HateSpeechDetector />} />
          <Route path="/about" element={<h1>About Page</h1>} />
          <Route path="/contact" element={<h1>Contact Page</h1>} />
          <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
          <Route path="/profile" element={<h1>Profile Page</h1>} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
      </Router>
     </div>
    </>
  )
} 

export default App
