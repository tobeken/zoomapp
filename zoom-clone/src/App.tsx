import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Settings from './pages/Settings'
import Meeting from './pages/Meeting'
import { useEffect, useState } from 'react';
import { useSetAtom } from 'jotai'
import { currentUserAtom } from './modules/auth/current-user.state'
import { authRepository } from './modules/auth/auth.repository'
import AuthGuard from './components/AuthGuard'

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const setCurrentUser = useSetAtom(currentUserAtom);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    try{
      const user = await authRepository.getCurrentUser();
      setCurrentUser(user);
    }catch(error){
      console.error(error);

    }finally{
      setIsLoading(false);
    }
    
  };

  if(isLoading) return <div>Loading...</div>;

  return (
  <BrowserRouter>
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      <Route path="/" element={<AuthGuard />}>
        <Route index element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/meetings/:id" element={<Meeting />} />
      </Route>
    </Routes>
  </BrowserRouter>
  )
}

export default App
