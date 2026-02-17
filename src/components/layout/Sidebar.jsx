import { useState } from 'react';
import { LayoutDashboard, Menu, X } from 'lucide-react';

function Sidebar({ isMobileOpen, setIsMobileOpen }) {
    return (
        <>
            {/* Mobile Overlay */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-dark-card border-r border-dark-border
          transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
            >
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="flex items-center justify-between p-6 border-b border-dark-border">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                                <LayoutDashboard className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">TaskBoard</span>
                        </div>
                        <button
                            onClick={() => setIsMobileOpen(false)}
                            className="lg:hidden text-gray-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4">
                        <div className="space-y-2">
                            <a
                                href="/dashboard"
                                className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-primary-500 text-white font-medium"
                            >
                                <LayoutDashboard className="w-5 h-5" />
                                <span>Dashboard</span>
                            </a>
                        </div>
                    </nav>

                    {/* Footer */}
                    <div className="p-4 border-t border-dark-border">
                        <p className="text-xs text-gray-500 text-center">
                            Task Management Dashboard v1.0
                        </p>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
