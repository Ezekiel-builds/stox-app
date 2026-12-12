import { useEffect } from 'react'
import Main from './components/Main'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn';
import { useUserStore } from './store/useUserStore';
import AOS from "aos";
import "aos/dist/aos.css";
import { Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  const initializeAuth = useUserStore((state) => state.initializeAuth);

  useEffect(() => {
    return initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out",
      once: true,
      offset: 80,
    })
  },[])

  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/signup" element={<SignUp/>} />
      <Route path="/login" element={<SignIn/>} />
    </Routes>
  )
}

export default App
