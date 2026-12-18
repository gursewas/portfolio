import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AgentChat from './pages/AgentChat.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Distinct keys so switching pages remounts App and re-runs its effects */}
        <Route path="/" element={<App key="home" />} />
        <Route path="/projects" element={<App key="projects" page="projects" />} />
        <Route path="/projects/:slug" element={<App key="projects" page="projects" />} />
        <Route path="/agent" element={<AgentChat />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
