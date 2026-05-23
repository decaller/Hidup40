import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, RefreshCw, Users, Shield, Plus, ArrowRight, Settings, 
  Play, ArrowLeft, UserPlus, Layers, ZoomIn, Eye, MessageSquare, 
  Heart, Compass, AlertTriangle, CheckCircle2, X, Sparkles, HelpCircle,
  Printer, FileText
} from 'lucide-react';
import { DECKS_DATA } from './lib/decksData';


// Vocabulary and Mock Data for Authentic Simulation
const ISLAMIC_WORDS = [
  "Amanah", "Ihsaan", "Syajaa'ah", "Shabr", "Ulfah", "Aziimah", 
  "Hikmah", "Juud", "Nushrah", "Rifq", "Satr", "Wafaa'"
];

const MOCK_SITUATIONS = [
  {
    nama: "Bujukan Menyontek",
    deskripsi: "Saat ujian hafalan Al-Qur'an teman sebaya menawarkan sontekan karena Fulan kesulitan mengingat satu ayat di fase Tamyiz.",
    kebutuhan: { bekerjaKeras: 3, mempengaruhi: 0, berpikir: 0, bekerjasama: 0, berperasaan: 3, melayani: 0 }
  },
  {
    nama: "Panggilan Shalat",
    deskripsi: "Adzan berkumandang sangat merdu, namun Fulan sedang asyik bermain bersama kawan-kawannya di halaman rumah tetangga.",
    kebutuhan: { bekerjaKeras: 3, mempengaruhi: 0, berpikir: 0, bekerjasama: 0, berperasaan: 3, melayani: 0 }
  },
  {
    nama: "Target Setoran Hafalan",
    deskripsi: "Fulan bertekad menyetor hafalan surah-surah pendek kepada gurunya demi membahagiakan kedua orang tuanya di akhirat kelak.",
    kebutuhan: { bekerjaKeras: 3, mempengaruhi: 0, berpikir: 3, bekerjasama: 0, berperasaan: 0, melayani: 0 }
  },
  {
    nama: "Halaman Rumah Kotor",
    deskripsi: "Ibu sedang kelelahan dan halaman rumah dipenuhi daun kering berserakan menjelang kedatangan tamu majelis taklim.",
    kebutuhan: { bekerjaKeras: 0, mempengaruhi: 0, berpikir: 0, bekerjasama: 3, berperasaan: 0, melayani: 3 }
  }
];

const MOCK_DESTINIES_GOOD = [
  {
    nama: "Guru Penyabar",
    deskripsi: "Mendapat bimbingan dari guru mulia yang meluruskan pemahaman keagamaan secara mendalam.",
    level: 2,
    efek: "Meredam 1 Takdir Buruk Level 1 atau 2 saat ditarik",
    jenis: "baik"
  },
  {
    nama: "Inspirasi Mengalir",
    deskripsi: "Menemukan ide kreatif yang sangat orisinal saat membaca buku syariat di perpustakaan masjid.",
    level: 1,
    efek: "+1 Kepingan Berpikir",
    jenis: "baik"
  },
  {
    nama: "Kemudahan Ujian",
    deskripsi: "Soal ujian hafalan yang keluar adalah materi-materi yang persis Fulan pelajari semalam suntuk.",
    level: 2,
    efek: "+1 Karakter Berpikir",
    jenis: "baik"
  }
];

const MOCK_DESTINIES_BAD = [
  {
    nama: "Kemalasan Melanda",
    deskripsi: "Rasa malas luar biasa melanda tubuh hingga menunda tugas-tugas penting dan setoran rutin.",
    level: 1,
    efek: "-1 Kepingan Bekerja Keras",
    jenis: "buruk"
  },
  {
    nama: "Barang Hilang",
    deskripsi: "Peralatan penunjang kerja utama Fulan hilang atau rusak tidak sengaja di perjalanan.",
    level: 1,
    efek: "-1 Kepingan Bekerja Keras",
    jenis: "buruk"
  },
  {
    nama: "Sakit Demam",
    deskripsi: "Demam tinggi menyerang secara mendadak di tengah pekan ujian sekolah/kuliah.",
    level: 2,
    efek: "-2 Kepingan Bekerja Keras",
    jenis: "buruk"
  }
];

const MOCK_ACTIVITIES = [
  { nama: "Tabayyun", arab: "تثبّت", jenis: "Kata Kerja", definisi: "Melakukan klarifikasi kebenaran informasi", alternatif: ["Klarifikasi", "Cek", "Verifikasi"] },
  { nama: "Itsaar", arab: "إيثار", jenis: "Kata Sifat", definisi: "Mendahulukan kepentingan saudara seiman", alternatif: ["Mengalah", "Tulus", "Ikhlas"] },
  { nama: "Shadaqah", arab: "صدقة", jenis: "Kata Objek", definisi: "Harta atau jasa yang diberikan ikhlas", alternatif: ["Bantuan", "Uang", "Sedekah"] },
  { nama: "Rifq", arab: "رفق", jenis: "Kata Sifat", definisi: "Lemlemah lembut dalam bersikap dan berkata", alternatif: ["Santun", "Sopan", "Lembut"] },
  { nama: "Amanah", arab: "أمانة", jenis: "Kata Objek", definisi: "Tanggung jawab yang dititipkan kepada seseorang", alternatif: ["Tugas", "Janji", "Kewajiban"] }
];

