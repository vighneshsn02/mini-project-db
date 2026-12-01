// ============================================================================
// Main Public Layout
// Consistent Navbar, container styling, and Footer
// ============================================================================

import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-parchment-50 text-stone-800 font-sans selection:bg-terracotta-100 selection:text-terracotta-900">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
