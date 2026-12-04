import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './main'
import { BrowserRouter as Router, Routes, Route } from 'react-router';
createRoot(document.getElementById('root')).render(
  <Router>
    {/*<NewNav />*/}
    <Routes>
      <Route path="/" element={<Home />}/>
    </Routes>
  </Router>
);

