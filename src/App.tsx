import React from 'react';
import { Routes, Route } from 'react-router';
import Login from './Pages/authPages/login';
import Register from './Pages/authPages/Register';
import Dashboard from './Pages/DashBoard/dashboard';
import { AudioProvider } from './context/AudioContext';
import './App.css';

function App() {
  return (
    <AudioProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>
    </AudioProvider>
  );
}

export default App;
