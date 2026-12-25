
import React from 'react';
import {
  ChefHat,
  Search,
  Bell,
  CircleUserRound,
  ChevronDown
} from 'lucide-react';

import './Header.css';

function Header() {
  return (
    <header className="header">

      {/* Logo Section */}
      <div className="header-logo">
        <ChefHat size={45} />

        <div className="header-title">
          <h1>
            <span>Food</span> Management System
          </h1>
          <p>Restaurant POS & Billing</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="header-search">
        <Search size={22} />
        <input
          type="search"
          placeholder="Search food items..."
          aria-label="Search food items"
        />
      </div>

      {/* Notification Section */}
      <div className="header-notification">
        <Bell size={26} />
        <span className="notification-dot"></span>
      </div>

      {/* Admin Profile */}
      <div className="header-profile">
        <CircleUserRound size={35} />
        <span>Admin</span>
        <ChevronDown size={18} />
      </div>

    </header>
  );
}

export default Header;
