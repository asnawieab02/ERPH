
import React, { useState, useEffect } from 'react';
import { UserProfile, ERPH, ArabicSubject } from '../types';
import { Sparkles, Save, Loader2, Info } from 'lucide-react';
import { generateArabicRPHContent } from '../services/geminiService';

const BBM_ITEMS = [
  { ar: 'الكتاب المدرسي', ms: 'Buku Teks' },
  { ar: 'الحاسوب المحمول', ms: 'Komputer Riba' },
  { ar: 'جهاز العرض', ms: 'Projektor LCD' },
  { ar: 'اللوحة البيضاء', ms: 'Papan Putih' },
  { ar: 'شبكة الإنترنت', ms: 'Rangkaian Internet' },
  { ar: 'بطاقات الكلمات', ms: 'Kad Perkataan' },
  { ar: 'السماعات', ms: 'Pembesar Suara' },
  { ar: 'الملصقات التعليمية', ms: 'Poster Pendidikan' },
  { ar: 'الفيديو التعليمي', ms: 'Video Pendidikan' },
  { ar: 'المجسمات', ms: 'Model / Bahan Maujud' },
  { ar: 'التطبيقات الرقمية', ms: 'Aplikasi Digital' },
  { ar: 'أوراق العمل', ms: 'Lembaran Kerja' }
];

interface ERPHGeneratorProps {
  user: UserProfile;
  onSave: (erph: ERPH) => void;
}

