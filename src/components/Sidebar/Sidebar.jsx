
import React, { useState } from 'react';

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
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'New Order', icon: ShoppingCart },
        { name: 'Food Menu', icon: Utensils },
        { name: 'Orders', icon: ReceiptText },
        { name: 'Reports', icon: ChartNoAxesColumn },
        { name: 'Customers', icon: Users },
        { name: 'Settings', icon: Settings }
    ];

    return(
        <aside className='sidebar'>

            {/* Navigation menu */}
            <nav className='sidebar-nav'>

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (
                        <button
                            key={item.name}
                            className={`sidebar-item ${
                                activeMenu === item.name
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() => setActiveMenu(item.name)}
                        >
                            <Icon size={22} />
                            <span>{item.name}</span>
                        </button>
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