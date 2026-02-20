import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/Auth/PrivateRoute';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import MinhasBolsas from './components/Bolsas/MinhasBolsas';
import MinhasBeneficios from './components/Beneficios/MinhasBeneficios';
import SolicitarBolsa from './components/Bolsas/SolicitarBolsa';
import SolicitarBeneficio from './components/Beneficios/SolicitarBeneficio';
import Layout from './components/Layout/Layout';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="minhas-bolsas" element={<MinhasBolsas />} />
            <Route path="meus-beneficios" element={<MinhasBeneficios />} />
            <Route path="solicitar-bolsa" element={<SolicitarBolsa />} />
            <Route path="solicitar-beneficio" element={<SolicitarBeneficio />} />
          </Route>
        </Routes>
      </Router>
      <ToastContainer position="top-right" autoClose={3000} />
    </AuthProvider>
  );
}

export default App;