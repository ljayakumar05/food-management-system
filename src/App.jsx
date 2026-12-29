import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';

import Dashboard from './Pages/Dashboard/Dashboard';
import NewOrder from './Pages/NewOrder/NewOrder';
import FoodMenu from './Pages/FoodMenu/FoodMenu';
import Orders from './Pages/Orders/Orders';
import Reports from './Pages/Reports/Reports';
import Customers from './Pages/Customers/Customers';
import Settings from './Pages/Settings/Settings';

import './App.css';

function App() {
    return (
        <div className="app">

            <Header />

            <div className="app-layout">

                <Sidebar />

                <main className="main-content">

                    <Routes>

                        <Route path="/" element={<Dashboard />} />

                        <Route path="/new-order" element={<NewOrder />} />

                        <Route path="/food-menu" element={<FoodMenu />} />

                        <Route path="/orders" element={<Orders />} />

                        <Route path="/reports" element={<Reports />} />

                        <Route path="/customers" element={<Customers />} />

                        <Route path="/settings" element={<Settings />} />

                    </Routes>

                </main>

            </div>

        </div>
    );
}

export default App;