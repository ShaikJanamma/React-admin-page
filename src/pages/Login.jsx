import React from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import useForm from '../hooks/useForm';
import useLocalStorage from '../hooks/useLocalStorage';
import { useGlobalDispatch } from '../context/GlobalStateContext';

export const Login = () => {
  const { values, handleChange } = useForm({ email: '', password: '' });
  const [token, setToken] = useLocalStorage('jwt_token', null);
  const dispatch = useGlobalDispatch();
  const navigate = useNavigate();

  if (token) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (values.email && values.password) {
      const fakeToken = btoa(JSON.stringify({ email: values.email, role: 'admin', exp: Date.now() + 3600000 }));
      setToken(fakeToken);
      dispatch({ type: 'SET_USER', payload: { email: values.email, role: 'admin' } });
      navigate('/');
    }
  };

  return (
    <div className="login-container" style={{ backgroundColor: 'white' }}>
      <div className="login-card glass-card animate-fade-in" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <div className="login-header">
          <h2 className="gradient-text">Welcome Back</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to Store</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: '500' }}>Email Address</label>
            <input
              className="input-field"
              type="email"
              name="email"
              placeholder="admin@shop.com"
              value={values.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: '500' }}>Password</label>
            <input
              className="input-field"
              type="password"
              name="password"
              placeholder="••••••••"
              value={values.password}
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-primary" type="submit" style={{ marginTop: '10px', padding: '12px' }}>
            Access Dashboard
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>

        </p>
      </div>
    </div>
  );
};

export default Login;
