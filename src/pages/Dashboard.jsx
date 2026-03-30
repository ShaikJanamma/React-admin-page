import React from 'react';
import { useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

const Dashboard = () => {
  const navigate = useNavigate();

  const fetchCategories = async (signal) => {
    const res = await fetch('https://fakestoreapi.com/products/categories', { signal });
    return res.json();
  };

  const { data: categories, error, loading } = useFetch(fetchCategories);

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Dashboard Overview</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome to your E-Commerce Admin Center.</p>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <div className="glass-card" style={{ flex: 1, minWidth: '200px' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Total Sales</h3>
          <p className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '700', marginTop: '10px' }}>₹20,33,500</p>
        </div>
        <div className="glass-card" style={{ flex: 1, minWidth: '200px' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Active Users</h3>
          <p className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '700', marginTop: '10px' }}>1,204</p>
        </div>
        <div className="glass-card" style={{ flex: 1, minWidth: '200px' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Conversion Rate</h3>
          <p className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '700', marginTop: '10px' }}>3.8%</p>
        </div>
      </div>

      {/* Categories Widget */}
      <div className="glass-card" style={{ maxWidth: '600px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.4rem' }}>Product Categories</h3>
          <button className="btn btn-secondary" onClick={() => navigate('/products')} style={{ padding: '6px 12px' }}>View All</button>
        </div>
        
        {loading && <p style={{ color: 'var(--text-secondary)' }}>Optimizing structure and loading data...</p>}
        {error && <p style={{ color: 'var(--danger-color)' }}>Error: {error}</p>}
        
        {categories && (
          <ul style={{ listStyle: 'none' }}>
            {categories.map((cat, idx) => (
              <li key={cat} style={{ 
                padding: '12px', 
                borderBottom: idx === categories.length - 1 ? 'none' : 'var(--glass-border)',
                textTransform: 'capitalize',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontWeight: '500' }}>{cat}</span>
                <span style={{ 
                  background: 'rgba(99, 102, 241, 0.1)', 
                  color: 'var(--primary-color)', 
                  padding: '4px 10px', 
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: '600'
                }}>Active</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
