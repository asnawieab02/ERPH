
import React, { useState, useEffect } from 'react';
import { UserRole, UserProfile, SchoolProfile, ERPH } from './types';
import Login from './components/Login';
import TeacherDashboard from './components/TeacherDashboard';
import AdminDashboard from './components/AdminDashboard';
import { Navbar } from './components/Navbar';
import Toast, { ToastType } from './components/Toast';

const INITIAL_SCHOOL: SchoolProfile = {
  name: "Sekolah Menengah Kebangsaan Agama Al-Irsyad",
  code: "BBA0012",
  address: "Jalan Tun Razak, 50400 Kuala Lumpur, Wilayah Persekutuan",
  principal: "Ustaz Dr. Ahmad Bin Ibrahim"
};

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [school, setSchool] = useState<SchoolProfile>(INITIAL_SCHOOL);
  const [erphs, setErphs] = useState<ERPH[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Toast state
  const [toast, setToast] = useState<{message: string, type: ToastType} | null>(null);

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    const savedRole = localStorage.getItem('erph_pro_role') as UserRole;
    const savedUserId = localStorage.getItem('erph_pro_userid');
    const savedErphs = localStorage.getItem('erph_pro_data');
    const savedSchool = localStorage.getItem('erph_pro_school');
    const savedUsers = localStorage.getItem('erph_pro_users');

    if (savedUsers) {
      const parsedUsers = JSON.parse(savedUsers);
      setUsers(parsedUsers);
      if (savedUserId) {
        const found = parsedUsers.find((u: UserProfile) => u.id === savedUserId);
        if (found) {
          if (found.isBanned) {
             showToast("Akaun anda telah disekat.", "error");
             handleLogout();
          } else {
             setUser(found);
             setRole(savedRole);
          }
        }
      }
    }
    if (savedErphs) setErphs(JSON.parse(savedErphs));
    if (savedSchool) setSchool(JSON.parse(savedSchool));
    
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('erph_pro_users', JSON.stringify(users));
      localStorage.setItem('erph_pro_data', JSON.stringify(erphs));
      localStorage.setItem('erph_pro_school', JSON.stringify(school));
      if (user) {
        localStorage.setItem('erph_pro_role', role!);
        localStorage.setItem('erph_pro_userid', user.id);
      }
    }
  }, [role, user, erphs, school, users, isInitialized]);

  const handleLogin = (selectedRole: UserRole, username: string) => {
    const found = users.find(u => u.name === username && u.role === selectedRole);
    if (found) {
      if (found.isBanned) {
        showToast("Akaun anda telah disekat oleh Admin.", "error");
        return;
      }
      const updatedUsers = users.map(u => u.id === found.id ? {...u, accessCount: (u.accessCount || 0) + 1} : u);
      setUsers(updatedUsers);
      setRole(selectedRole);
      setUser(found);
      showToast(`Selamat datang kembali, ${found.fullName || found.name}!`);
    } else {
      showToast("Nama pengguna atau kata laluan salah.", "error");
    }
  };

  const handleRegister = (newUser: UserProfile) => {
    if (users.find(u => u.name === newUser.name && u.role === newUser.role)) {
      showToast("Nama pengguna sudah wujud.", "error");
      return;
    }
    setUsers(prev => [...prev, {...newUser, accessCount: 1}]);
    setRole(newUser.role);
    setUser(newUser);
    showToast("Akaun berjaya didaftarkan!");
  };

  const handleLogout = () => {
    setRole(null);
    setUser(null);
    localStorage.removeItem('erph_pro_role');
    localStorage.removeItem('erph_pro_userid');
    showToast("Anda telah log keluar.");
  };

  const updateUserProfile = (updated: UserProfile) => {
    setUsers(users.map(u => u.id === updated.id ? updated : u));
    setUser(updated);
    showToast("Profil telah berjaya dikemaskini.");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      {role ? (
        <>
          <Navbar user={user} role={role} onLogout={handleLogout} />
          <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
            {role === UserRole.TEACHER ? (
              <TeacherDashboard 
                user={user!} 
                erphs={erphs.filter(e => e.teacherId === user?.id)} 
                onSave={(e) => {
                  setErphs([e, ...erphs]);
                  showToast("eRPH berjaya disimpan ke Draft.");
                }}
                onUpdate={(e) => {
                  setErphs(erphs.map(prev => prev.id === e.id ? e : prev));
                  showToast("Rekod telah dikemaskini.");
                }}
                onDelete={(id) => {
                  setErphs(erphs.filter(e => e.id !== id));
                  showToast("Rekod telah dipadam.", "info");
                }}
                school={school}
                onUpdateProfile={updateUserProfile}
              />
            ) : (
              <AdminDashboard 
                erphs={erphs} 
                school={school}
                users={users}
                currentUser={user!}
                onUpdateSchool={(s) => {
                  setSchool(s);
                  showToast("Profil sekolah dikemaskini.");
                }}
                onUpdateERPH={(e) => {
                  setErphs(erphs.map(prev => prev.id === e.id ? e : prev));
                  showToast(e.status === 'Approved' ? "eRPH telah disahkan!" : "eRPH telah dikemaskini.");
                }}
                onUpdateUsers={(u) => {
                  setUsers(u);
                  showToast("Senarai pengguna dikemaskini.");
                }}
              />
            )}
          </main>
        </>
      ) : (
        <Login onLogin={handleLogin} onRegister={handleRegister} />
      )}
    </div>
  );
};

export default App;
