// react
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { NavLink } from 'react-router-dom';

// user context
import { useAuth } from '../context/AuthContext';

export default function SamplesMenu() {
  const {user} = useAuth();

  return (
    <Menu as="li" className="relative inline-block">
      {/* Trigger */}
      <MenuButton className="flex items-center gap-1.5 py-1 px-2 rounded hover:text-accent transition-colors focus:outline-none data-open:text-accent font-medium">
        <span>Muestras</span>
        <span className="text-xs transition-transform duration-150 data-open:rotate-180">▼</span>
      </MenuButton>

      {/* Menu Panel */}
      <MenuItems transition anchor="bottom start"
        className="z-30 w-56 rounded-xl border border-accent/20 bg-interactive p-1.5 text-sm text-white shadow-xl backdrop-blur-md transition duration-100 ease-out [--anchor-gap:8px] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
      >
        {/* example of menu to add depending on user role */}
        <MenuItem>
          <NavLink className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-white data-focus:bg-interactive-hover transition-colors"
            to="/samples-overview">
            Ver muestras
          </NavLink>
        </MenuItem>

        <MenuItem>
          <NavLink className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-white data-focus:bg-interactive-hover transition-colors"
            to="#">
            Crear muestra
          </NavLink>
        </MenuItem>

      </MenuItems>
    </Menu>
  );
}