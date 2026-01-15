import React from 'react';
import logo from './logo.svg';
import './App.css';
import {  Routes, Route } from "react-router";
import Login from "./Pages/authPages/login";
import Register from "./Pages/authPages/Register";
import Dashboard from './Pages/DashBoard/dashboard';


function App() {
  return (
    <>
          <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Register" element={<Register />} />
 
        <Route
          path="/Dashboard"
          element={<Dashboard />}
        />

      </Routes>
    
    </>
  );
}

export default App;
