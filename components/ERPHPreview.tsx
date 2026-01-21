
import React from 'react';
import { ERPH, SchoolProfile } from '../types';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface ERPHPreviewProps {
  erph: ERPH;
  school: SchoolProfile;
}

const ERPHPreview: React.FC<ERPHPreviewProps> = ({ erph, school }) => {
  const isVerified = erph.status === 'Approved';

  return (
    <div className="bg-white border border-slate-300 p-8 md:p-12 shadow-sm max-w-4xl mx-auto print:shadow-none print:border-none print:p-0 font-serif">
      <div className="flex items-center gap-8 border-b-2 border-slate-900 pb-6 mb-8">
        <div className="w-24 h-24 shrink-0 flex items-center justify-center border border-slate-100 p-1">
          {school.logoUrl ? (
            <img src={school.logoUrl} className="max-w-full max-h-full object-contain" alt="Logo" />
          ) : (
            <div className="bg-slate-50 text-[10px] text-slate-300 p-4 text-center">LOGO SEKOLAH</div>
          )}
        </div>
        <div className="text-center flex-1">
          <h1 className="text-xl font-bold text-slate-900 uppercase leading-tight">{school.name}</h1>
          <p className="text-xs text-slate-600 mt-1 whitespace-pre-line uppercase">{school.address}</p>
        </div>
        <div className="w-32 border-2 border-slate-900 p-2 text-center shrink-0">
          <div className="text-[10px] font-bold uppercase">Minggu</div>
          <div className="text-2xl font-bold">{erph.week}</div>
        </div>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-xl font-bold uppercase underline decoration-2 underline-offset-8">Rancangan Pengajaran Harian</h2>
      </div>

      <div className="grid grid-cols-2 gap-y-4 gap-x-12 mb-8 border-2 border-slate-900 p-6 bg-slate-50/20">
        <div><span className="text-[10px] font-bold text-slate-500 uppercase">Tarikh / Hari</span><p className="font-bold">{erph.date} ({erph.day})</p></div>
        <div><span className="text-[10px] font-bold text-slate-500 uppercase">Masa</span><p className="font-bold">{erph.startTime} - {erph.endTime}</p></div>
        <div><span className="text-[10px] font-bold text-slate-500 uppercase">Kelas</span><p className="font-bold">{erph.class}</p></div>
        <div><span className="text-[10px] font-bold text-slate-500 uppercase">Subjek</span><p className="font-bold">{erph.subject}</p></div>
        <div className="col-span-2"><span className="text-[10px] font-bold text-slate-500 uppercase">Nama Guru / Jawatan</span><p className="font-bold uppercase">{erph.teacherName} ({erph.teacherPosition})</p></div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-slate-200 pb-6">
          <section>
            <h3 className="font-bold border-b border-slate-900 mb-2 py-1 uppercase text-sm">الموضوع / العنوان</h3>
            <p className="font-arabic text-xl text-right leading-loose" dir="rtl">{erph.topic}</p>
            <p className="text-xs italic text-slate-500 mt-1">{erph.subTopic}</p>
          </section>
          <section>
            <h3 className="font-bold border-b border-slate-900 mb-2 py-1 uppercase text-sm">معيار التعلم</h3>
            <p className="font-arabic text-xl text-right leading-loose" dir="rtl">{erph.learningStandard}</p>
          </section>
        </div>

        <section className="bg-slate-50 p-6 rounded-lg border border-slate-100">
          <h3 className="font-bold border-b border-slate-900 mb-4 py-1 uppercase text-sm">أهداف التعلم و الأنشطة</h3>
          <div className="space-y-4">
             <div>
               <p className="text-[10px] font-bold text-indigo-600 mb-1">أهداف التعلم :</p>
               <ul className="font-arabic text-right space-y-1 list-none text-lg" dir="rtl">
                 {erph.objectives?.map((o, i) => <li key={i}>- {o}</li>)}
               </ul>
             </div>
             <div className="pt-4 border-t border-slate-200">
               <p className="text-[10px] font-bold text-indigo-600 mb-1">خطوات التدريس :</p>
               <div className="font-arabic text-right leading-relaxed text-lg" dir="rtl">
                 <p className="font-bold underline mb-2">المقدمة:</p>
                 <p className="mb-4">{erph.induction}</p>
                 <p className="font-bold underline mb-2">الأنشطة:</p>
                 <ol className="space-y-2 mb-4">
                   {erph.activities?.map((a, i) => <li key={i}>{i+1}. {a}</li>)}
                 </ol>
                 <p className="font-bold underline mb-2">الخاتمة:</p>
                 <p>{erph.conclusion}</p>
               </div>
             </div>
          </div>
        </section>

        <section>
          <h3 className="font-bold border-b border-slate-900 mb-3 py-1 uppercase text-sm">المواد التعليمية (BBM)</h3>
          <div className="flex flex-wrap gap-2">
            {erph.bbm?.map((b, i) => (
              <span key={i} className="px-3 py-1 bg-white border border-slate-200 rounded text-sm font-arabic" dir="rtl">{b}</span>
            ))}
            {erph.bbmOther && <span className="px-3 py-1 bg-white border border-slate-200 rounded text-xs italic">{erph.bbmOther}</span>}
          </div>
        </section>

        <section className="pt-4">
          <h3 className="font-bold border-b border-slate-900 mb-3 py-1 uppercase text-sm">Refleksi / Ulasan</h3>
          <p className="text-sm leading-relaxed text-slate-700">{erph.reflectionText}</p>
          {erph.defermentReason && (
            <div className="mt-3 p-3 bg-red-50 text-red-700 text-xs font-bold rounded border border-red-200 flex items-center gap-2">
              <AlertTriangle size={14} /> PDP DITANGGUHKAN: {erph.defermentReason}
            </div>
          )}
        </section>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-12 pt-8 border-t-2 border-slate-900">
        <div className="text-center">
          <div className="h-20 flex items-center justify-center">
             <span className="text-[10px] font-bold text-slate-300 italic">Disediakan Oleh</span>
          </div>
          <p className="font-bold border-t border-slate-400 pt-2 uppercase text-slate-900">{erph.teacherName}</p>
          <p className="text-[10px] font-bold text-slate-500 uppercase">Guru Mata Pelajaran</p>
        </div>
        
        <div className="text-center relative">
          {isVerified ? (
            <>
              <div className="absolute -top-14 left-1/2 -translate-x-1/2 flex flex-col items-center">
                 <ShieldCheck className="text-emerald-500" size={40} />
                 <span className="text-[8px] font-black text-emerald-600 uppercase tracking-tighter">DISEMAK SECARA DIGITAL</span>
              </div>
              <div className="h-20 flex items-end justify-center">
                <span className="text-[10px] font-bold text-slate-400 mb-2">Tarikh Semakan: {erph.verificationDate}</span>
              </div>
              <p className="font-bold border-t border-slate-400 pt-2 uppercase text-slate-900">
                {erph.verifiedBy}
              </p>
              <p className="text-[10px] font-bold text-slate-500 uppercase">
                {erph.verifiedPosition}
              </p>
            </>
          ) : (
            <>
              <div className="h-20 flex items-center justify-center">
                 <div className="px-4 py-2 border-2 border-dashed border-red-200 text-red-300 rounded-xl text-xs font-bold uppercase rotate-[-5deg]">
                   RPH Belum Disahkan
                 </div>
              </div>
              <div className="font-bold border-t border-slate-400 pt-2 uppercase text-slate-200">
                ...................................................
              </div>
              <p className="text-[10px] font-bold text-slate-300 uppercase">
                Pengetua / Penyemak
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ERPHPreview;
