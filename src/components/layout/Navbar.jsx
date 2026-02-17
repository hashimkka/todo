import { useState } from 'react';
import { Menu, LogOut, User, Moon, Sun } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

function Navbar({ setIsMobileOpen }) {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        document.documentElement.classList.toggle('dark');
    };

    return (
        <nav className="bg-dark-card border-b border-dark-border px-4 py-3 sticky top-0 z-30">
            <div className="flex items-center justify-between">
                {/* Left: Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileOpen(true)}
                    className="lg:hidden text-gray-400 hover:text-white p-2 rounded-lg hover:bg-dark-hover transition"
                >
                    <Menu className="w-6 h-6" />
                </button>

                {/* Center: Page Title (hidden on mobile) */}
                <div className="hidden lg:block">
                    <h1 className="text-xl font-semibold text-white">Task Dashboard</h1>
                </div>

                {/* Right: User Info & Actions */}
                <div className="flex items-center space-x-4 ml-auto">
                    {/* Dark Mode Toggle */}
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-lg hover:bg-dark-hover transition text-gray-400 hover:text-white"
                        title="Toggle Dark Mode"
                    >
                        {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>

                    {/* User Info */}
                    <div className="hidden sm:flex items-center space-x-3 px-3 py-2 bg-dark-bg rounded-lg">
                        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                        </div>
                        <div className="hidden md:block">
                            <p className="text-sm font-medium text-white">{user?.name || 'User'}</p>
                            <p className="text-xs text-gray-400">{user?.email}</p>
                        </div>
                    </div>

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 px-4 py-2 bg-danger hover:bg-red-600 text-white rounded-lg transition font-medium"
                        title="Logout"
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
