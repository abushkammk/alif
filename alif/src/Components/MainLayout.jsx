import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatWidget from './ChatWidget';

const MainLayout = () => {
    return (
        <>
            <Navbar />
            <main>
                <Outlet /> {/* Здесь будут отображаться твои страницы */}
            </main>
            <Footer />
            <ChatWidget />
        </>
    );
};

export default MainLayout;