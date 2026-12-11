import { useState, useContext, createContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/CustomNavbar'
import CustomButton from './components/CustomButton'
import LandingPage from './pages/landing_page'

export const LanguageContext = createContext();

export default function App() {
  const [language, setLanguage] = useState("id");
  
  return (
    <LanguageContext.Provider value={{language, setLanguage}}>
      <div>
      <Navbar />
      <LandingPage />
      </div>
    </LanguageContext.Provider>
  )
}


