// react
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { NavLink } from 'react-router-dom';

// user context
import { useAuth } from '../context/AuthContext';

export default function UserProfileMenu() {
  const {user, logout} = useAuth();

  return (
    <Menu as="li" className="relative inline-block">
      {/* button with the username */}
      <MenuButton className="flex items-center gap-1.5 py-1 px-2 rounded hover:text-accent transition-colors focus:outline-none data-open:text-accent font-medium">
        <span>{user?.username || 'Usuario'}</span>
        <span className="text-xs transition-transform duration-150 data-open:rotate-180">▼</span>
      </MenuButton>

      {/* profile settings dropdown */}
      <MenuItems transition anchor="bottom end"
        className="z-30 w-56 rounded-xl border border-accent/20 bg-interactive p-1.5 text-sm text-white shadow-xl backdrop-blur-md transition duration-100 ease-out [--anchor-gap:8px] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
      >

        {/* user settings */}
        <MenuItem>
          <NavLink
            to="/profile"
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-white data-focus:bg-interactive-hover transition-colors"
          >
            Actualizar datos
          </NavLink>
        </MenuItem>

        <div className="my-1 h-px bg-white/10" />

        {/* logout */}
        <MenuItem>
          <button className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-red-400 font-medium data-focus:bg-interactive-hover transition-colors text-left"
            onClick={logout}
            type="button"
          >
            Cerrar sesión
          </button>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
}