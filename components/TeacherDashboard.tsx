
import React, { useState, useEffect } from 'react';
import { UserProfile, ERPH, SchoolProfile } from '../types';
import { UserCircle, PenTool, FileText, AlertCircle } from 'lucide-react';
import TeacherProfileView from './TeacherProfileView';
import ERPHGenerator from './ERPHGenerator';
import ERPHList from './ERPHList';

interface TeacherDashboardProps {
  user: UserProfile;
  erphs: ERPH[];
  onSave: (erph: ERPH) => void;
  onUpdate: (erph: ERPH) => void;
  onDelete: (id: string) => void;
  school: SchoolProfile;
  onUpdateProfile: (user: UserProfile) => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user, erphs, onSave, onUpdate, onDelete, school, onUpdateProfile }) => {
  const isProfileIncomplete = !user.fullName || !user.position || !user.majorSubject;
  const [activeTab, setActiveTab] = useState<'profile' | 'generate' | 'list'>(isProfileIncomplete ? 'profile' : 'generate');

  useEffect(() => {
    if (isProfileIncomplete) {
      setActiveTab('profile');
    }
  }, [isProfileIncomplete]);

  return (
    <div className="space-y-6">
      {isProfileIncomplete && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center gap-3 animate-pulse">
          <AlertCircle className="text-amber-600" />
          <p className="text-sm font-bold text-amber-800">
            Sila lengkapkan Profil Guru anda sebelum menjana eRPH.
          </p>
        </div>
      )}

      <div className="bg-white p-1 rounded-xl shadow-sm inline-flex border border-slate-200 no-print overflow-x-auto max-w-full">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all text-sm font-semibold whitespace-nowrap ${
            activeTab === 'profile' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <UserCircle size={18} /> Profil Guru
        </button>
        <button
          onClick={() => !isProfileIncomplete && setActiveTab('generate')}
          disabled={isProfileIncomplete}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all text-sm font-semibold whitespace-nowrap ${
            activeTab === 'generate' ? 'bg-indigo-600 text-white shadow-md' : 
            isProfileIncomplete ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <PenTool size={18} /> Jana eRPH
        </button>
        <button
          onClick={() => !isProfileIncomplete && setActiveTab('list')}
          disabled={isProfileIncomplete}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all text-sm font-semibold whitespace-nowrap ${
            activeTab === 'list' ? 'bg-indigo-600 text-white shadow-md' : 
            isProfileIncomplete ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <FileText size={18} /> Senarai eRPH
        </button>
      </div>

      <div className="animate-in fade-in duration-500">
        {activeTab === 'profile' && <TeacherProfileView user={user} onUpdate={onUpdateProfile} />}
        {activeTab === 'generate' && <ERPHGenerator user={user} onSave={onSave} />}
        {activeTab === 'list' && <ERPHList erphs={erphs} onUpdate={onUpdate} onDelete={onDelete} school={school} />}
      </div>
    </div>
  );
};

export default TeacherDashboard;