export function App() {
  const [view, setView] = useState('menu'); // 'menu' | 'lobby' | 'game'
  const [userName, setUserName] = useState('');
  const [lobbyCodeInput, setLobbyCodeInput] = useState('');
  
  // Lobby State
  const [isHost, setIsHost] = useState(false);
  const [lobbyCode, setLobbyCode] = useState('');
  const [lobbyPlayers, setLobbyPlayers] = useState([]);
  const [lobbyMessages, setLobbyMessages] = useState([
    { sender: "Sistem", text: "Selamat datang di Hidup40 Lobby. Jagalah akhlak mulia dalam berinteraksi.", isSystem: true }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Lobby Configurations
  const [numGroups, setNumGroups] = useState(2);
  const [participantsPerGroup, setParticipantsPerGroup] = useState(3);
  const [personasPerPlayer, setPersonasPerPlayer] = useState(1);

  // Active Game State Simulation
  const [activeSituationIdx, setActiveSituationIdx] = useState(0);
  const [characterPieces, setCharacterPieces] = useState({
    bekerjaKeras: 2,
    mempengaruhi: 1,
    berpikir: 3,
    bekerjasama: 0,
    berperasaan: 1,
    melayani: 2
  });
  const [characterLevels, setCharacterLevels] = useState({
    bekerjaKeras: 1,
    mempengaruhi: 0,
    berpikir: 2,
    bekerjasama: 1,
    berperasaan: 0,
    melayani: 1
  });
  
  // Highlighting & Zooming
  const [highlightedCards, setHighlightedCards] = useState(new Set());
  const [zoomedCard, setZoomedCard] = useState(null);

  // Other Players hand visualizer simulation
  const [otherPlayers, setOtherPlayers] = useState([
    { name: "Umar", role: "Host", handCount: 5, activeDestiny: "Gosip Tetangga (Lvl 1)" },
    { name: "Aisyah", role: "Player", handCount: 6, activeDestiny: "None" }
  ]);

  const [narrativeText, setNarrativeText] = useState('');
  const [submittedNarratives, setSubmittedNarratives] = useState([]);
  const [activeTab, setActiveTab] = useState('board'); // 'board' | 'narrative' | 'instructions'

  // Error Messages
  const [errorMsg, setErrorMsg] = useState('');

  // 1. Generate 2 Random Islamic Words Room Key
  const generateLobbyCode = () => {
    const word1 = ISLAMIC_WORDS[Math.floor(Math.random() * ISLAMIC_WORDS.length)];
    let word2 = ISLAMIC_WORDS[Math.floor(Math.random() * ISLAMIC_WORDS.length)];
    while (word1 === word2) {
      word2 = ISLAMIC_WORDS[Math.floor(Math.random() * ISLAMIC_WORDS.length)];
    }
    return `${word1}-${word2}`;
  };

  // 2. Create Lobby Handler
  const handleCreateLobby = () => {
    if (!userName.trim()) {
      setErrorMsg('Masukkan nama Anda terlebih dahulu sebelum membuat lobi!');
      return;
    }
    setErrorMsg('');
    const code = generateLobbyCode();
    setLobbyCode(code);
    setIsHost(true);
    const hostPlayer = { name: userName.trim(), role: 'Host', color: '#D4AF37' };
    setLobbyPlayers([hostPlayer]);
    setLobbyMessages([
      { sender: "Sistem", text: `Lobi ${code} berhasil dibuat oleh ${userName}.`, isSystem: true },
      { sender: userName.trim(), text: "Bismillahirahmanirahim, selamat datang semuanya! Mari kita diskusikan strategi pembentukan karakter terbaik.", isSystem: false, color: '#D4AF37' }
    ]);
    setView('lobby');
  };

  // 3. Join Lobby Handler
  const handleJoinLobby = () => {
    if (!userName.trim()) {
      setErrorMsg('Masukkan nama Anda terlebih dahulu sebelum masuk lobi!');
      return;
    }
    if (!lobbyCodeInput.trim()) {
      setErrorMsg('Masukkan kode lobi (Contoh: Amanah-Ihsaan)!');
      return;
    }
    setErrorMsg('');
    setIsHost(false);
    setLobbyCode(lobbyCodeInput.trim());
    
    const userPlayer = { name: userName.trim(), role: 'Player', color: '#52B788' };
    setLobbyPlayers([
      { name: 'Umar', role: 'Host', color: '#D4AF37' },
      { name: 'Aisyah', role: 'Player', color: '#2A4B7C' },
      userPlayer
    ]);
    setLobbyMessages([
      { sender: "Sistem", text: `${userName.trim()} bergabung ke dalam lobi ${lobbyCodeInput.trim()}.`, isSystem: true },
      { sender: "Umar", text: `Ahlan wa sahlan ${userName.trim()}! Semoga berkah permainan kita kali ini.`, isSystem: false, color: '#D4AF37' },
      { sender: userName.trim(), text: "Bismillah, terima kasih sambutannya Umar! Saya sudah tidak sabar untuk bermain.", isSystem: false, color: '#52B788' }
    ]);
    setView('lobby');
  };

  // Simulate players joining and chatting dynamically while in lobby for realism
  useEffect(() => {
    if (view !== 'lobby') return;
    
    const chatInterval = setTimeout(() => {
      const dummyChats = [
        { sender: "Aisyah", text: "Apakah kita akan mengaktifkan 3 persona untuk memperkuat sinergi kelompok?", color: '#2A4B7C' },
        { sender: "Umar", text: "InsyaAllah, saya akan konfigurasikan lobi ini agar setiap orang memegang 2 persona.", color: '#D4AF37' },
        { sender: "Fathimah", text: "Bismillah, izin bergabung ya rekan-rekan sekalian!", color: '#9B5DE5' }
      ];

      if (lobbyPlayers.length < 5) {
        const dummyNames = ["Fathimah", "Zubair", "Khansa", "Hamzah"];
        const randomName = dummyNames[Math.floor(Math.random() * dummyNames.length)];
        
        if (!lobbyPlayers.some(p => p.name === randomName)) {
          const newPlayer = { name: randomName, role: 'Player', color: '#9B5DE5' };
          setLobbyPlayers(prev => [...prev, newPlayer]);
          setLobbyMessages(prev => [
            ...prev,
            { sender: "Sistem", text: `${randomName} bergabung ke lobi.`, isSystem: true },
            { sender: randomName, text: "Bismillah, Assalamu'alaikum semuanya! Izin gabung lobi ya.", isSystem: false, color: '#9B5DE5' }
          ]);
        }
      } else {
        // Just trigger random chat
        const randomChat = dummyChats[Math.floor(Math.random() * dummyChats.length)];
        setLobbyMessages(prev => [...prev, randomChat]);
      }
    }, 5000);

    return () => clearTimeout(chatInterval);
  }, [view, lobbyPlayers]);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setLobbyMessages(prev => [
      ...prev,
      { sender: userName || "Fulan", text: chatInput.trim(), isSystem: false, color: isHost ? '#D4AF37' : '#52B788' }
    ]);
    setChatInput('');
  };

  // Highlight toggler for opponent cards
  const toggleHighlight = (cardName) => {
    setHighlightedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cardName)) {
        newSet.delete(cardName);
      } else {
        newSet.add(cardName);
      }
      return newSet;
    });
  };

  // Increase Character pieces simulation
  const addPiece = (bakatKey) => {
    setCharacterPieces(prev => {
      const current = prev[bakatKey];
      const nextPieces = current + 1;
      if (nextPieces >= 4) {
        setCharacterLevels(levels => ({
          ...levels,
          [bakatKey]: Math.min(levels[bakatKey] + 1, 5) // Cap at 5 for demo
        }));
        return { ...prev, [bakatKey]: 0 };
      }
      return { ...prev, [bakatKey]: nextPieces };
    });
  };

  const handleNarrativeSubmit = (e) => {
    e.preventDefault();
    if (!narrativeText.trim()) return;
    setSubmittedNarratives(prev => [
      ...prev,
      {
        player: userName || "Fulan",
        text: narrativeText.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        situation: MOCK_SITUATIONS[activeSituationIdx].nama
      }
    ]);
    setNarrativeText('');
    alert("Alhamdulillah! Narasi Anda berhasil dikirim ke Juri kelompok.");
  };

  return (
    <div className="dark min-h-screen w-full bg-[#0D1F2D] text-[#ECEFF1] font-sans flex flex-col p-4 md:p-6 select-none overflow-x-hidden">
      {/* Premium Header */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between border-b border-[#D4AF37]/20 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center font-bold text-lg text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]">
            H40
          </div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-wider text-[#D4AF37]">Hidup40</h1>
            <p className="text-[9px] text-slate-400 uppercase tracking-widest -mt-0.5">Simulasi Karakter Nabawiyah</p>
          </div>
        </div>
        <div className="bg-[#1B4332]/30 border border-[#1B4332]/60 px-3 py-1.5 flex items-center gap-2 text-xs font-semibold text-[#52B788] rounded-sm">
          <Trophy className="w-3.5 h-3.5" />
          <span>Status Sesi: <span className="font-bold uppercase text-[#D4AF37]">{view}</span></span>
        </div>
      </header>

      {/* Main Content View Switcher */}
      <main className="w-full max-w-6xl mx-auto flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: HOMEPAGE / MENU UTAMA */}
          {view === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 w-full"
            >
              {/* Sisi Kiri: Deskripsi Permainan Premium */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-3 py-1 text-xs font-semibold text-[#D4AF37] uppercase tracking-wider rounded-full">
                  <Sparkles className="w-3 h-3 animate-spin" />
                  <span>Karakter Mulia & Kepribadian Nabawiyah</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-wide leading-tight text-slate-100">
                  Temukan <span className="text-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-amber-500 bg-clip-text text-transparent">Fitrah Diri</span>,<br />
                  Hadapi Ujian Kehidupan.
                </h2>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xl">
                  Hidup40 adalah sebuah game simulasi taktis edukatif yang menantang Anda untuk melatih bakat Nabawiyah di setiap fase kehidupan (Thufulah hingga Syaikh). Bentuk persona yang tangguh, selesaikan situasi dilematis secara kolaboratif, dan tangani takdir tak terduga dengan sabar dan tawakal.
                </p>

                {/* Grid Fitur Utama */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="bg-[#132A3A]/40 border border-slate-800 p-4 rounded-sm flex gap-3">
                    <Compass className="w-6 h-6 text-[#D4AF37] shrink-0" />
                    <div>
                      <h4 className="text-sm font-black text-slate-200">6 Kategori Bakat Utama</h4>
                      <p className="text-xs text-slate-400">Bekerja Keras, Mempengaruhi, Berpikir, Bekerjasama, Berperasaan, Melayani.</p>
                    </div>
                  </div>
                  <div className="bg-[#132A3A]/40 border border-slate-800 p-4 rounded-sm flex gap-3">
                    <Layers className="w-6 h-6 text-[#52B788] shrink-0" />
                    <div>
                      <h4 className="text-sm font-black text-slate-200">90+ Kartu Takdir & Ujian</h4>
                      <p className="text-xs text-slate-400">Krisis dinamis yang membutuhkan pemikiran taktis dan keikhlasan tindakan.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sisi Kanan: Form Masuk Lobi */}
              <div className="lg:col-span-5">
                <div className="bg-[#132A3A] border border-[#D4AF37]/10 p-6 md:p-8 rounded-lg shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-md relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/5 to-transparent pointer-events-none" />
                  
                  <div className="text-center mb-6">
                    <span className="text-[9px] bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] font-black px-2.5 py-0.5 uppercase tracking-wider rounded-sm">
                      Gerbang Masuk
                    </span>
                    <h3 className="text-xl font-black mt-2 text-slate-100 uppercase tracking-wide">
                      Gabung Ruang Hidup40
                    </h3>
                  </div>

                  {/* Form Inputs */}
                  <div className="space-y-4 relative z-10">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] block mb-1">
                        Nama / Alias Pemain
                      </label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Contoh: Umar, Aisyah, Fulan..."
                        maxLength={15}
                        className="w-full bg-[#0D1F2D] border border-slate-800 text-[#ECEFF1] px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition rounded-sm placeholder:text-slate-600"
                      />
                    </div>

                    {errorMsg && (
                      <div className="text-xs text-rose-400 font-semibold bg-rose-950/20 border border-rose-900/50 p-2 rounded-sm text-center">
                        {errorMsg}
                      </div>
                    )}

                    {/* Tombol Buat Lobi */}
                    <button
                      onClick={handleCreateLobby}
                      className="w-full py-3 bg-[#D4AF37] hover:bg-[#c29f30] text-[#0D1F2D] font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition duration-150 rounded-sm active:scale-[0.98] cursor-pointer shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                    >
                      <Plus className="w-4 h-4" />
                      Buat Lobi Baru (Host)
                    </button>

                    <button
                      onClick={() => setView('print')}
                      className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-[#ECEFF1] border border-[#D4AF37]/35 hover:border-[#D4AF37]/60 font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition duration-150 rounded-sm active:scale-[0.98] cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-[#D4AF37]" />
                      Cetak Kartu & Token (PDF)
                    </button>

                    <div className="flex items-center gap-2 my-4">
                      <div className="h-px bg-[#264653] flex-1" />
                      <span className="text-[9px] font-black text-slate-500 uppercase">ATAU</span>
                      <div className="h-px bg-[#264653] flex-1" />
                    </div>

                    {/* Masuk Lobi yang Ada */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                        Masukkan Kode Lobi Aktif
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={lobbyCodeInput}
                          onChange={(e) => setLobbyCodeInput(e.target.value)}
                          placeholder="Contoh: Amanah-Ihsaan"
                          className="flex-1 bg-[#0D1F2D] border border-slate-800 text-[#ECEFF1] px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition rounded-sm placeholder:text-slate-600"
                        />
                        <button
                          onClick={handleJoinLobby}
                          className="px-5 py-2.5 bg-[#2A4B7C] hover:bg-[#3b609c] text-white font-black uppercase tracking-wider text-xs flex items-center gap-1 transition rounded-sm active:scale-95 cursor-pointer"
                        >
                          Masuk
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW 2: LOBBY ROOM INTERACTIVE */}
          {view === 'lobby' && (
            <motion.div
              key="lobby"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full py-4"
            >
              {/* LOBBY AREA: KIRI (DAFTAR PEMAIN & CHAT SINKRON SIMULATOR) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Header Lobi Info */}
                <div className="bg-[#132A3A] border border-[#D4AF37]/10 p-6 rounded-lg shadow-lg relative overflow-hidden flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent pointer-events-none" />
                  <div>
                    <span className="text-[9px] bg-[#1B4332] text-[#52B788] border border-[#52B788]/20 font-black px-2.5 py-0.5 uppercase tracking-wider rounded-sm">
                      Ruang Tunggu Aktif
                    </span>
                    <h2 className="text-3xl font-black text-[#D4AF37] uppercase tracking-wider mt-1.5 flex items-center gap-2">
                      {lobbyCode}
                      <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
                    </h2>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setView('menu')}
                      className="px-4 py-2 bg-slate-800 hover:bg-rose-950/30 border border-slate-700 hover:border-rose-900/50 hover:text-rose-400 font-bold uppercase tracking-wider text-xs transition rounded-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> Keluar
                    </button>
                    {isHost ? (
                      <button
                        onClick={() => setView('game')}
                        className="px-5 py-2 bg-[#52B788] hover:bg-[#409c6f] text-[#0D1F2D] font-black uppercase tracking-wider text-xs transition rounded-sm flex items-center gap-1.5 cursor-pointer shadow-[0_4px_15px_rgba(82,183,136,0.25)] active:scale-[0.98]"
                      >
                        <Play className="w-4 h-4 fill-current" /> Mulai Simulasi
                      </button>
                    ) : (
                      <div className="px-4 py-2 bg-amber-950/20 border border-amber-900/50 text-amber-500 text-xs font-bold flex items-center gap-1.5 rounded-sm">
                        <Users className="w-4 h-4 animate-bounce" /> Menunggu Host...
                      </div>
                    )}
                  </div>
                </div>

                {/* Grid: Anggota Lobi & Chat Log */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Anggota Lobi (4-Span) */}
                  <div className="md:col-span-5 bg-[#132A3A] border border-slate-800 p-5 rounded-lg flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] border-b border-slate-800 pb-3 mb-4 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Pemain ({lobbyPlayers.length})
                      </h3>
                      <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                        <AnimatePresence>
                          {lobbyPlayers.map((player, idx) => (
                            <motion.div
                              key={player.name}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0 }}
                              className="bg-[#0D1F2D] border border-slate-800 px-3 py-2 flex items-center justify-between rounded-sm"
                            >
                              <div className="flex items-center gap-2.5">
                                <div 
                                  className="w-7 h-7 flex items-center justify-center font-bold text-xs uppercase text-slate-100 rounded-full"
                                  style={{ backgroundColor: player.color || '#2A4B7C' }}
                                >
                                  {player.name[0]}
                                </div>
                                <span className="text-sm font-semibold tracking-wide text-slate-200">
                                  {player.name}
                                </span>
                              </div>
                              {player.role === 'Host' ? (
                                <span className="text-[8px] bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] font-black px-1.5 py-0.5 uppercase rounded-sm flex items-center gap-0.5">
                                  <Shield className="w-2 h-2" /> Host
                                </span>
                              ) : (
                                <span className="text-[8px] bg-slate-800 text-slate-400 font-bold px-1.5 py-0.5 uppercase rounded-sm">
                                  Pemain
                                </span>
                              )}
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-slate-800 text-[10px] text-slate-500 uppercase tracking-widest text-center leading-relaxed">
                      💡 Simulator otomatis mendatangkan dummy pemain dalam waktu 5 detik.
                    </div>
                  </div>

                  {/* Chat Lobi Simulator (7-Span) */}
                  <div className="md:col-span-7 bg-[#132A3A] border border-slate-800 p-5 rounded-lg flex flex-col justify-between h-[340px]">
                    <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] border-b border-slate-800 pb-3 mb-3 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Obrolan Lobi
                    </h3>
                    
                    {/* Chat Messages Log */}
                    <div className="flex-1 overflow-y-auto space-y-2 pr-1 my-2 flex flex-col justify-end">
                      {lobbyMessages.map((msg, idx) => (
                        <div key={idx} className="text-xs">
                          {msg.isSystem ? (
                            <div className="text-slate-500 italic py-0.5 text-[10px] tracking-wide">
                              ℹ️ {msg.text}
                            </div>
                          ) : (
                            <div className="bg-[#0D1F2D]/55 border border-slate-800/40 p-2 rounded-sm max-w-[90%]">
                              <span 
                                className="font-bold block text-[10px] uppercase mb-0.5"
                                style={{ color: msg.color }}
                              >
                                {msg.sender}
                              </span>
                              <span className="text-slate-300 tracking-wide font-medium leading-relaxed">
                                {msg.text}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Chat Input Form */}
                    <form onSubmit={handleSendChat} className="flex gap-2 border-t border-slate-800 pt-3">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Kirim pesan akhlak mulia..."
                        className="flex-1 bg-[#0D1F2D] border border-slate-800 text-xs px-3 py-2 text-[#ECEFF1] focus:outline-none focus:border-[#D4AF37] rounded-sm"
                      />
                      <button 
                        type="submit"
                        className="px-4 py-2 bg-[#264653] hover:bg-[#2A4B7C] font-bold text-xs uppercase tracking-wider rounded-sm transition cursor-pointer"
                      >
                        Kirim
                      </button>
                    </form>
                  </div>

                </div>
              </div>

              {/* CONFIGURATION AREA: KANAN (PANEL PARAMETER LOBI HOST) */}
              <div className="lg:col-span-4 bg-[#132A3A] border border-[#D4AF37]/10 p-6 rounded-lg shadow-lg relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#D4AF37]/3 to-transparent pointer-events-none" />
                
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] border-b border-slate-800 pb-3.5 mb-5 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-[#D4AF37]" />
                    Konfigurasi Permainan
                  </h3>

                  {/* Config Inputs Dashboard */}
                  <div className="space-y-5">
                    {/* Jumlah Kelompok */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 flex justify-between">
                        <span>Jumlah Kelompok</span>
                        <span className="text-[#D4AF37] font-black">{numGroups} Kelompok</span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={!isHost || numGroups <= 1}
                          onClick={() => setNumGroups(prev => prev - 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-slate-800 text-[#ECEFF1] font-black text-sm transition rounded-sm flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <input
                          type="range"
                          min="1"
                          max="4"
                          disabled={!isHost}
                          value={numGroups}
                          onChange={(e) => setNumGroups(parseInt(e.target.value))}
                          className="flex-1 accent-[#D4AF37] cursor-pointer"
                        />
                        <button
                          disabled={!isHost || numGroups >= 4}
                          onClick={() => setNumGroups(prev => prev + 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-slate-800 text-[#ECEFF1] font-black text-sm transition rounded-sm flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Peserta per Kelompok */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 flex justify-between">
                        <span>Peserta per Kelompok</span>
                        <span className="text-[#D4AF37] font-black">{participantsPerGroup} Orang</span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={!isHost || participantsPerGroup <= 1}
                          onClick={() => setParticipantsPerGroup(prev => prev - 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-slate-800 text-[#ECEFF1] font-black text-sm transition rounded-sm flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <input
                          type="range"
                          min="1"
                          max="6"
                          disabled={!isHost}
                          value={participantsPerGroup}
                          onChange={(e) => setParticipantsPerGroup(parseInt(e.target.value))}
                          className="flex-1 accent-[#D4AF37] cursor-pointer"
                        />
                        <button
                          disabled={!isHost || participantsPerGroup >= 6}
                          onClick={() => setParticipantsPerGroup(prev => prev + 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-slate-800 text-[#ECEFF1] font-black text-sm transition rounded-sm flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Jumlah Persona per Orang */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 flex justify-between">
                        <span>Persona per Orang</span>
                        <span className="text-[#D4AF37] font-black">{personasPerPlayer} Persona</span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={!isHost || personasPerPlayer <= 1}
                          onClick={() => setPersonasPerPlayer(prev => prev - 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-slate-800 text-[#ECEFF1] font-black text-sm transition rounded-sm flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <input
                          type="range"
                          min="1"
                          max="3"
                          disabled={!isHost}
                          value={personasPerPlayer}
                          onChange={(e) => setPersonasPerPlayer(parseInt(e.target.value))}
                          className="flex-1 accent-[#D4AF37] cursor-pointer"
                        />
                        <button
                          disabled={!isHost || personasPerPlayer >= 3}
                          onClick={() => setPersonasPerPlayer(prev => prev + 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-slate-800 text-[#ECEFF1] font-black text-sm transition rounded-sm flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Host Disclaimer */}
                <div className="mt-6 p-4 bg-[#0D1F2D]/60 border border-slate-800/40 rounded-sm text-[10px] text-slate-400 tracking-wide leading-relaxed">
                  {isHost ? (
                    <span className="flex items-start gap-1.5">
                      <span className="text-[#D4AF37] shrink-0 font-bold">💡</span>
                      <span>**Anda adalah Host**. Hanya Anda yang memegang kendali penuh konfigurasi lobi dan penentuan mode bermain kelompok ini.</span>
                    </span>
                  ) : (
                    <span className="flex items-start gap-1.5">
                      <span className="text-amber-500 shrink-0 font-bold">🔒</span>
                      <span>**Mode View-Only**. Konfigurasi parameter permainan di atas dikendalikan penuh oleh Host Lobi ({lobbyPlayers[0]?.name || 'Umar'}).</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW 3: GAME TABLE INTERACTION (CORE SIMULATION MEJA PERMAINAN) */}
          {view === 'game' && (
            <motion.div
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 xl:grid-cols-12 gap-6 w-full py-2"
            >
              {/* AREA KIRI: MEJA PERMAINAN UTAMA (8-SPAN) */}
              <div className="xl:col-span-8 flex flex-col gap-6">
                
                {/* 1. STATUS BOARD & TABS CONTROLLER */}
                <div className="bg-[#132A3A] border border-[#D4AF37]/15 p-4 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#52B788] animate-pulse" />
                    <div>
                      <h3 className="text-base font-black text-slate-100 uppercase tracking-wide flex items-center gap-1.5">
                        Fase Aktif: Tamyiz
                        <span className="text-[10px] bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] px-2 py-0.5 uppercase tracking-wider rounded-sm font-black">
                          Ujian 1 / 5
                        </span>
                      </h3>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest">Target Kesulitan: 15 Token</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveTab('board')}
                      className={`px-4 py-1.5 text-xs font-black uppercase tracking-wider transition rounded-sm cursor-pointer ${activeTab === 'board' ? 'bg-[#D4AF37] text-[#0D1F2D]' : 'bg-[#0D1F2D] text-slate-300 border border-slate-800'}`}
                    >
                      Papan Utama
                    </button>
                    <button
                      onClick={() => setActiveTab('narrative')}
                      className={`px-4 py-1.5 text-xs font-black uppercase tracking-wider transition rounded-sm cursor-pointer ${activeTab === 'narrative' ? 'bg-[#D4AF37] text-[#0D1F2D]' : 'bg-[#0D1F2D] text-slate-300 border border-slate-800'}`}
                    >
                      Narasi Cerita ({submittedNarratives.length})
                    </button>
                    <button
                      onClick={() => setActiveTab('instructions')}
                      className={`px-4 py-1.5 text-xs font-black uppercase tracking-wider transition rounded-sm cursor-pointer ${activeTab === 'instructions' ? 'bg-[#D4AF37] text-[#0D1F2D]' : 'bg-[#0D1F2D] text-slate-300 border border-slate-800'}`}
                    >
                      Peraturan
                    </button>
                  </div>
                </div>

                {/* 2. DYNAMIC CONTENT SWITCHER */}
                
                {/* TAB: BOARD UTAMA */}
                {activeTab === 'board' && (
                  <div className="space-y-6">
                    {/* Area Ujian Tengah (Card Krisis) */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                      
                      {/* Kartu Situasi Aktif (7-Span) */}
                      <div className="md:col-span-7 bg-[#132A3A] border-2 border-[#D4AF37]/30 p-6 rounded-lg shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[220px]">
                        <div className="absolute top-0 right-0 bg-[#D4AF37]/10 text-[#D4AF37] font-black text-[9px] uppercase px-3 py-1 tracking-widest border-b border-l border-[#D4AF37]/30">
                          Kartu Situasi
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-xl font-black text-slate-100 uppercase tracking-wide">
                            🚨 {MOCK_SITUATIONS[activeSituationIdx].nama}
                          </h4>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {MOCK_SITUATIONS[activeSituationIdx].deskripsi}
                          </p>
                        </div>

                        {/* Kebutuhan Token Stats */}
                        <div className="mt-6 border-t border-slate-800/80 pt-4">
                          <h5 className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] mb-2 flex items-center gap-1">
                            <Compass className="w-3.5 h-3.5" />
                            Kebutuhan Bakat Penyelesaian:
                          </h5>
                          <div className="grid grid-cols-3 gap-2">
                            {Object.entries(MOCK_SITUATIONS[activeSituationIdx].kebutuhan).map(([key, val]) => (
                              val > 0 && (
                                <div key={key} className="bg-[#0D1F2D] border border-slate-800 p-2 text-center rounded-sm">
                                  <div className="text-[9px] uppercase tracking-wider text-slate-400">{key.replace(/([A-Z])/g, ' $1')}</div>
                                  <div className="text-sm font-black text-[#D4AF37]">{val} Token</div>
                                </div>
                              )
                            ))}
                          </div>
                        </div>

                        {/* Hover & click Zoom Controller */}
                        <div className="absolute bottom-2 right-2 flex gap-2">
                          <button
                            onClick={() => setZoomedCard({
                              title: `Situasi: ${MOCK_SITUATIONS[activeSituationIdx].nama}`,
                              description: MOCK_SITUATIONS[activeSituationIdx].deskripsi,
                              details: Object.entries(MOCK_SITUATIONS[activeSituationIdx].kebutuhan).map(([k, v]) => v > 0 ? `${k}: ${v} Token` : '').filter(Boolean).join('\n'),
                              type: "Situasi"
                            })}
                            className="p-1.5 bg-[#0D1F2D] hover:bg-[#D4AF37] border border-slate-800 hover:text-[#0D1F2D] transition rounded-sm cursor-pointer"
                            title="Zoom Kartu"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Simulator Story Slot (5-Span) */}
                      <div className="md:col-span-5 bg-[#132A3A] border border-slate-800 p-5 rounded-lg flex flex-col justify-between min-h-[220px]">
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] border-b border-slate-800 pb-3 mb-4 flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                            Konstruksi Kalimat Cerita
                          </h4>
                          <div className="bg-[#0D1F2D]/55 border border-slate-800 border-dashed rounded-sm p-4 text-center text-xs text-slate-400 min-h-[100px] flex flex-col justify-center gap-2">
                            <span>💡 Seret atau gunakan kata aktivitas Anda di bawah untuk merancang aksi logis.</span>
                            <div className="flex flex-wrap justify-center gap-1.5">
                              <span className="px-2 py-1 bg-[#1B4332]/50 border border-[#52B788]/40 text-[#52B788] text-[10px] font-bold rounded-sm uppercase tracking-wider">Tabayyun (Kerja)</span>
                              <span className="text-slate-500 font-bold">+</span>
                              <span className="px-2 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold rounded-sm uppercase tracking-wider">Amanah (Objek)</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={() => {
                              setActiveSituationIdx(prev => (prev + 1) % MOCK_SITUATIONS.length);
                            }}
                            className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 font-bold uppercase tracking-wider text-[10px] transition rounded-sm cursor-pointer"
                          >
                            Ganti Ujian
                          </button>
                          <button
                            onClick={() => setActiveTab('narrative')}
                            className="flex-1 py-2 bg-[#52B788] hover:bg-[#409c6f] text-[#0D1F2D] font-black uppercase tracking-wider text-[10px] transition rounded-sm cursor-pointer text-center"
                          >
                            Tulis Alur Narasi
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Area Papan Persona Pemain Aktif */}
                    <div className="bg-[#132A3A] border border-slate-800 p-5 rounded-lg">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 bg-[#D4AF37] text-[#0D1F2D] font-black text-sm uppercase rounded-full flex items-center justify-center">
                            F
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-slate-100 uppercase tracking-wide">Papan Persona Anda (Fulan)</h4>
                            <p className="text-[9px] text-slate-400 uppercase tracking-widest">Fitrah Cap: 3 s.d. 7 | Mode: 1 Persona Terpakai</p>
                          </div>
                        </div>
                        <div className="bg-[#1B4332]/30 border border-[#52B788]/20 text-[#52B788] px-2 py-0.5 text-[9px] font-bold uppercase rounded-sm tracking-wider">
                          Pemain Aktif
                        </div>
                      </div>

                      {/* 6 Bakat Grid (Circular Slots Simulation) */}
                      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                        {Object.entries(characterLevels).map(([key, val]) => {
                          const pieces = characterPieces[key] || 0;
                          return (
                            <div key={key} className="bg-[#0D1F2D] border border-slate-800 p-3 rounded-sm text-center flex flex-col justify-between relative overflow-hidden group">
                              <div className="text-[9px] uppercase tracking-wider text-slate-400 mb-2 font-bold leading-tight">
                                {key.replace(/([A-Z])/g, ' $1')}
                              </div>
                              
                              {/* circular Progress Slot Visualizer */}
                              <div className="w-14 h-14 mx-auto my-2 rounded-full border-2 border-slate-800 relative flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.3)]">
                                {/* circular pieces filling indicator */}
                                <div 
                                  className="absolute inset-0 rounded-full border-2 transition-all duration-300"
                                  style={{
                                    borderColor: pieces === 1 ? '#D4AF37 transparent transparent transparent' :
                                                 pieces === 2 ? '#D4AF37 #D4AF37 transparent transparent' :
                                                 pieces === 3 ? '#D4AF37 #D4AF37 #D4AF37 transparent' :
                                                 'transparent'
                                  }}
                                />
                                <div className="z-10 font-black text-sm text-[#D4AF37]">{val}</div>
                              </div>

                              <div className="text-[8px] text-slate-500 font-medium uppercase tracking-wider mt-1.5">
                                Progres: {pieces}/4 Kepingan
                              </div>

                              {/* Manual Simulator Increment Button */}
                              <button
                                onClick={() => addPiece(key)}
                                className="mt-2 w-full py-1 bg-slate-800 group-hover:bg-[#D4AF37] text-slate-400 group-hover:text-[#0D1F2D] font-bold text-[8px] uppercase tracking-wider transition rounded-sm cursor-pointer"
                              >
                                + Keping
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {/* Papan Takdir Per-Persona */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-5 border-t border-slate-800">
                        {/* Slot Takdir Buruk */}
                        <div className="bg-[#0D1F2D] border border-rose-900/40 p-4 rounded-sm">
                          <h5 className="text-[10px] font-black uppercase tracking-widest text-rose-400 mb-2 flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Slot Takdir Buruk Melekat (Instan Aktif)
                          </h5>
                          <div className="bg-rose-950/10 border border-rose-900/30 p-3 rounded-sm flex items-start gap-2.5">
                            <div className="w-8 h-8 rounded bg-rose-950/30 text-rose-400 border border-rose-900/50 flex items-center justify-center text-xs font-black">💀</div>
                            <div>
                              <h6 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Kemalasan Melanda (Lvl 1)</h6>
                              <p className="text-[10px] text-rose-400 leading-normal mt-0.5">-1 Kepingan Bekerja Keras per putaran.</p>
                            </div>
                          </div>
                        </div>

                        {/* Slot Takdir Baik */}
                        <div className="bg-[#0D1F2D] border border-emerald-900/40 p-4 rounded-sm">
                          <h5 className="text-[10px] font-black uppercase tracking-widest text-[#52B788] mb-2 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            Slot Takdir Baik di Tangan (Holdable)
                          </h5>
                          <div className="bg-emerald-950/10 border border-emerald-900/30 p-3 rounded-sm flex items-start gap-2.5">
                            <div className="w-8 h-8 rounded bg-emerald-950/30 text-[#52B788] border border-emerald-900/50 flex items-center justify-center text-xs font-black">🌟</div>
                            <div>
                              <h6 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Guru Penyabar (Lvl 2)</h6>
                              <p className="text-[10px] text-[#52B788] leading-normal mt-0.5">Dapat digunakan sekali untuk meredam 1 Takdir Buruk.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB: NARASI CERITA */}
                {activeTab === 'narrative' && (
                  <div className="bg-[#132A3A] border border-slate-800 p-6 rounded-lg space-y-6">
                    <div>
                      <h4 className="text-base font-black text-slate-100 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                        Sampaikan Alur Cerita Narasi Anda
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Tuliskan cerita logis penyelesaian krisis kartu situasi yang dihadapi kelompok Anda. Sertakan korelasi yang erat antara Kata Kerja/Sifat/Objek aktivitas yang Anda miliki dengan stats fitrah bakat persona Anda.
                      </p>
                    </div>

                    <form onSubmit={handleNarrativeSubmit} className="space-y-4">
                      <textarea
                        value={narrativeText}
                        onChange={(e) => setNarrativeText(e.target.value)}
                        placeholder="Bismillahirahmanirahim, Fulan menggunakan kearifan tabayyun saat dituduh menyontek dengan cara meluruskan kesalahpahaman secara santun..."
                        rows={5}
                        className="w-full bg-[#0D1F2D] border border-slate-800 rounded-sm p-4 text-xs focus:outline-none focus:border-[#D4AF37] leading-relaxed text-slate-200"
                      />
                      <button
                        type="submit"
                        className="w-full py-3 bg-[#D4AF37] hover:bg-[#c29f30] text-[#0D1F2D] font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition rounded-sm cursor-pointer active:scale-98 shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                      >
                        Kirim Cerita ke Juri & Dapatkan Kepingan Bakat
                      </button>
                    </form>

                    {/* Riwayat Narasi Kelompok */}
                    <div className="space-y-3 border-t border-slate-800 pt-5">
                      <h5 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] flex items-center gap-1.5">
                        Riwayat Narasi Kelompok ({submittedNarratives.length})
                      </h5>
                      {submittedNarratives.length === 0 ? (
                        <div className="text-center py-6 text-xs text-slate-500 italic bg-[#0D1F2D]/30 border border-slate-800/40 rounded-sm">
                          Belum ada narasi cerita yang disubmit dalam putaran ini.
                        </div>
                      ) : (
                        <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                          {submittedNarratives.map((nar, idx) => (
                            <div key={idx} className="bg-[#0D1F2D] border border-slate-800 p-4 rounded-sm">
                              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                                <span className="text-xs font-bold text-[#D4AF37] uppercase">{nar.player}</span>
                                <span className="text-[10px] text-slate-500">{nar.timestamp} | Ujian: {nar.situation}</span>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                                {nar.text}
                              </p>
                              <div className="mt-3 flex items-center gap-2.5">
                                <span className="text-[9px] bg-[#1B4332] border border-[#52B788]/20 text-[#52B788] px-2 py-0.5 uppercase tracking-wider font-black rounded-sm">
                                  Disetujui Juri
                                </span>
                                <span className="text-[9px] text-slate-500 font-bold uppercase">
                                  +1/4 Kepingan Bakat Diterima
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB: PERATURAN */}
                {activeTab === 'instructions' && (
                  <div className="bg-[#132A3A] border border-slate-800 p-6 rounded-lg space-y-4 text-xs text-slate-300 leading-relaxed">
                    <h4 className="text-sm font-black text-slate-100 uppercase tracking-wide border-b border-slate-800 pb-2 mb-3">
                      📖 Panduan Bermain Hidup40
                    </h4>
                    <p>
                      <strong>1. Fase Pertumbuhan:</strong> Permainan terbagi atas 6 fase kehidupan dari tamyiz, murahaqah, hingga syaikh. Setiap fase akan menghadirkan kartu krisis ujian situasi dengan tingkat kesulitan bertambah 3x basis untuk mode multi-persona.
                    </p>
                    <p>
                      <strong>2. Sintaksis Kalimat Bakat:</strong> Saat mengajukan narasi cerita penyelesaian masalah, kalimat cerita Anda harus logis dan mengandalkan sintaksis bakat valid. Gabungkan kata kerja dengan kata sifat/objek secara presisi.
                    </p>
                    <p>
                      <strong>3. Pembagian Takdir:</strong> Di akhir setiap fase, sebelum dewasa, Anda wajib menarik 1 Takdir Baik dan 1 Takdir Buruk. Takdir buruk langsung aktif menguras stats, sedangkan takdir baik dapat disimpan di tangan untuk digunakan sebagai perisai penangkal.
                    </p>
                    <p>
                      <strong>4. circular Token:</strong> Kepingan token bakat digambarkan sebagai busur seperempat lingkaran. Kumpulkan 4 kepingan untuk memicu animasi naik level karakter stats permanen.
                    </p>
                  </div>
                )}

              </div>

              {/* AREA KANAN: STATUS SINKRONISASI PEMAIN LAIN & DECK AKTIVITAS (4-SPAN) */}
              <div className="xl:col-span-4 flex flex-col gap-6">
                
                {/* 1. COMPACT GLOBAL PLAYERS PANEL */}
                <div className="bg-[#132A3A] border border-slate-800 p-5 rounded-lg">
                  <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] border-b border-slate-800 pb-3 mb-4 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Pemain Lain di Kelompok
                  </h3>

                  <div className="space-y-3.5">
                    {otherPlayers.map((player) => (
                      <div key={player.name} className="bg-[#0D1F2D] border border-slate-800 p-3.5 rounded-sm relative overflow-hidden">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                          <span className="text-xs font-bold text-slate-200 flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#52B788] animate-pulse" />
                            {player.name}
                          </span>
                          <span className="text-[9px] bg-slate-800 text-slate-400 font-bold px-1.5 py-0.5 uppercase rounded-sm">
                            {player.role}
                          </span>
                        </div>
                        
                        {/* Mini Stats Summary */}
                        <div className="grid grid-cols-2 gap-y-1.5 text-[10px] text-slate-400 mb-2">
                          <span>Kartu Tangan:</span>
                          <span className="font-bold text-slate-200 text-right">{player.handCount} Kartu</span>
                          <span>Takdir Melekat:</span>
                          <span className="font-bold text-rose-400 text-right uppercase tracking-wide truncate max-w-[120px]">{player.activeDestiny}</span>
                        </div>

                        {/* Player's Destiny cards list simulation */}
                        <div className="pt-2 border-t border-slate-800/60 flex flex-wrap gap-1.5">
                          <button
                            onClick={() => toggleHighlight(`${player.name}-Destiny-1`)}
                            className={`px-2 py-0.5 text-[8px] font-black uppercase tracking-wider transition rounded-sm border cursor-pointer ${highlightedCards.has(`${player.name}-Destiny-1`) ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0D1F2D]' : 'bg-[#0D1F2D] border-slate-800 text-slate-500'}`}
                          >
                            Highlight Takdir
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. DYNAMIC DECK AKTIVITAS (TRAY KARTU AKTIVITAS TANGAN) */}
                <div className="bg-[#132A3A] border border-[#D4AF37]/10 p-5 rounded-lg flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] border-b border-slate-800 pb-3.5 mb-4 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#D4AF37]" />
                      Kartu Aktivitas Tangan Anda
                    </h3>

                    {/* Horizontal Tray scroll of Hand Cards */}
                    <div className="space-y-3">
                      {MOCK_ACTIVITIES.map((act) => {
                        const isVerb = act.jenis === 'Kata Kerja';
                        const isAdj = act.jenis === 'Kata Sifat';
                        const borderColor = isVerb ? 'border-[#52B788]/40' : isAdj ? 'border-emerald-600/40' : 'border-[#D4AF37]/40';
                        const textColor = isVerb ? 'text-[#52B788]' : isAdj ? 'text-emerald-500' : 'text-[#D4AF37]';
                        
                        return (
                          <div 
                            key={act.nama}
                            className={`bg-[#0D1F2D] border-2 ${borderColor} p-3 rounded-sm flex items-center justify-between transition-all duration-200 hover:scale-[1.03] shadow-md relative`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className={`text-base font-black ${textColor} font-serif`}>
                                {act.arab}
                              </span>
                              <div>
                                <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wide">{act.nama}</h5>
                                <p className="text-[9px] text-slate-400 capitalize">{act.jenis}</p>
                              </div>
                            </div>

                            <div className="flex gap-1">
                              <button
                                onClick={() => setZoomedCard({
                                  title: `${act.nama} (${act.arab})`,
                                  description: act.definisi,
                                  details: `Jenis: ${act.jenis}\nAlternatif Kata: ${act.alternatif.join(', ')}`,
                                  type: "Aktivitas"
                                })}
                                className="p-1.5 bg-[#132A3A] hover:bg-[#D4AF37] hover:text-[#0D1F2D] transition rounded-sm cursor-pointer"
                                title="Zoom Kartu"
                              >
                                <ZoomIn className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800">
                    <button
                      onClick={() => {
                        setView('lobby');
                      }}
                      className="w-full py-2.5 bg-slate-800 hover:bg-rose-950/20 border border-slate-700 hover:border-rose-900/50 hover:text-rose-400 font-bold uppercase tracking-wider text-xs transition rounded-sm cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Kembali ke Lobi Sesi
                    </button>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* OVERLAY MODAL ZOOM ZOOM DETAIL */}
      <AnimatePresence>
        {zoomedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0D1F2D]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 10 }}
              className="bg-[#132A3A] border-2 border-[#D4AF37] max-w-md w-full rounded-lg p-6 relative shadow-2xl"
            >
              <button
                onClick={() => setZoomedCard(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center pb-4 mb-4 border-b border-slate-800">
                <span className="text-[9px] bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] font-black px-2.5 py-0.5 uppercase tracking-wider rounded-sm">
                  {zoomedCard.type} Detail
                </span>
                <h4 className="text-2xl font-black text-slate-100 uppercase tracking-wide mt-2">
                  {zoomedCard.title}
                </h4>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] mb-1">Deskripsi / Definisi</h5>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {zoomedCard.description}
                  </p>
                </div>

                {zoomedCard.details && (
                  <div className="bg-[#0D1F2D]/60 border border-slate-800 p-3.5 rounded-sm">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Rincian Teknis</h5>
                    <p className="text-xs text-[#D4AF37] leading-relaxed font-semibold whitespace-pre-line">
                      {zoomedCard.details}
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() => setZoomedCard(null)}
                className="mt-6 w-full py-2.5 bg-slate-800 hover:bg-[#D4AF37] hover:text-[#0D1F2D] text-slate-300 font-bold uppercase tracking-wider text-xs transition rounded-sm cursor-pointer"
              >
                Tutup Detail
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium Footer */}
      <footer className="w-full max-w-6xl mx-auto border-t border-[#D4AF37]/10 mt-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[9px] text-slate-400 uppercase tracking-widest">
        <span>Sistem Meja Permainan Hidup40 v1.2.0</span>
        <span>Bismillahir Rahmanir Rahim</span>
      </footer>
    </div>
  );
}
