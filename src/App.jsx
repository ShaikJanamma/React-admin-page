import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './routes/ProtectedRoute';

// Code Splitting with React.lazy
const Login = React.lazy(() => import('./pages/Login'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Products = React.lazy(() => import('./pages/Products'));

const App = () => {
  return (
    <BrowserRouter>
      {/* Suspense fallback for lazy loaded components */}
      <Suspense fallback={<div style={{ padding: '20px' }}>Loading application...</div>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<div style={{padding: '20px'}}>Product Detail Page (Dynamic Route)</div>} />
            </Route>
          </Route>
          
          <Route path="*" element={<div style={{padding: '20px'}}>404 Not Found</div>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
