import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import MobileMenu from './MobileMenu';


const Header = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50 border-b border-neutral-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/Home" className="flex items-center">
            <svg className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7V5a2 2 0 012-2h14a2 2 0 012 2v2M3 7v12a2 2 0 002 2h14a2 2 0 002-2V7m-2 0H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2z" />
            </svg>
            <span className="ml-2 text-xl font-bold font-poppins text-neutral-800">EduMap AI</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            
            <div className="hidden md:flex items-center space-x-4">
            {!isAuthenticated ? (
              <>
                <Link href="/Home">
              <a className={`font-medium ${location === '/' ? 'text-primary' : 'text-neutral-800 hover:text-primary'} transition-colors`}>
                Home
              </a>
            </Link>
              </>
            ) : (
              <>
                
              </>
            )}
          </div>















            <Link href="/browse">
              <a className={`font-medium ${location === '/browse' ? 'text-primary' : 'text-neutral-800 hover:text-primary'} transition-colors`}>
                Learn Now
              </a>
            </Link>
            {isAuthenticated && (
              <>
                <Link href="/dashboard">
                  <a className={`font-medium ${location === '/dashboard' ? 'text-primary' : 'text-neutral-800 hover:text-primary'} transition-colors`}>
                    Dashboard
                  </a>
                </Link>
                <Link href="/progress">
                  <a className={`font-medium ${location === '/progress' ? 'text-primary' : 'text-neutral-800 hover:text-primary'} transition-colors`}>
                    My Progress
                  </a>
                </Link>
                <Link href="/planner">
                  <a className={`font-medium ${location === '/planner' ? 'text-primary' : 'text-neutral-800 hover:text-primary'} transition-colors`}>
                    Planner
                  </a>
                </Link>
              </>
            )}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {!isAuthenticated ? (
              <>
                <Link href="/login">
                  <a className="px-4 py-2 text-sm font-medium text-primary hover:text-primary-600 transition-colors">
                    Login
                  </a>
                </Link>
                <Link href="/register">
                  <a className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-600 transition-colors">
                    Sign Up
                  </a>
                </Link>
              </>
            ) : (
              <button 
                onClick={logout}
                className="px-4 py-2 text-sm font-medium text-primary hover:text-primary-600 transition-colors"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMobileMenu} 
              className="text-neutral-800 focus:outline-none"
              aria-expanded={showMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {showMobileMenu && <MobileMenu isAuthenticated={isAuthenticated} onClose={toggleMobileMenu} />}
    </header>
  );
};

export default Header;
