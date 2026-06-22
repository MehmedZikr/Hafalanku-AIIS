import React, { useState, useEffect } from 'react';
import { 
  BookOpen, CheckCircle, Clock, Award, Users, PlusCircle, 
  TrendingUp, Search, Calendar, User, LogOut, ChevronRight, BarChart2
} from 'lucide-react';

// Mock Data Awal Surah Al-Qur'an untuk memudahkan input hafalan
const SURAH_LIST = [
  { id: 1, name: "Al-Fatihah", verses: 7, juz: 1 },
  { id: 78, name: "An-Naba'", verses: 40, juz: 30 },
  { id: 79, name: "An-Nazi'at", verses: 46, juz: 30 },
  { id: 80, name: "'Abasa", verses: 42, juz: 30 },
  { id: 81, name: "At-Takwir", verses: 29, juz: 30 },
  { id: 82, name: "Al-Infitar", verses: 19, juz: 30 },
  { id: 83, name: "Al-Mutaffifin", verses: 36, juz: 30 },
  { id: 84, name: "Al-Inshiqaq", verses: 25, juz: 30 },
  { id: 85, name: "Al-Buruj", verses: 22, juz: 30 },
  { id: 86, name: "At-Tariq", verses: 17, juz: 30 },
  { id: 87, name: "Al-A'la", verses: 19, juz: 30 },
  { id: 88, name: "Al-Ghashiyah", verses: 26, juz: 30 },
  { id: 89, name: "Al-Fajr", verses: 30, juz: 30 },
  { id: 90, name: "Al-Balad", verses: 20, juz: 30 },
  { id: 114, name: "An-Nas", verses: 6, juz: 30 }
];

const INITIAL_SANTRI = [
  { id: "S001", name: "Muhammad Zikra", kelas: "3-A", totalJuz: 2, lastZiadah: "An-Naba': 1-10", status: "Lancar" },
  { id: "S002", name: "Siti Sarah", kelas: "3-A", totalJuz: 3, lastZiadah: "An-Nazi'at: 1-15", status: "Sedang" },
  { id: "S003", name: "Ahmad Malik", kelas: "3-B", totalJuz: 1, lastZiadah: "Al-Fajr: 1-20", status: "Belum Lancar" }
];

const INITIAL_RECORDS = [
  { id: 1, santriId: "S001", santriName: "Muhammad Zikra", type: "Ziadah", surah: "An-Naba'", verses: "1-10", status: "Lancar", date: "2026-06-21", ustadz: "Ustadz Hidayat" },
  { id: 2, santriId: "S001", santriName: "Muhammad Zikra", type: "Muraja'ah", surah: "Al-Fatihah", verses: "1-7", status: "Lancar", date: "2026-06-20", ustadz: "Ustadz Hidayat" },
  { id: 3, santriId: "S002", santriName: "Siti Sarah", type: "Ziadah", surah: "An-Nazi'at", verses: "1-15", status: "Sedang", date: "2026-06-21", ustadz: "Ustadzah Aminah" }
];

