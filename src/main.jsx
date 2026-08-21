import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Pages/Home.jsx'
import Header from './Common/Login.jsx'
import Footer from './Common/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <App></App>
  </StrictMode>,
)
