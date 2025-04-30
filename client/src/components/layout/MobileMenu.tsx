import { Link } from 'wouter';
import { useAuth } from '@/hooks/useAuth';

interface MobileMenuProps {
  isAuthenticated: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isAuthenticated, onClose }: MobileMenuProps) => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="md:hidden bg-white border-t border-neutral-200">
      <div className="px-4 pt-2 pb-3 space-y-1">
        <Link href="/">
          <a onClick={onClose} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100">
            Home
          </a>
        </Link>
        <Link href="/browse">
          <a onClick={onClose} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100">
            Learn Now
          </a>
        </Link>
        <Link href="/subjects">
          <a onClick={onClose} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100">
            Subjects
          </a>
        </Link>

        {isAuthenticated && (
          <>
            <Link href="/dashboard">
              <a onClick={onClose} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100">
                Dashboard
              </a>
            </Link>
            <Link href="/progress">
              <a onClick={onClose} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100">
                My Progress
              </a>
            </Link>
            <Link href="/planner">
              <a onClick={onClose} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100">
                Planner
              </a>
            </Link>
          </>
        )}
        
        <div className="pt-4 pb-3 border-t border-neutral-200">
          {!isAuthenticated ? (
            <>
              <Link href="/login">
                <a onClick={onClose} className="block px-3 py-2 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100">
                  Login
                </a>
              </Link>
              <Link href="/register">
                <a onClick={onClose} className="block px-3 py-2 rounded-md text-base font-medium text-white bg-primary hover:bg-primary-600 mt-2">
                  Sign Up
                </a>
              </Link>
            </>
          ) : (
            <button 
              onClick={handleLogout}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-neutral-800 hover:bg-neutral-100"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
