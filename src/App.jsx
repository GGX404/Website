import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './main'
import Capstone from './projects/capstone'
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';

createRoot(document.getElementById('root')).render(
  <Router>
    {/*<NewNav />*/}
    <Routes basename="/Website">
      <Route path="/" element={<Home />}/>
      <Route path="/projects/capstone" element={<Capstone />}/>
    </Routes>
  </Router>
);

