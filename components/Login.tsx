
import React, { useState } from 'react';
import { UserRole, UserProfile } from '../types';
import { Layout, User, ShieldCheck, LogIn, UserPlus, KeyRound } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole, username: string) => void;
  onRegister: (user: UserProfile) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onRegister }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.TEACHER);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegistering) {
      if (password !== confirmPassword) {
        alert("Kata laluan tidak sepadan!");
        return;
      }
      if (username && password) {
        onRegister({
          id: "USR" + Math.floor(Math.random() * 100000),
          name: username,
          password: password,
          role: role,
        });
      }
    } else {
      if (username && password) {
        onLogin(role, username);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-slate-900 to-emerald-900 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-indigo-100 p-4 rounded-full">
              <Layout className="w-10 h-10 text-indigo-600" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-2">eRPH Pro</h2>
          <p className="text-center text-slate-500 mb-8">
            {isRegistering ? 'Daftar Akaun Baru' : 'Sistem Pengurusan Rekod Pengajaran Harian Bahasa Arab'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4 p-1 bg-slate-100 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => setRole(UserRole.TEACHER)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md transition-all ${
                  role === UserRole.TEACHER 
                    ? 'bg-white text-indigo-600 shadow-sm font-semibold' 
                    : 'text-slate-500 hover:bg-slate-200'
                }`}
              >
                <User size={18} /> Guru
              </button>
              <button
                type="button"
                onClick={() => setRole(UserRole.ADMIN)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md transition-all ${
                  role === UserRole.ADMIN 
                    ? 'bg-white text-indigo-600 shadow-sm font-semibold' 
                    : 'text-slate-500 hover:bg-slate-200'
                }`}
              >
                <ShieldCheck size={18} /> Admin
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nama Pengguna (Username)</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none bg-white text-slate-900"
                placeholder="ustaz_abu"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Kata Laluan</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none bg-white text-slate-900"
                placeholder="••••••••"
              />
            </div>

            {isRegistering && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Sahkan Kata Laluan</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none bg-white text-slate-900"
                  placeholder="••••••••"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 mt-4"
            >
              {isRegistering ? (
                <><UserPlus size={20} /> Daftar Akaun ({role})</>
              ) : (
                <><LogIn size={20} /> Log Masuk</>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <button 
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-indigo-600 font-semibold hover:underline text-sm"
            >
              {isRegistering 
                ? 'Sudah mempunyai akaun? Log masuk' 
                : 'Belum mempunyai akaun? Daftar di sini'}
            </button>
            <p className="text-[10px] text-slate-400 mt-4 italic flex items-center justify-center gap-1">
              <KeyRound size={10} /> Sila simpan kata laluan anda dengan selamat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
