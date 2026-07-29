// src/components/layout/MainLayout.tsx
import { Outlet } from 'react-router-dom';
import Navbar from '../navigation/Navbar';
import Footer from '../ui/Footer';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-primary/10">
      <Navbar />

      {/* Outlet allows for render components dynamically inside main layout*/}
      <main className="flex-1 max-w-screen-xl w-full mx-auto p-6 pt-24">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}