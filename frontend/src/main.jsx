import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeContextProvider } from './context/ThemeContext.jsx'
import { StudentContextProvider } from './context/StudentContext.jsx'
import { AuthContextProvider } from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeContextProvider>
      <StudentContextProvider>
        <AuthContextProvider>
          <App />
        </AuthContextProvider>
      </StudentContextProvider>
    </ThemeContextProvider>
  </StrictMode>,
)
