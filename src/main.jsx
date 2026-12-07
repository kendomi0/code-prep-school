import { createRoot } from 'react-dom/client'
import "./shared/basic-page-setup.js";
import "./globals.css";
import App from './App'

createRoot(document.getElementById('root')).render(<App />)