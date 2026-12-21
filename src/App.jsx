import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import './App.css'
import Home from './main'
import Capstone from './projects/capstone'
import Larpatime from './projects/larpatime'
import '@fontsource/space-grotesk/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/jetbrains-mono/400.css'
import Four04 from './404'
createRoot(document.getElementById('root')).render(
  <Router basename={import.meta.env.BASE_URL}>
    {/*<NewNav />*/}
    <Routes>
       <Route path="/" element={<Home />} />
      <Route path="/projects/capstone" element={<Capstone />} />
      <Route path="/projects/larpatime" element={<Larpatime />} />
      <Route path="*" element={<Four04 />} />
    </Routes>
  </Router>
)