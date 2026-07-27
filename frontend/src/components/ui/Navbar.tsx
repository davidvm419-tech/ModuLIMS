// hooks
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

// types and interfaces
import type { LaboratoryRoles } from '../../interfaces/users';

// user state
import { useAuth } from '../context/AuthContext'; 

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();


  return (
    <nav className="fixed top-0 start-0 z-20 w-full border-b border-accent/30 bg-interactive text-white shadow-md">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        </div>
    </nav>
  );
}