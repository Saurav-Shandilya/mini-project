import React from 'react';
import { useAccount } from '../../context/AccountContext';
import { ShieldCheck, User, Menu } from 'lucide-react';

export const Navbar = ({ onToggleMenu }) => {
  const { account } = useAccount();

  return (
    <header className="app-navbar">
      <div className="navbar-brand">
        {onToggleMenu && (
          <button
            type="button"
            className="navbar-menu-btn"
            onClick={onToggleMenu}
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} />
          </button>
        )}
        <ShieldCheck color="var(--accent-primary)" size={26} style={{ flexShrink: 0 }} />
        <span className="navbar-title">
          FraudWatch <span style={{ color: 'var(--accent-secondary)', fontWeight: 400 }}>Banking</span>
        </span>
      </div>

      <div className="navbar-user">
        <div className="navbar-user-info">
          <div className="navbar-user-name">{account?.accountHolder}</div>
          <div className="navbar-user-account">{account?.accountNo}</div>
        </div>
        <div className="navbar-avatar">
          <User size={18} color="#fff" />
        </div>
      </div>
    </header>
  );
};
