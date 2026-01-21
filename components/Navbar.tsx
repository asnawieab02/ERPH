
import React from 'react';
import { UserProfile, UserRole } from '../types';
import { LogOut, Layout, User as UserIcon } from 'lucide-react';

interface NavbarProps {
  user: UserProfile | null;
  role: UserRole;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, role, onLogout }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 no-print">
      <div className="container mx-auto px-4 max-w-7xl h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Layout className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent hidden sm:inline">
            eRPH Bahasa Arab Pro
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-right">
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-800 leading-tight">
                {user?.fullName || user?.name}
              </span>
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wide">
                {user?.position || role}
              </span>
            </div>
            {user?.profilePicture ? (
              <img 
                src={user.profilePicture} 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-indigo-100 object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                <UserIcon size={20} />
              </div>
            )}
          </div>
          
          <div className="h-8 w-px bg-slate-200 mx-1"></div>

          <button 
            onClick={onLogout}
            className="p-2 text-slate-400 hover:text-red-600 transition-colors"
            title="Log Keluar"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};
