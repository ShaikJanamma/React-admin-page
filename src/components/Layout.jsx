import React from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useGlobalState, useGlobalDispatch } from '../context/GlobalStateContext';
import useLocalStorage from '../hooks/useLocalStorage';

export const Layout = () => {
  const { theme, sidebarOpen } = useGlobalState();
  const dispatch = useGlobalDispatch();
  const [, setToken] = useLocalStorage('jwt_token', null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setToken(null);
    dispatch({ type: 'LOGOUT' });
    navigate('/login');
  };

  return (
    <div className={`app-layout ${theme}`}>
      {sidebarOpen && (
        <aside className="sidebar">
          <div className="sidebar-header">
            <span className="gradient-text">Store</span>
          </div>
          <nav className="nav-links">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '12px' }}><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
              Dashboard
            </Link>
            <Link to="/products" className={`nav-link ${location.pathname.startsWith('/products') ? 'active' : ''}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '12px' }}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
              Products
            </Link>
          </nav>
        </aside>
      )}

      <main className="main-content">
        <header className="top-header">
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-secondary" onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
            <button className="btn btn-secondary" onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
              {theme === 'light' ? ' Dark Mode' : ' Light Mode'}
            </button>
          </div>
          <div>
            <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <div className="content-area animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
