import React, { useState } from 'react';

export default function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    
    try {
      const res = await fetch(`http://localhost:3001${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication event execution failed.');
      onLogin(data.token);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
      <div style={{ backgroundColor: '#ffffff', padding: '40px', borderRadius: '24px', width: '100%', maxWidth: '400px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <h2 style={{ margin: '0 0 8px 0', color: '#0f172a', fontSize: '24px', fontWeight: '700' }}>
          {isRegister ? 'Create Workspace' : 'Welcome Back'}
        </h2>
        <p style={{ margin: '0 0 24px 0', color: '#64748b', fontSize: '14px' }}>
          {isRegister ? 'Sign up to manage food logistics seamlessly.' : 'Log in to track your provisions stack.'}
        </p>

        {error && <div style={{ backgroundColor: '#fef2f2', color: '#ef4444', padding: '12px 16px', borderRadius: '12px', fontSize: '13px', marginBottom: '16px', border: '1px solid #fee2e2' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {isRegister && (
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '600', color: '#334155' }}>Name</label>
              <input type="text" required style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
          )}
          <div>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '600', color: '#334155' }}>Email Address</label>
            <input type="email" required style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '600', color: '#334155' }}>Security Token (Password)</label>
            <input type="password" required style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>

          <button type="submit" style={{ backgroundColor: '#2563eb', color: '#ffffff', padding: '12px', borderRadius: '12px', border: 'none', fontWeight: '600', cursor: 'pointer', marginTop: '8px' }}>
            {isRegister ? 'Establish Account' : 'Authenticate Console'}
          </button>
        </form>

        <p style={{ marginTop: '24px', textBreak: 'center', fontSize: '13px', color: '#64748b', textAlign: 'center', marginBottom: 0 }}>
          {isRegister ? 'Already verified? ' : 'New to this environment? '}
          <span style={{ color: '#2563eb', fontWeight: '600', cursor: 'pointer' }} onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? 'Log In' : 'Create an Account'}
          </span>
        </p>
      </div>
    </div>
  );
}