import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    ShoppingCart,
    Utensils,
    ReceiptText, 
    ChartNoAxesColumn,
    Users,
    Settings,
    LogOut
} from 'lucide-react'; 

import './Sidebar.css';

function Sidebar() {

    const [activeMenu, setActiveMenu] = useState('Dashboard');

    const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },

    { name: 'New Order', icon: ShoppingCart, path: '/new-order' },

    { name: 'Food Menu', icon: Utensils, path: '/food-menu' },

    { name: 'Orders', icon: ReceiptText, path: '/orders' },

    { name: 'Reports', icon: ChartNoAxesColumn, path: '/reports' },

    { name: 'Customers', icon: Users, path: '/customers' },

    { name: 'Settings', icon: Settings, path: '/settings' }
];

    return(
        <aside className='sidebar'>

            {/* Navigation menu */}
            <nav className='sidebar-nav'>

                {menuItems.map((item) => {

    const Icon = item.icon;

    return (
        <NavLink
            key={item.name}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
                `menu-item ${isActive ? 'active' : ''}`
            }
        >
            <Icon />

            <span>{item.name}</span>

        </NavLink>
    );
})}

            </nav>

            {/* Logout Section */}

            <div className='sidebar-footer'>
                <button className='sidebar-item logout-btn'>
                    <LogOut size={22} />
                    <span>Logout</span>
                </button>
            </div>

        </aside>
    )


}

export default Sidebar;