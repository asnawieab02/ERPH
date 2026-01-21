
import React, { useState, useMemo } from 'react';
import { ERPH, SchoolProfile, UserProfile, Position, UserRole } from '../types';
import { ShieldCheck, School, Users, Check, X, Eye, Edit2, Ban, Unlock, FolderCheck, ChevronRight, ArrowLeft, Printer } from 'lucide-react';
import ERPHPreview from './ERPHPreview';

const POSITIONS: Position[] = [
  'PENGETUA',
  'PENOLONG KANAN PENTADBIRAN',
  'PENOLONG KANAN HAL EHWAL MURID',
  'PENOLONG KANAN KOKURIKULUM',
  'GURU CEMERLANG',
  'GURU KANAN MATA PELAJARAN',
  'KETUA PANITIA',
  'GURU SUBJEK'
];

interface AdminDashboardProps {
  erphs: ERPH[];
  school: SchoolProfile;
  users: UserProfile[];
  currentUser: UserProfile;
  onUpdateSchool: (school: SchoolProfile) => void;
  onUpdateERPH: (erph: ERPH) => void;
  onUpdateUsers: (users: UserProfile[]) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ erphs, school, users, currentUser, onUpdateSchool, onUpdateERPH, onUpdateUsers }) => {
  const [activeTab, setActiveTab] = useState<'verify' | 'verified' | 'school' | 'users'>('verify');
  const [selectedPreviewERPH, setSelectedPreviewERPH] = useState<ERPH | null>(null);
  
  // Verification Settings
  const [verifyPos, setVerifyPos] = useState<Position>(currentUser.position || 'PENGETUA');
  const [selectedVerifierName, setSelectedVerifierName] = useState<string>('');

  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);

  // Filter users by selected position
  const verifiersForPosition = useMemo(() => {
    return users.filter(u => u.position === verifyPos && !u.isBanned);
  }, [users, verifyPos]);

  // Handle auto-selection or reset when position changes
  React.useEffect(() => {
    if (verifiersForPosition.length === 1) {
      setSelectedVerifierName(verifiersForPosition[0].fullName || verifiersForPosition[0].name);
    } else {
      setSelectedVerifierName('');
    }
  }, [verifiersForPosition]);

  const pending = erphs.filter(e => e.status === 'Sent');
  const approved = erphs.filter(e => e.status === 'Approved');

  // Group approved eRPHs by teacher
  const groupedVerified = useMemo(() => {
    return approved.reduce((acc, erph) => {
      const name = erph.teacherName;
      if (!acc[name]) acc[name] = [];
      acc[name].push(erph);
      return acc;
    }, {} as Record<string, ERPH[]>);
  }, [approved]);

  const handleVerify = (erph: ERPH) => {
    if (!selectedVerifierName) {
      alert("Sila pilih nama penyemak terlebih dahulu.");
      return;
    }
    onUpdateERPH({
      ...erph,
      status: 'Approved',
      verifiedBy: selectedVerifierName,
      verifiedPosition: verifyPos,
      verificationDate: new Date().toLocaleDateString('ms-MY')
    });
  };

  const toggleBan = (id: string) => {
    onUpdateUsers(users.map(u => u.id === id ? {...u, isBanned: !u.isBanned} : u));
  };

  const handleUpdateCreds = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      onUpdateUsers(users.map(u => u.id === editingUser.id ? editingUser : u));
      setEditingUser(null);
    }
  };

  if (selectedPreviewERPH) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between no-print bg-white p-6 rounded-2xl border shadow-sm">
          <button 
            onClick={() => setSelectedPreviewERPH(null)} 
            className="text-slate-500 hover:text-indigo-600 font-bold flex items-center gap-2 transition-colors"
          >
            <ArrowLeft size={20} /> Kembali ke Senarai
          </button>
          <div className="flex gap-3">
             <button 
              onClick={() => window.print()} 
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
            >
              <Printer size={18} /> Cetak eRPH
            </button>
          </div>
        </div>
        <div className="animate-in fade-in duration-500">
           <ERPHPreview erph={selectedPreviewERPH} school={school} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-1 rounded-xl shadow-sm inline-flex border border-slate-200 overflow-x-auto max-w-full no-print">
        <button onClick={() => setActiveTab('verify')} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'verify' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}><ShieldCheck size={18} /> Pengesahan ({pending.length})</button>
        <button onClick={() => setActiveTab('verified')} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'verified' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}><FolderCheck size={18} /> Rekod Disahkan</button>
        <button onClick={() => setActiveTab('school')} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'school' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}><School size={18} /> Profil Sekolah</button>
        <button onClick={() => setActiveTab('users')} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'users' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}><Users size={18} /> Pentadbiran Guru</button>
      </div>

      <div className="animate-in fade-in duration-300">
        {activeTab === 'verify' && (
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
               <div className="flex-1">
                 <h3 className="text-xl font-bold text-slate-800">Tetapan Pengesahan</h3>
                 <p className="text-sm text-slate-500">Nama akan keluar automatik berdasarkan jawatan yang dipilih.</p>
               </div>
               
               <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                 <div className="flex-1 min-w-[240px]">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-widest">Jawatan Penyemak</label>
                    <select 
                      value={verifyPos} 
                      onChange={e => setVerifyPos(e.target.value as Position)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl font-bold text-slate-700 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                 </div>
                 
                 <div className="flex-1 min-w-[240px]">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-widest">Nama Penyemak</label>
                    {verifiersForPosition.length > 1 ? (
                      <select 
                        value={selectedVerifierName}
                        onChange={e => setSelectedVerifierName(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl font-bold text-indigo-600 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                      >
                        <option value="">Pilih Nama...</option>
                        {verifiersForPosition.map(v => (
                          <option key={v.id} value={v.fullName || v.name}>{v.fullName || v.name}</option>
                        ))}
                      </select>
                    ) : verifiersForPosition.length === 1 ? (
                      <div className="px-4 py-3 border border-indigo-100 rounded-xl bg-indigo-50 font-bold text-indigo-700 h-[50px] flex items-center">
                        {verifiersForPosition[0].fullName || verifiersForPosition[0].name}
                      </div>
                    ) : (
                      <div className="px-4 py-3 border border-red-100 rounded-xl bg-red-50 font-bold text-red-500 text-xs italic h-[50px] flex items-center">
                        Tiada pengguna untuk jawatan ini
                      </div>
                    )}
                 </div>
               </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
               <table className="w-full text-left">
                 <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b">
                   <tr>
                     <th className="p-6">Guru</th>
                     <th className="p-6">Tarikh / Minggu</th>
                     <th className="p-6">Subjek / Topik</th>
                     <th className="p-6 text-right">Tindakan</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y">
                   {pending.length === 0 ? (
                     <tr><td colSpan={4} className="p-24 text-center text-slate-400 italic font-medium">Tiada rekod menunggu semakan buat masa ini.</td></tr>
                   ) : (
                     pending.map(e => (
                       <tr key={e.id} className="hover:bg-slate-50/50 transition-colors">
                         <td className="p-6">
                            <div className="font-bold text-slate-800 text-base">{e.teacherName}</div>
                            <div className="text-[10px] text-indigo-500 font-bold tracking-tight">{e.teacherPosition}</div>
                         </td>
                         <td className="p-6">
                            <div className="text-sm font-medium text-slate-700">{e.date}</div>
                            <div className="text-[10px] font-bold text-slate-400">MINGGU {e.week}</div>
                         </td>
                         <td className="p-6">
                            <div className="text-sm font-bold text-slate-800">{e.subject}</div>
                            <div className="text-xs text-slate-500 truncate max-w-xs">{e.topic}</div>
                         </td>
                         <td className="p-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                               <button onClick={() => setSelectedPreviewERPH(e)} className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all" title="Pratonton"><Eye size={20} /></button>
                               <button 
                                onClick={() => handleVerify(e)} 
                                disabled={!selectedVerifierName}
                                className={`px-6 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 ${
                                  selectedVerifierName 
                                    ? 'bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-emerald-100' 
                                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                                }`}
                              >
                                <Check size={18} /> Sahkan
                              </button>
                            </div>
                         </td>
                       </tr>
                     ))
                   )}
                 </tbody>
               </table>
            </div>
          </div>
        )}

        {activeTab === 'verified' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <FolderCheck className="text-emerald-500" /> Rekod eRPH Telah Disahkan (Dikelompokkan Mengikut Guru)
            </h3>
            
            {Object.keys(groupedVerified).length === 0 ? (
              <div className="bg-white p-24 text-center text-slate-400 italic rounded-3xl border-2 border-dashed font-medium">
                Belum ada rekod eRPH yang disahkan setakat ini.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {Object.entries(groupedVerified).map(([teacherName, records]) => (
                  <div key={teacherName} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="bg-slate-50 px-8 py-5 flex items-center justify-between border-b">
                       <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg shadow-inner">
                           {teacherName.charAt(0)}
                         </div>
                         <div>
                            <h4 className="font-bold text-slate-900 text-lg">{teacherName}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bahasa Arab</p>
                         </div>
                       </div>
                       <div className="flex items-center gap-3">
                         <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-100">
                           {records.length} Rekod Disahkan
                         </span>
                       </div>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {records.map(r => (
                        <div key={r.id} className="px-8 py-5 flex items-center justify-between hover:bg-indigo-50/20 transition-all group">
                           <div className="flex flex-col">
                             <span className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{r.topic}</span>
                             <span className="text-[10px] font-bold text-slate-400 uppercase mt-0.5 tracking-tight">{r.subject} | MINGGU {r.week} | {r.date}</span>
                           </div>
                           <div className="flex items-center gap-6">
                              <div className="text-right flex flex-col hidden sm:flex">
                                <span className="text-[9px] font-black text-emerald-600 uppercase tracking-tighter">Disahkan Oleh</span>
                                <span className="text-xs font-bold text-slate-500">{r.verifiedBy}</span>
                              </div>
                              <button 
                                onClick={() => setSelectedPreviewERPH(r)}
                                className="p-3 text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white rounded-2xl transition-all shadow-sm"
                              >
                                <Eye size={20} />
                              </button>
                           </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800">Senarai Guru & Pentadbiran ({users.length})</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {users.map(u => (
                <div key={u.id} className={`bg-white p-8 rounded-3xl border-2 transition-all ${u.isBanned ? 'border-red-100 bg-red-50/20 opacity-70' : 'border-slate-100 shadow-sm'}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-5">
                       <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-2xl shadow-inner overflow-hidden">
                         {u.profilePicture ? <img src={u.profilePicture} className="w-full h-full object-cover" alt="Profile" /> : u.name.charAt(0).toUpperCase()}
                       </div>
                       <div>
                         <h4 className="font-bold text-slate-900 text-xl leading-tight">{u.fullName || u.name} {u.isBanned && <span className="text-red-500 text-[10px] uppercase ml-2 px-2 py-0.5 bg-red-100 rounded-full">DISEKAT</span>}</h4>
                         <p className="text-xs text-slate-400 font-bold mt-1">Role: {u.role} | Akses: {u.accessCount || 0}</p>
                       </div>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={() => setEditingUser(u)} className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all"><Edit2 size={20} /></button>
                       <button onClick={() => toggleBan(u.id)} className={`p-3 rounded-2xl transition-all ${u.isBanned ? 'text-emerald-500 bg-emerald-50 hover:bg-emerald-100' : 'text-red-400 bg-red-50 hover:bg-red-100'}`}>
                         {u.isBanned ? <Unlock size={20} /> : <Ban size={20} />}
                       </button>
                    </div>
                  </div>
                  <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-6 text-[10px] font-bold uppercase text-slate-400 tracking-widest">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">Username: <span className="text-slate-800 lowercase block text-sm mt-1">{u.name}</span></div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">Password: <span className="text-slate-800 block text-sm mt-1">********</span></div>
                    <div className="col-span-2 bg-indigo-50 p-3 rounded-xl border border-indigo-100">Position: <span className="text-indigo-600 block text-sm mt-1">{u.position || 'GURU SUBJEK (TIADA DATA)'}</span></div>
                  </div>
                </div>
              ))}
            </div>

            {editingUser && (
              <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 animate-in zoom-in-95 duration-200">
                  <h3 className="text-2xl font-black mb-8 text-slate-900 text-center uppercase tracking-tight">Kemas kini Akses</h3>
                  <form onSubmit={handleUpdateCreds} className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1.5 uppercase tracking-widest">Username Baru</label>
                      <input type="text" value={editingUser.name} onChange={e => setEditingUser({...editingUser, name: e.target.value})} className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-white text-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold" required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1.5 uppercase tracking-widest">Password Baru</label>
                      <input type="text" placeholder="Biarkan kosong jika tiada perubahan" onChange={e => setEditingUser({...editingUser, password: e.target.value})} className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-white text-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold" />
                    </div>
                    <div className="flex gap-4 pt-4">
                       <button type="submit" className="flex-1 py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl hover:bg-indigo-700 transition-all">Simpan</button>
                       <button type="button" onClick={() => setEditingUser(null)} className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-2xl transition-all hover:bg-slate-200">Batal</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'school' && (
          <div className="max-w-4xl mx-auto bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-xl">
             <h3 className="text-3xl font-black text-slate-900 mb-10 text-center uppercase tracking-tight">Konfigurasi Sekolah</h3>
             <div className="space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nama Rasmi Sekolah</label>
                    <input type="text" value={school.name} onChange={e => onUpdateSchool({...school, name: e.target.value})} className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-white text-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Alamat Lengkap (Untuk Header eRPH)</label>
                    <textarea rows={3} value={school.address} onChange={e => onUpdateSchool({...school, address: e.target.value})} className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-white text-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold" />
                  </div>
                  <div>
                     <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Kod Jabatan Sekolah</label>
                     <input type="text" value={school.code} onChange={e => onUpdateSchool({...school, code: e.target.value})} className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-white text-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold uppercase" />
                  </div>
                  <div>
                     <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">URL Logo Digital Sekolah</label>
                     <input type="text" value={school.logoUrl || ''} onChange={e => onUpdateSchool({...school, logoUrl: e.target.value})} className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-white text-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold" placeholder="https://..." />
                  </div>
               </div>
               <div className="pt-6">
                 <button 
                  className="w-full py-5 bg-gradient-to-r from-indigo-600 to-indigo-800 text-white font-black rounded-2xl shadow-2xl hover:opacity-95 transition-all text-lg uppercase"
                 >
                   Simpan Profil Sekolah
                 </button>
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
