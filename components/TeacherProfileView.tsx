
import React, { useState } from 'react';
import { UserProfile, Position, ArabicSubject } from '../types';
import { Save, Camera, Check } from 'lucide-react';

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

const SUBJECTS: ArabicSubject[] = [
  'LUGHAH ARABIAH MU\'ASIRAH',
  'USULUDDIN',
  'SYARIAH',
  'ADAB WAL BALAGHAH',
  'MANAHIJ ULUM ISLAMIYAH',
  'KELAS KEMAHIRAN QURAN'
];

interface TeacherProfileViewProps {
  user: UserProfile;
  onUpdate: (user: UserProfile) => void;
}

const TeacherProfileView: React.FC<TeacherProfileViewProps> = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState<Partial<UserProfile>>({ ...user });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, profilePicture: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleMinor = (sub: ArabicSubject) => {
    const current = formData.minorSubjects || [];
    if (current.includes(sub)) {
      setFormData({ ...formData, minorSubjects: current.filter(s => s !== sub) });
    } else {
      setFormData({ ...formData, minorSubjects: [...current, sub] });
    }
  };

  const handleSave = () => {
    if (!formData.fullName || !formData.position || !formData.majorSubject) {
      alert("Sila lengkapkan Nama Penuh, Jawatan dan Subjek Major.");
      return;
    }
    onUpdate(formData as UserProfile);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl mx-auto">
      <div className="bg-indigo-600 h-24 relative">
        <div className="absolute -bottom-12 left-8 group">
          <label className="cursor-pointer relative block">
            {formData.profilePicture ? (
              <img src={formData.profilePicture} className="w-24 h-24 rounded-2xl border-4 border-white object-cover shadow-md" alt="Profile" />
            ) : (
              <div className="w-24 h-24 rounded-2xl border-4 border-white bg-slate-100 flex items-center justify-center text-slate-300">
                <Camera size={32} />
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Camera className="text-white" size={20} />
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
          </label>
        </div>
      </div>

      <div className="pt-16 pb-12 px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nama Penuh</label>
              <input 
                type="text" 
                value={formData.fullName || ''}
                onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900 outline-none transition-all"
                placeholder="Cth: Ustaz Ahmad Zulfadhli"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Jawatan</label>
              <select 
                value={formData.position || ''}
                onChange={e => setFormData({ ...formData, position: e.target.value as Position })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900 outline-none transition-all"
              >
                <option value="">Pilih Jawatan</option>
                {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Subjek Major</label>
              <select 
                value={formData.majorSubject || ''}
                onChange={e => setFormData({ ...formData, majorSubject: e.target.value as ArabicSubject })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900 outline-none transition-all"
              >
                <option value="">Pilih Major</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Subjek Tambahan (Akademik)</label>
              <input 
                type="text" 
                value={formData.optionalSubject || ''}
                onChange={e => setFormData({ ...formData, optionalSubject: e.target.value })}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900 outline-none transition-all"
                placeholder="Cth: Matematik / Sejarah"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-3 tracking-widest">Subjek Minor (Boleh pilih pelbagai)</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {SUBJECTS.map(s => (
              <button
                key={s}
                onClick={() => toggleMinor(s)}
                className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                  formData.minorSubjects?.includes(s) 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                    : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50'
                }`}
              >
                <span className="text-xs font-bold leading-tight">{s}</span>
                {formData.minorSubjects?.includes(s) && <Check size={16} />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all"
          >
            <Save size={20} /> Simpan Profil
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfileView;
