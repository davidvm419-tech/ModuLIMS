// react 
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { NavLink } from 'react-router-dom';

// components
import SamplesMenu from './SamplesMenu';
import UserProfileMenu from './UserProfileMenu';

// user context
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  
  const { user } = useAuth();
  return (
    <Disclosure as="nav" className="fixed top-0 start-0 z-20 w-full border-b border-accent/20 bg-interactive/90 backdrop-blur-md text-white">
      {({ open }) => (
        <>
          <div className="max-w-screen-xl mx-auto flex items-center justify-between p-4">
            
            {/* brand logo and name */}
            <NavLink className="flex items-center gap-3 text-xl font-bold tracking-wide text-white hover:opacity-90 transition-opacity"
              to="/dashboard">
              <img 
                className="h-10 w-auto object-contain rounded-lg border border-white/10 shadow-sm" 
                src="/images/logo.png" 
                alt="ModuLIMS Logo" 
              />
              <span>Modu<span className="text-accent">LIMS</span></span>
            </NavLink>

            {/* desktop navigation */}
            <ul className="hidden md:flex items-center space-x-6 font-medium">
              <SamplesMenu />
            </ul>

            {/* user menu */}
            <div className="flex items-center space-x-4">
              <UserProfileMenu />

              {/* hamburger button*/}
              <DisclosureButton className="md:hidden p-2 text-white hover:text-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
                <span className="sr-only">Abrir menú principal</span>
                {open ? (
                  /* close icon (X) */
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  /* hamburger icon */
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </DisclosureButton>
            </div>

          </div>

          {/* UI mobile panel */}
          <DisclosurePanel className="md:hidden border-t border-accent/20 bg-interactive px-4 pt-2 pb-4 space-y-2">
            <SamplesMenu />
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}