const ERPHGenerator: React.FC<ERPHGeneratorProps> = ({ user, onSave }) => {
  const [loading, setLoading] = useState(false);
  const teacherSubjects = [
    ...(user.majorSubject ? [user.majorSubject] : []),
    ...(user.minorSubjects || []),
    ...(user.optionalSubject ? [user.optionalSubject] : [])
  ];

  const [formData, setFormData] = useState<Partial<ERPH>>({
    date: new Date().toISOString().split('T')[0],
    day: 'Isnin',
    week: 1,
    subject: teacherSubjects[0] || '',
    class: '',
    startTime: '08:00',
    endTime: '09:00',
    topic: '',
    subTopic: '',
    contentStandard: '',
    learningStandard: '',
    skills: '',
    objectives: ['', '', ''],
    induction: '',
    activities: ['', '', ''],
    conclusion: '',
    bbm: [],
    studentsTotal: 0,
    studentsPresent: 0,
    reflectionText: '',
  });

  // Handle Automatic Attendance Reflection Text
  useEffect(() => {
    const prefix = `Seramai ${formData.studentsPresent || 0} daripada ${formData.studentsTotal || 0} telah `;
    
    // Only update if current reflection doesn't start with the new prefix
    // and try to preserve the custom "telah ..." part if possible
    setFormData(prev => {
      let currentTelahPart = "mencapai objektif pembelajaran hari ini.";
      if (prev.reflectionText?.includes(' telah ')) {
        currentTelahPart = prev.reflectionText.split(' telah ')[1] || currentTelahPart;
      }
      return { ...prev, reflectionText: prefix + currentTelahPart };
    });
  }, [formData.studentsPresent, formData.studentsTotal]);

  const handleGenerateAI = async () => {
    if (!formData.topic || !formData.learningStandard) {
      alert("Sila isi Tajuk dan Standard Pembelajaran.");
      return;
    }
    setLoading(true);
    try {
      const result = await generateArabicRPHContent({
        subject: formData.subject!,
        topic: formData.topic!,
        subTopic: formData.subTopic!,
        grade: formData.class!,
        learningStandard: formData.learningStandard!
      });
      setFormData(prev => ({
        ...prev,
        objectives: result.objectives,
        induction: result.induction,
        activities: result.activities,
        conclusion: result.conclusion,
      }));
    } catch (e) {
      alert("Gagal menjana AI.");
    } finally {
      setLoading(false);
    }
  };

  const submitSave = () => {
    const fullData = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      teacherId: user.id,
      teacherName: user.fullName || user.name,
      teacherPosition: user.position,
      status: 'Draft' as const,
      createdAt: new Date().toISOString()
    } as ERPH;
    onSave(fullData);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12">
      <div className="lg:col-span-12 space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Info className="text-indigo-600" /> Maklumat Asas & Jadual
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Tarikh</label>
              <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Hari</label>
              <select value={formData.day} onChange={e => setFormData({...formData, day: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none">
                {['Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu','Ahad'].map(h => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Minggu</label>
              <input type="number" value={formData.week} onChange={e => setFormData({...formData, week: parseInt(e.target.value)})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Subjek</label>
              <select value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-indigo-700 font-bold focus:ring-2 focus:ring-indigo-500 outline-none">
                {teacherSubjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Kelas</label>
              <input type="text" value={formData.class} onChange={e => setFormData({...formData, class: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Cth: 1 Al-Falah" />
            </div>
            <div className="flex gap-2">
               <div className="flex-1">
                 <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Mula</label>
                 <input type="time" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} className="w-full px-2 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none text-xs" />
               </div>
               <div className="flex-1">
                 <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Tamat</label>
                 <input type="time" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} className="w-full px-2 py-2.5 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none text-xs" />
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6 uppercase tracking-wider">Kandungan Kurikulum (اللغة العربية)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">الموضوع (Tajuk Utama)</label>
                <input type="text" value={formData.topic} onChange={e => setFormData({...formData, topic: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 font-arabic text-xl text-right focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm" dir="rtl" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">الموضوع الفرعي (Tajuk Sisipan)</label>
                <input type="text" value={formData.subTopic} onChange={e => setFormData({...formData, subTopic: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 font-arabic text-xl text-right focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm" dir="rtl" />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">معيار المحتوى (Standard Kandungan)</label>
                <input type="text" value={formData.contentStandard} onChange={e => setFormData({...formData, contentStandard: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 font-arabic text-xl text-right focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm" dir="rtl" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">معيار التعلم (Standard Pembelajaran)</label>
                <input type="text" value={formData.learningStandard} onChange={e => setFormData({...formData, learningStandard: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 font-arabic text-xl text-right focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm" dir="rtl" />
              </div>
            </div>
          </div>
          <button 
            onClick={handleGenerateAI}
            disabled={loading}
            className="mt-8 w-full py-5 bg-gradient-to-r from-indigo-600 to-indigo-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-95 transition-all shadow-xl shadow-indigo-100"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
            Jana Cadangan AI (Pengajaran & Pembelajaran)
          </button>
        </div>

        {formData.induction && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 animate-in slide-in-from-top-4 duration-500">
            <h3 className="text-xl font-bold text-slate-800 mb-6 uppercase tracking-wider">Pratonton Pengajaran (AI)</h3>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold text-indigo-500 uppercase mb-2 tracking-widest">أهداف التعلم (Objektif)</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {formData.objectives?.map((obj, i) => (
                    <textarea key={i} value={obj} onChange={e => {
                      const newObj = [...formData.objectives!];
                      newObj[i] = e.target.value;
                      setFormData({...formData, objectives: newObj});
                    }} className="w-full p-4 border border-slate-200 rounded-xl bg-white text-slate-900 font-arabic text-lg text-right focus:ring-2 focus:ring-indigo-500 outline-none" rows={3} dir="rtl" />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-xs font-bold text-indigo-500 uppercase mb-2 tracking-widest">المقدمة (Set Induksi)</p>
                  <textarea value={formData.induction} onChange={e => setFormData({...formData, induction: e.target.value})} className="w-full p-5 border border-slate-200 rounded-xl bg-white text-slate-900 font-arabic text-lg text-right focus:ring-2 focus:ring-indigo-500 outline-none" rows={4} dir="rtl" />
                </div>
                <div>
                  <p className="text-xs font-bold text-indigo-500 uppercase mb-2 tracking-widest">الخاتمة (Penutup)</p>
                  <textarea value={formData.conclusion} onChange={e => setFormData({...formData, conclusion: e.target.value})} className="w-full p-5 border border-slate-200 rounded-xl bg-white text-slate-900 font-arabic text-lg text-right focus:ring-2 focus:ring-indigo-500 outline-none" rows={4} dir="rtl" />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-indigo-500 uppercase mb-2 tracking-widest">الأنشطة (Aktiviti PdP)</p>
                <div className="space-y-4">
                   {formData.activities?.map((act, i) => (
                     <textarea key={i} value={act} onChange={e => {
                       const newAct = [...formData.activities!];
                       newAct[i] = e.target.value;
                       setFormData({...formData, activities: newAct});
                     }} className="w-full p-4 border border-slate-200 rounded-xl bg-white text-slate-900 font-arabic text-lg text-right focus:ring-2 focus:ring-indigo-500 outline-none" rows={3} dir="rtl" />
                   ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6 uppercase tracking-wider">المواد التعليمية المساعدة (BBM)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {BBM_ITEMS.map((item, i) => (
              <label key={i} className={`flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all ${formData.bbm?.includes(item.ar) ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 bg-white hover:bg-slate-50'}`}>
                <input 
                  type="checkbox" 
                  checked={formData.bbm?.includes(item.ar)} 
                  onChange={e => {
                    const current = formData.bbm || [];
                    setFormData({...formData, bbm: e.target.checked ? [...current, item.ar] : current.filter(b => b !== item.ar)});
                  }}
                  className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" 
                />
                <div className="leading-tight">
                  <div className="font-arabic text-lg text-slate-800">{item.ar}</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase">{item.ms}</div>
                </div>
              </label>
            ))}
          </div>
          <div className="mt-6">
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Bahan Lain (Jika ada)</label>
            <input type="text" value={formData.bbmOther} onChange={e => setFormData({...formData, bbmOther: e.target.value})} className="w-full px-5 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Nyatakan bahan lain..." />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6 uppercase tracking-wider">Refleksi & Penutup</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-6">
               <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Jumlah Murid</label>
                  <input type="number" value={formData.studentsTotal} onChange={e => setFormData({...formData, studentsTotal: parseInt(e.target.value)})} className="w-full px-5 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none text-xl font-bold" />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Murid Hadir</label>
                  <input type="number" value={formData.studentsPresent} onChange={e => setFormData({...formData, studentsPresent: parseInt(e.target.value)})} className="w-full px-5 py-3 border border-slate-200 rounded-xl bg-white text-emerald-600 focus:ring-2 focus:ring-indigo-500 outline-none text-xl font-bold" />
               </div>
            </div>
            <div className="md:col-span-2 space-y-6">
               <div>
                 <label className="block text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Ulasan Refleksi (Automatik & Boleh Diedit)</label>
                 <textarea 
                    value={formData.reflectionText} 
                    onChange={e => setFormData({...formData, reflectionText: e.target.value})} 
                    className="w-full p-5 border border-slate-200 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700 font-medium" rows={4} 
                 />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Tangguh PdP (Sila pilih jika berkaitan)</label>
                  <select value={formData.defermentReason} onChange={e => setFormData({...formData, defermentReason: e.target.value})} className="w-full px-5 py-3 border border-slate-200 rounded-xl bg-white text-red-600 font-bold focus:ring-2 focus:ring-indigo-500 outline-none">
                    <option value="">Tiada Penangguhan</option>
                    <option>Cuti Peristiwa / Cuti Umum</option>
                    <option>Mesyuarat / Kursus Dalaman</option>
                    <option>Program Khas Sekolah</option>
                    <option>Peperiksaan / Pentaksiran</option>
                    <option>Aktiviti Luar Bilik Darjah</option>
                    <option>Masalah Kesihatan (MC/CRK)</option>
                    <option>Sesi Kaunseling / Taklimat Khas</option>
                  </select>
               </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <button 
            onClick={submitSave}
            className="px-16 py-5 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-100 flex items-center gap-4 text-lg"
          >
            <Save size={24} /> Simpan eRPH & Rekod
          </button>
        </div>
      </div>
    </div>
  );
};

export default ERPHGenerator;
