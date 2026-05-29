import React, { useState, useEffect } from 'react';
import ShoppingList from '../components/ShoppingList';

export default function Dashboard({ token, onLogout }) {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ metrics: { totalItems: 0, lowStockAlerts: 0, expiredAlerts: 0 }, shoppingList: [] });
  const [form, setForm] = useState({ name: '', category: 'Pantry', quantity: '', unit: 'pcs', minStockLevel: '', expiryDate: '' });

  const fetchCoreData = async () => {
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      const [itemsRes, summaryRes] = await Promise.all([
        fetch('http://localhost:3001/api/grocery', { headers }),
        fetch('http://localhost:3001/api/dashboard/summary', { headers })
      ]);
      
      if (itemsRes.ok && summaryRes.ok) {
        setItems(await itemsRes.json());
        setSummary(await summaryRes.json());
      }
    } catch (err) {
      console.error("Error connecting to data engine pools:", err);
    }
  };

  useEffect(() => { fetchCoreData(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3001/api/grocery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setForm({ name: '', category: 'Pantry', quantity: '', unit: 'pcs', minStockLevel: '', expiryDate: '' });
        fetchCoreData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleIncrement = async (item) => {
    try {
      await fetch(`http://localhost:3001/api/grocery/${item._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ quantity: item.quantity + 1 })
      });
      fetchCoreData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDecrement = async (item) => {
    if (item.quantity <= 0) return;
    try {
      await fetch(`http://localhost:3001/api/grocery/${item._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ quantity: item.quantity - 1 })
      });
      fetchCoreData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3001/api/grocery/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchCoreData();
    } catch (err) {
      console.error(err);
    }
  };

  const isExpired = (dateStr) => new Date(dateStr) <= new Date();

  return (
    <div>
      {/* Top Navigation */}
      <nav style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '16px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, color: '#0f172a', fontSize: '20px', fontWeight: '700' }}>Smart Grocery & Provisioning</h1>
        <button onClick={onLogout} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: 'transparent', color: '#64748b', fontWeight: '600', cursor: 'pointer' }}>
          Disconnect Engine
        </button>
      </nav>

      {/* Main Grid Workspace */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px', display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }}>
        
        {/* Left Structural Matrix */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Real-time Metric Banners */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Tracked SKUs</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginTop: '4px' }}>{summary.metrics.totalItems}</div>
            </div>
            <div style={{ backgroundColor: summary.metrics.lowStockAlerts > 0 ? '#fff7ed' : '#ffffff', padding: '20px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: summary.metrics.lowStockAlerts > 0 ? '1px solid #ffedd5' : 'none' }}>
              <div style={{ fontSize: '12px', color: summary.metrics.lowStockAlerts > 0 ? '#c2410c' : '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Low Stock Triggered</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: summary.metrics.lowStockAlerts > 0 ? '#ea580c' : '#0f172a', marginTop: '4px' }}>{summary.metrics.lowStockAlerts}</div>
            </div>
            <div style={{ backgroundColor: summary.metrics.expiredAlerts > 0 ? '#fff1f2' : '#ffffff', padding: '20px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: summary.metrics.expiredAlerts > 0 ? '1px solid #ffe4e6' : 'none' }}>
              <div style={{ fontSize: '12px', color: summary.metrics.expiredAlerts > 0 ? '#be123c' : '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Expired Batches</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: summary.metrics.expiredAlerts > 0 ? '#e11d48' : '#0f172a', marginTop: '4px' }}>{summary.metrics.expiredAlerts}</div>
            </div>
          </div>

          {/* Ledger Management Entry Grid */}
          <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 20px 0', color: '#0f172a', fontSize: '16px' }}>Provision New Inventory Item</h3>
            <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              <input type="text" placeholder="Item Name (e.g., Almond Milk)" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }} value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              <select style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#fff' }} value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                {['Pantry', 'Dairy', 'Produce', 'Bakery', 'Meat', 'Misc'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input type="number" placeholder="Qty" required min="0" style={{ width: '65%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }} value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} />
                <select style={{ width: '35%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#fff' }} value={form.unit} onChange={e => setForm({...form, unit: e.target.value})}>
                  {['pcs', 'kg', 'g', 'ml', 'L', 'packs'].map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <input type="number" placeholder="Min Alert Stock Limit" required min="0" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }} value={form.minStockLevel} onChange={e => setForm({...form, minStockLevel: e.target.value})} />
              <input type="date" required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1' }} value={form.expiryDate} onChange={e => setForm({...form, expiryDate: e.target.value})} />
              <button type="submit" style={{ backgroundColor: '#059669', color: '#ffffff', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer' }}>Commit to Storage</button>
            </form>
          </div>

          {/* Current Stock Inventory Matrix */}
          <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 20px 0', color: '#0f172a', fontSize: '16px' }}>Active Provisioning Rows</h3>
            {items.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center', padding: '40px 0' }}>No tracked provisions allocated. Initialize using the form panel above.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {items.map(item => {
                  const outOfStock = item.quantity <= item.minStockLevel;
                  const expired = isExpired(item.expiryDate);
                  
                  return (
                    <div key={item._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', border: '1px solid #f1f5f9', borderRadius: '12px', backgroundColor: expired ? '#fff1f2' : outOfStock ? '#fff7ed' : '#ffffff' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '15px', fontWeight: '600', color: '#1e293b' }}>{item.name}</span>
                          <span style={{ fontSize: '11px', backgroundColor: '#f1f5f9', color: '#475569', padding: '2px 8px', borderRadius: '6px', fontWeight: '500' }}>{item.category}</span>
                        </div>
                        <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
                          Expiry Vector: <span style={{ color: expired ? '#e11d48' : '#64748b', fontWeight: expired ? '600' : 'normal' }}>{new Date(item.expiryDate).toLocaleDateString()}</span>
                        </div>
                      </div>

                      {/* Interactive Controls Layer */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <button onClick={() => handleDecrement(item)} style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #cbd5e1', backgroundColor: '#fff', cursor: 'pointer', fontWeight: 'bold' }}>-</button>
                          <span style={{ fontSize: '15px', fontWeight: '700', minWidth: '45px', textAlign: 'center' }}>{item.quantity} <span style={{ fontSize: '12px', fontWeight: '400', color: '#64748b' }}>{item.unit}</span></span>
                          <button onClick={() => handleIncrement(item)} style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #cbd5e1', backgroundColor: '#fff', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
                        </div>
                        <button onClick={() => handleDelete(item._id)} style={{ border: 'none', backgroundColor: 'transparent', color: '#94a3b8', cursor: 'pointer', fontSize: '13px' }} onMouseEnter={e => e.target.style.color = '#e11d48'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>Remove</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Structural Sidecar Panel */}
        <div>
          <ShoppingList list={summary.shoppingList} />
        </div>

      </div>
    </div>
  );
}