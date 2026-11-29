import React from 'react';
import { LayoutDashboard, ArrowLeftRight, ShieldAlert, BarChart3, X } from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab, isOpen = false, onClose }) => {
  const menuItems = [
    { id: 'overview', label: 'Account Overview', shortLabel: 'Overview', icon: LayoutDashboard },
    { id: 'transfer', label: 'Fund Transfer', shortLabel: 'Transfer', icon: ArrowLeftRight },
    { id: 'fraud-watch', label: 'Fraud-Watch Rules', shortLabel: 'Rules', icon: ShieldAlert },
    { id: 'statements', label: 'Statements & Analytics', shortLabel: 'Analytics', icon: BarChart3 }
  ];

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`app-sidebar ${isOpen ? 'is-open' : ''}`}>
        <div className="sidebar-drawer-header">
          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            Navigation
          </span>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: isActive ? 'var(--accent-primary)' : 'transparent',
                color: isActive ? '#fff' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontWeight: isActive ? 600 : 400,
                textAlign: 'left',
                transition: 'all var(--transition-fast)'
              }}
            >
              <Icon size={18} style={{ flexShrink: 0 }} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </aside>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-bottom-nav-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
