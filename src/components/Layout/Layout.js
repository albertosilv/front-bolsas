import React, { useContext, useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { 
  FaTachometerAlt, 
  FaGraduationCap, 
  FaGift, 
  FaPlusCircle,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import './Layout.css';

const Layout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="layout">
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        {sidebarOpen ? <FaTimes /> : <FaBars />}
      </button>

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Bolsas & Benefícios</h2>
          <p>Bem-vindo, {user?.name?.split(' ')[0]}</p>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className="nav-item" onClick={() => setSidebarOpen(false)}>
            <FaTachometerAlt />
            <span>Dashboard</span>
          </NavLink>
          
          <NavLink to="/minhas-bolsas" className="nav-item" onClick={() => setSidebarOpen(false)}>
            <FaGraduationCap />
            <span>Minhas Bolsas</span>
          </NavLink>
          
          <NavLink to="/meus-beneficios" className="nav-item" onClick={() => setSidebarOpen(false)}>
            <FaGift />
            <span>Meus Benefícios</span>
          </NavLink>
          
          <div className="nav-divider"></div>
          
          <NavLink to="/solicitar-bolsa" className="nav-item" onClick={() => setSidebarOpen(false)}>
            <FaPlusCircle />
            <span>Solicitar Bolsa</span>
          </NavLink>
          
          <NavLink to="/solicitar-beneficio" className="nav-item" onClick={() => setSidebarOpen(false)}>
            <FaPlusCircle />
            <span>Solicitar Benefício</span>
          </NavLink>
        </nav>
        
        <div className="sidebar-footer">
          <div className="user-info">
            <FaUser className="user-icon" />
            <div className="user-details">
              <span className="user-name">{user?.name}</span>
              <span className="user-email">{user?.email}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="logout-button">
            <FaSignOutAlt />
            <span>Sair</span>
          </button>
        </div>
      </aside>
      
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;