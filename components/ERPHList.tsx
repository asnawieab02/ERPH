
import React, { useState } from 'react';
import { ERPH, SchoolProfile } from '../types';
import { Search, Eye, Printer, Trash2, Copy, Send, CheckCircle, Clock } from 'lucide-react';
import ERPHPreview from './ERPHPreview';

interface ERPHListProps {
  erphs: ERPH[];
  onUpdate: (erph: ERPH) => void;
  onDelete: (id: string) => void;
  school: SchoolProfile;
}

const ERPHList: React.FC<ERPHListProps> = ({ erphs, onUpdate, onDelete, school }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedERPH, setSelectedERPH] = useState<ERPH | null>(null);

  const filtered = erphs.filter(e => 
    e.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const weeks = Array.from(new Set(filtered.map(e => e.week))).sort((a: number, b: number) => b - a);

  if (selectedERPH) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between no-print bg-white p-4 rounded-xl border">
          <button onClick={() => setSelectedERPH(null)} className="text-slate-500 hover:text-indigo-600 font-bold flex items-center gap-2">&larr; Kembali</button>
          <button onClick={() => window.print()} className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-bold flex items-center gap-2 shadow-md"><Printer size={18} /> Cetak Sekarang</button>
        </div>
        <ERPHPreview erph={selectedERPH} school={school} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-3 shadow-sm">
        <Search className="text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Cari subjek, kelas atau topik..." 
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full outline-none text-slate-700 bg-white"
        />
      </div>

      {weeks.map(week => (
        <div key={week} className="space-y-4">
          <h3 className="text-sm font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-4 py-2 rounded-lg inline-block">Minggu {week}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.filter(e => e.week === week).map(e => (
              <div key={e.id} className="bg-white rounded-2xl border p-5 shadow-sm hover:shadow-md transition-all group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">{e.topic || 'Tiada Tajuk'}</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase">{e.subject} | {e.class}</p>
                  </div>
                  <div className={`p-1.5 rounded-full ${e.status === 'Approved' ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'}`}>
                    {e.status === 'Approved' ? <CheckCircle size={16} /> : <Clock size={16} />}
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t flex items-center justify-between">
                  <div className="flex gap-1">
                    <button onClick={() => setSelectedERPH(e)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-lg"><Eye size={16} /></button>
                    <button onClick={() => {
                       const duplicate = {...e, id: Math.random().toString(36).substr(2, 9), status: 'Draft', createdAt: new Date().toISOString()};
                       onUpdate(duplicate as any);
                       alert("Rekod disalin ke draft.");
                    }} className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-slate-50 rounded-lg"><Copy size={16} /></button>
                    <button onClick={() => onDelete(e.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded-lg"><Trash2 size={16} /></button>
                  </div>
                  
                  {e.status === 'Draft' && (
                    <button 
                      onClick={() => onUpdate({...e, status: 'Sent'})}
                      className="px-4 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm"
                    >
                      <Send size={12} /> Hantar
                    </button>
                  )}
                  {e.status === 'Sent' && <span className="text-[10px] font-bold text-amber-500 uppercase">Menunggu...</span>}
                  {e.status === 'Approved' && <span className="text-[10px] font-bold text-emerald-500 uppercase">Disahkan</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className="py-20 text-center text-slate-400 bg-white rounded-3xl border-2 border-dashed">
          Tiada rekod ditemui.
        </div>
      )}
    </div>
  );
};

export default ERPHList;
