import { useState, createContext, useEffect } from 'react'
import './App.css'
import Navbar from './components/CustomNavbar'
import LandingPage from './pages/landing_page'
import { Routes, Route, BrowserRouter , useLocation} from 'react-router-dom';
import ProductPage from './pages/product_page'
import ReviewPage from './pages/review_page'
import AboutPage from './pages/about_page'
import MaintenancePage from './pages/maintenance_page'
import { LanguageContext } from './LanguageContext';
import { PathContext } from './PathContext';
import CustomFooter from './components/CustomFooter';

function AppContent() {
  const location = useLocation();
  const [currentPath, setCurrentPath] = useState(location.pathname);

useEffect(() => {
  setCurrentPath(location.pathname);
}, [location.pathname])
  
  return (
    <PathContext.Provider value={{currentPath, setCurrentPath}}>
      <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/reviews" element={<ReviewPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
        </Routes>
        <CustomFooter />
    </PathContext.Provider>
  )
}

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
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </div>
    </LanguageContext.Provider>
  )
}


