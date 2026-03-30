import React, { useState, useCallback, memo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiService from '../services/api';

// Extracted ProductItem using memo to prevent unnecessary re-renders
const ProductItem = memo(({ product, onDelete }) => {
  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', lineHeight: '1.4', flex: 1 }}>
          {product.title.split(' ').slice(0, 4).join(' ')}
        </h3>
        <p style={{ color: 'var(--text-secondary)', textTransform: 'capitalize', fontSize: '0.9rem' }}>{product.category}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)' }}>₹{(product.price * 83).toFixed(2)}</span>
          <button className="btn btn-danger" onClick={() => onDelete(product.id)} style={{ padding: '6px 12px' }}>Delete</button>
        </div>
      </div>
    </div>
  );
});

export const Products = () => {
  const queryClient = useQueryClient();
  const [newProductTitle, setNewProductTitle] = useState('');

  const { data: products, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['products'],
    queryFn: () => apiService.getProducts(),
  });

  const addProductMutation = useMutation({
    mutationFn: apiService.addProduct,
    onMutate: async (newProduct) => {
      await queryClient.cancelQueries({ queryKey: ['products'] });
      const previousProducts = queryClient.getQueryData(['products']);
      queryClient.setQueryData(['products'], (old) => {
        return [{ id: Math.random(), ...newProduct }, ...(old || [])];
      });
      return { previousProducts };
    },
    onError: (err, newProduct, context) => {
      queryClient.setQueryData(['products'], context.previousProducts);
    }
  });

  const deleteProductMutation = useMutation({
    mutationFn: apiService.deleteProduct,
    onSuccess: (data, id) => {
      queryClient.setQueryData(['products'], (old) => old.filter(p => p.id !== id));
    }
  });

  const handleDelete = useCallback((id) => {
    deleteProductMutation.mutate(id);
  }, [deleteProductMutation]);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newProductTitle) return;
    
    addProductMutation.mutate({
      title: newProductTitle,
      price: 99.99,
      description: 'A newly added premium product',
      image: 'https://fakestoreapi.com/img/71li-ujtlVG._AC_UX679_.jpg',
      category: 'premium gear'
    });
    setNewProductTitle('');
  };

  if (isLoading) return <div style={{ padding: '40px', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Loading beautiful products...</div>;
  if (isError) return <div style={{ padding: '40px', color: 'var(--danger-color)' }}>Error: {error.message}</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Product Catalog</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your store's inventory and listings.</p>
        </div>
        <button className="btn btn-secondary" onClick={() => refetch()}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
          Sync Catalog
        </button>
      </div>

      <div className="glass-card" style={{ marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.2rem' }}>Quick Add Product</h3>
        <form onSubmit={handleAddSubmit} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <input 
            className="input-field"
            type="text" 
            placeholder="Enter Product Name..." 
            value={newProductTitle} 
            onChange={e => setNewProductTitle(e.target.value)} 
            style={{ flex: 1, minWidth: '250px' }}
          />
          <button className="btn btn-primary" type="submit" disabled={addProductMutation.isPending}>
            {addProductMutation.isPending ? 'Processing...' : 'Add To Catalog'}
          </button>
        </form>
      </div>

      <div className="products-grid">
        {products?.map(product => (
          <ProductItem 
            key={product.id} 
            product={product} 
            onDelete={handleDelete} 
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
