import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useAuthStore from './stores/authStore';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Logs from './pages/Logs';
import Cards from './pages/Cards';
import FaceConfig from './pages/FaceConfig';
import Control from './pages/Control';

function App() {
  const initAuth = useAuthStore(state => state.initAuth);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/logs" replace />} />
          <Route path="logs" element={<Logs />} />
          <Route path="cards" element={<Cards />} />
          <Route path="face-config" element={<FaceConfig />} />
          <Route path="control" element={<Control />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      
      <Toaster position="top-right" />
    </BrowserRouter>
  );
}

export default App;
