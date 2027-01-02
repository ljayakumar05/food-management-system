import React, { useState } from 'react';
import {
    ShoppingCart,
    IndianRupee,
    Utensils,
    Users
} from 'lucide-react';

import StatsCard from '../../components/StatsCard/StatsCard';

import './Dashboard.css';

function Dashboard() {

    const [activeCategory, setActiveCategory] = useState('All Items');

    const statsData = [
        {
            id: 1,
            title: "Today's Orders",
            value: 24,
            icon: ShoppingCart, 
            variant: 'orders'
        },
        {
            id: 2,
            title: "Today's Sales",
            value: '₹3,680',
            icon: IndianRupee,
            variant: 'sales'
        },
        {
            id: 3,
            title: 'Total Items',
            value: 36,
            icon: Utensils,
            variant: 'items'
        },
        {
            id: 4,
            title: 'Customers',
            value: 128,
            icon: Users,
            variant: 'customers'
        }
    ];

    return (
        <section className="dashboard">

            {/* Dashboard Heading */}
            <div className="dashboard-heading"> 
                <h1>Dashboard</h1>
                <p>Welcome to Food Management System's</p>
            </div>

            {/* Statistics Cards */}
            <div className="stats-grid">

                {statsData.map((item) => (
                    <StatsCard
                        key={item.id}
                        title={item.title}
                        value={item.value}
                        icon={item.icon}
                        variant={item.variant}
                    />
                ))}

            </div>
     
        </section>
    );
}

export default Dashboard;
