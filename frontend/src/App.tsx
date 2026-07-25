import './index.css'
import {Routes, Route, Navigate} from 'react-router-dom';

// components imports
import Login from './components/users/Login'
import MainDashboard from './components/dashboard/MainDashboard';
import { useAuth } from './components/context/AuthContext';

function App() {
  const { isAuthenticated } = useAuth();
  return (
    <Routes>
      <Route path='/login' element={isAuthenticated ? <Navigate to='/dashboard' replace/> : <Login/>}/>
      <Route path='/dashboard' element={<MainDashboard/>}/>
    </Routes>
  )
}

export default App
