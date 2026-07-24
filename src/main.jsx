import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

if (window.location.search.includes('noanim')) {
  document.documentElement.classList.add('noanim')
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
