import './index.css'
import {Routes, Route, Navigate} from 'react-router-dom';

// components
import Loading from './components/ui/Loading';
import Login from './components/authentication/Login'
import MainDashboard from './components/dashboard/MainDashboard';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/authentication/ProtectedRoute';
import SamplesOverview from './components/samples/SamplesOverview';

// user context
import { useAuth } from './components/context/AuthContext';

function App() {
  const { isAuthenticated, loading } = useAuth();
  if (loading)  {
    return (
      <>
      <Loading message='Cargando ModuLIMS'/>
      </>
    )
  }
  return (
    <Routes>
      {/* public routes */}
      <Route path='/login' element={isAuthenticated ? <Navigate to='/dashboard' replace/> : <Login/>} />
      
      {/* protected routes */}
      <Route element={<ProtectedRoute />}>
        {/* main layout to contain the app UI shell*/}
        <Route element={<MainLayout />}>
          <Route path='/dashboard' element={<MainDashboard />}/>
          <Route path='/samples-overview'element={<SamplesOverview />}/>
        </Route>
      </Route>

      {/* fallback route */}
      <Route path='*'
      element={isAuthenticated ? <Navigate to='/dashboard' replace/> : <Login />} />
    </Routes>
  )
}

export default App