export default function HafalankuApp() {
  // Authentication & Role State
  const [user, setUser] = useState({ loggedIn: true, role: 'ustadz', name: 'Ustadz Hidayat' }); // Default Guru untuk kelola data sekolah
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Data State with LocalStorage fallback
  const [santriList, setSantriList] = useState(INITIAL_SANTRI);
  const [records, setRecords] = useState(INITIAL_RECORDS);
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form Input State
  const [selectedSantri, setSelectedSantri] = useState('S001');
  const [recordType, setRecordType] = useState('Ziadah');
  const [selectedSurah, setSelectedSurah] = useState('An-Naba'');
  const [versesInput, setVersesInput] = useState('');
  const [statusQuality, setStatusQuality] = useState('Lancar');

  // Load from local storage if available
  useEffect(() => {
    const savedSantri = localStorage.getItem('akhyar_santri');
    const savedRecords = localStorage.getItem('akhyar_records');
    if (savedSantri) setSantriList(JSON.parse(savedSantri));
    if (savedRecords) setRecords(JSON.parse(savedRecords));
  }, []);

  // Save changes helper
  const saveToLocal = (newSantri, newRecords) => {
    localStorage.setItem('akhyar_santri', JSON.stringify(newSantri));
    localStorage.setItem('akhyar_records', JSON.stringify(newRecords));
  };

  // Handle Input Setoran Hafalan Baru
  const handleSubmitRecord = (e) => {
    e.preventDefault();
    if (!versesInput) return alert('Silakan isi rentang ayat!');

    const targetSantri = santriList.find(s => s.id === selectedSantri);
    
    const newRecord = {
      id: Date.now(),
      santriId: selectedSantri,
      santriName: targetSantri.name,
      type: recordType,
      surah: selectedSurah,
      verses: versesInput,
      status: statusQuality,
      date: new Date().toISOString().split('T')[0],
      ustadz: user.name
    };

    const updatedRecords = [newRecord, ...records];
    
    // Update snapshot terakhir di profil murid
    const updatedSantri = santriList.map(s => {
      if (s.id === selectedSantri) {
        return {
          ...s,
          lastZiadah: `${selectedSurah}: ${versesInput}`,
          status: statusQuality
        };
      }
      return s;
    });

    setRecords(updatedRecords);
    setSantriList(updatedSantri);
    saveToLocal(updatedSantri, updatedRecords);
    
    // Reset Form
    setVersesInput('');
    alert('Alhamdulillah, data hafalan berhasil disimpan!');
  };

  // Filter santri berdasarkan bar pencarian
  const filteredSantri = santriList.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.kelas.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      
      {/* HEADER / NAVIGATION BAR (Nuansa Hijau Tua & Emas Khhas Akhyar IS) */}
      <header className="bg-[#064e3b] text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-[#064e3b] p-2 rounded-xl font-bold text-xl shadow">
              AIIS
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-wide">Hafalanku AIIS</h1>
              <p className="text-xs text-amber-400 font-medium">SDIT Akhyar International Islamic School Bekasi</p>
            </div>
          </div>
          
          {/* Menu Navigasi Utama */}
          <nav className="flex items-center gap-2 text-sm">
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className={`px-3 py-1.5 rounded-lg transition font-medium ${activeTab === 'dashboard' ? 'bg-amber-500 text-[#064e3b]' : 'hover:bg-[#08664e]'}`}>
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('input')} 
              className={`px-3 py-1.5 rounded-lg transition font-medium ${activeTab === 'input' ? 'bg-amber-500 text-[#064e3b]' : 'hover:bg-[#08664e]'}`}>
              + Input Hafalan
            </button>
            <button 
              onClick={() => setActiveTab('santri')} 
              className={`px-3 py-1.5 rounded-lg transition font-medium ${activeTab === 'santri' ? 'bg-amber-500 text-[#064e3b]' : 'hover:bg-[#08664e]'}`}>
              Data Santri
            </button>
            
            <div className="h-6 w-px bg-emerald-800 mx-2 hidden sm:block"></div>
            
            <div className="flex items-center gap-2 text-xs bg-[#043427] px-3 py-1.5 rounded-full border border-emerald-700">
              <User size={14} className="text-amber-400" />
              <span className="hidden md:inline font-medium">{user.name} ({user.role})</span>
            </div>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT SPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        
        {/* TAMPILAN DASHBOARD UTAMA */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            
            {/* Banner Sambutan */}
            <div className="bg-gradient-to-r from-[#064e3b] to-[#0a7358] text-white p-6 rounded-2xl shadow-sm relative overflow-hidden">
              <div className="relative z-10 max-w-xl">
                <h2 className="text-2xl font-bold mb-1 text-amber-300">Sistem Monitoring Mutaba'ah Tahfizh</h2>
                <p className="text-sm text-emerald-100 leading-relaxed">
                  Selamat datang di Dashboard Hafalanku Akhyar. Memudahkan Ustadz/Ustadzah mengelola capaian Ziadah dan Muraja'ah santri secara realtime, transparan, dan terukur.
                </p>
              </div>
              <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-10 translate-y-10">
                <BookOpen size={240} />
              </div>
            </div>

            {/* Statistik Ringkas Ringkasan Sekolah */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700"><Users size={24} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Total Santri</p>
                  <p className="text-xl font-bold text-slate-800">{santriList.length}</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-amber-50 rounded-xl text-amber-700"><BookOpen size={24} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Setoran Pekan Ini</p>
                  <p className="text-xl font-bold text-slate-800">{records.length} Kali</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-xl text-blue-700"><CheckCircle size={24} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Predikat Lancar</p>
                  <p className="text-xl font-bold text-slate-800">
                    {santriList.filter(s => s.status === 'Lancar').length} Siswa
                  </p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-indigo-50 rounded-xl text-indigo-700"><TrendingUp size={24} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Rata-rata Capaian</p>
                  <p className="text-xl font-bold text-slate-800">2.1 Juz</p>
                </div>
              </div>
            </div>

            {/* Grid Log Aktivitas Terbaru & Progres Realtime */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Kolom Kiri: Riwayat Setoran Terakhir (Sama persis timeline hafalanku.com) */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-4 md:p-5">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="text-[#064e3b]" size={18} />
                    <h3 className="font-bold text-slate-800 text-base">Riwayat Setoran Mutaba'ah Terbaru</h3>
                  </div>
                  <span className="text-xs font-semibold bg-emerald-50 text-[#064e3b] px-2.5 py-1 rounded-full">Live</span>
                </div>

                <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto pr-1">
                  {records.map((rec) => (
                    <div key={rec.id} className="py-3 flex justify-between items-start gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800 text-sm">{rec.santriName}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            rec.type === 'Ziadah' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {rec.type}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          Surah <span className="font-semibold text-slate-900">{rec.surah}</span> Ayat {rec.verses}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                          <Calendar size={10} /> {rec.date} • Disimak oleh {rec.ustadz}
                        </p>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        rec.status === 'Lancar' ? 'bg-green-50 text-green-700 border border-green-200' :
                        rec.status === 'Sedang' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                        'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        {rec.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kolom Kanan: Papan Peringkat / Top Hafiz Cilik */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 md:p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="text-amber-500" size={18} />
                  <h3 className="font-bold text-slate-800 text-base">Apresiasi Hafalan Tertinggi</h3>
                </div>
                
                <div className="space-y-3">
                  {santriList.sort((a,b) => b.totalJuz - a.totalJuz).map((s, idx) => (
                    <div key={s.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${
                          idx === 0 ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{s.name}</p>
                          <p className="text-xs text-slate-500">Kelas {s.kelas}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-extrabold text-[#064e3b]">{s.totalJuz} Juz</p>
                        <p className="text-[10px] text-emerald-600 font-medium">Hafal</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: FORM TAMBAH/INPUT SETORAN MUTABA'AH */}
        {activeTab === 'input' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-[#064e3b] text-white p-5">
              <h3 className="font-bold text-lg flex items-center gap-2 text-amber-300">
                <PlusCircle size={20} /> Form Input Hafalan & Muraja'ah
              </h3>
              <p className="text-xs text-emerald-100 mt-1">Gunakan form ini saat menyimak hafalan santri di kelas.</p>
            </div>
            
            <form onSubmit={handleSubmitRecord} className="p-6 space-y-5">
              
              {/* Pilih Nama Murid */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Pilih Santri / Murid</label>
                <select 
                  value={selectedSantri}
                  onChange={(e) => setSelectedSantri(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#064e3b]">
                  {santriList.map(s => (
                    <option key={s.id} value={s.id}>{s.name} - Kelas {s.kelas}</option>
                  ))}
                </select>
              </div>

              {/* Jenis Setoran */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Jenis Setoran</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRecordType('Ziadah')}
                    className={`p-3 rounded-xl border text-center font-bold text-sm transition ${
                      recordType === 'Ziadah' ? 'bg-emerald-50 border-[#064e3b] text-[#064e3b]' : 'bg-white border-slate-200 text-slate-600'
                    }`}>
                    Ziadah (Baru)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRecordType('Muraja'ah')}
                    className={`p-3 rounded-xl border text-center font-bold text-sm transition ${
                      recordType === 'Muraja'ah' ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-white border-slate-200 text-slate-600'
                    }`}>
                    Muraja'ah (Ulang)
                  </button>
                </div>
              </div>

              {/* Surah & Ayat Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Pilih Surah</label>
                  <select 
                    value={selectedSurah}
                    onChange={(e) => setSelectedSurah(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#064e3b]">
                    {SURAH_LIST.map(surah => (
                      <option key={surah.id} value={surah.name}>{surah.id}. {surah.name} ({surah.verses} Ayat)</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Rentang Ayat</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: 1-10 atau 15" 
                    value={versesInput}
                    onChange={(e) => setVersesInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#064e3b]"
                  />
                </div>
              </div>

              {/* Kualitas Kelancaran */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Tingkat Kelancaran</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Lancar', 'Sedang', 'Belum Lancar'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setStatusQuality(lvl)}
                      className={`py-2 px-1 rounded-lg border text-center text-xs font-semibold transition ${
                        statusQuality === lvl ? 'bg-amber-500 border-amber-600 text-white' : 'bg-white border-slate-200 text-slate-600'
                      }`}>
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tombol Simpan Submit */}
              <button
                type="submit"
                className="w-full bg-[#064e3b] text-white py-3 rounded-xl font-bold text-sm shadow hover:bg-[#053d2e] transition mt-2">
                Simpan Setoran Mutaba'ah
              </button>
            </form>
          </div>
        )}

        {/* TAB 3: DATA MASTER SANTRI & PROGRES TABULASI */}
        {activeTab === 'santri' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            
            {/* Header Data Santri */}
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-2">
                <Users size={18} className="text-[#064e3b]" />
                <h3 className="font-bold text-slate-800 text-base">Database Capaian Murid (SDIT Akhyar)</h3>
              </div>
              <div className="relative w-full sm:w-64">
                <Search size={16} className="absolute left-3 top-3 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Cari nama atau kelas..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:border-[#064e3b]"
                />
              </div>
            </div>

            {/* Tabel Data Santri */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="p-4">ID</th>
                    <th className="p-4">Nama Santri</th>
                    <th className="p-4">Kelas</th>
                    <th className="p-4">Total Hafalan</th>
                    <th className="p-4">Setoran Terakhir</th>
                    <th className="p-4 text-center">Status Kelancaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {filteredSantri.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70 transition">
                      <td className="p-4 font-mono text-xs text-slate-400">{s.id}</td>
                      <td className="p-4 font-bold text-slate-800">{s.name}</td>
                      <td className="p-4"><span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded text-xs font-medium">{s.kelas}</span></td>
                      <td className="p-4 font-semibold text-[#064e3b]">{s.totalJuz} Juz Al-Qur'an</td>
                      <td className="p-4 text-xs text-slate-600">{s.lastZiadah}</td>
                      <td className="p-4 text-center">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                          s.status === 'Lancar' ? 'bg-green-100 text-green-800' :
                          s.status === 'Sedang' ? 'bg-amber-100 text-amber-800' :
                          'bg-rose-100 text-rose-800'
                        }`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredSantri.length === 0 && (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-slate-400 text-sm">
                        Data santri tidak ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-4 border-t border-slate-800 text-center mt-12">
        <p>© 2026 SDIT Akhyar International Islamic School Bekasi • Aplikasi Hafalanku Internal v1.0</p>
        <p className="text-slate-600 mt-1">Dibuat khusus untuk optimalisasi mutaba'ah Al-Qur'an secara digital.</p>
      </footer>

    </div>
  );
}
