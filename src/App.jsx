import { useState, createContext, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/CustomNavbar'
import CustomButton from './components/CustomButton'
import LandingPage from './pages/landing_page'

export const LanguageContext = createContext();

export default function App() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") ?? "id";
  });

  useEffect(() => {
    // Saving the current language is set
    try {
          localStorage.setItem("language", language)
    } catch {
      // Ignore 
    }
    // Update the HTML Language Attribute
    document.documentElement.lang = language;
  }, [language])
  
  return (
    <LanguageContext.Provider value={{language, setLanguage}}>
      <div>
      <Navbar />  
      <LandingPage />
      </div>
    </LanguageContext.Provider>
  )
}


