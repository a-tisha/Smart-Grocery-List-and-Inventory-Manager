import React from 'react';

export default function ShoppingList({ list }) {
  return (
    <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
      <h3 style={{ margin: '0 0 4px 0', color: '#1e293b', fontSize: '16px' }}>Auto-Generated Procurement List</h3>
      <p style={{ margin: '0 0 20px 0', color: '#94a3b8', fontSize: '12px' }}>Items automatically calculated via active minimum inventory thresholds</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {list.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '13px', fontStyle: 'italic' }}>All baseline pantry metrics exceed safety ceilings.</p>
        ) : (
          list.map(item => (
            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#334155' }}>{item.name}</div>
                <div style={{ fontSize: '11px', color: '#e11d48', fontWeight: '600', marginTop: '2px' }}>{item.reason}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ backgroundColor: '#fff1f2', color: '#e11d48', fontSize: '12px', fontWeight: 'bold', padding: '6px 12px', borderRadius: '8px' }}>
                  Buy: {item.required} {item.unit}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}