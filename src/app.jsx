import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RefreshCw, Users, Shield, Plus, ArrowRight, Settings, Play, ArrowLeft, UserPlus, Layers } from 'lucide-react';

const ISLAMIC_WORDS = [
  "Amanah", "Ihsaan", "Syajaa'ah", "Shabr", "Ulfah", "Aziimah", 
  "Hikmah", "Juud", "Nushrah", "Rifq", "Satr", "Wafaa'"
];

export function App() {
  const [view, setView] = useState('menu'); // 'menu' | 'lobby' | 'game'
  const [userName, setUserName] = useState('');
  const [lobbyCodeInput, setLobbyCodeInput] = useState('');
  
  // Lobby State
  const [isHost, setIsHost] = useState(false);
  const [lobbyCode, setLobbyCode] = useState('');
  const [lobbyPlayers, setLobbyPlayers] = useState([]);
  
  // Lobby Configurations
  const [numGroups, setNumGroups] = useState(2);
  const [participantsPerGroup, setParticipantsPerGroup] = useState(3);
  const [personasPerPlayer, setPersonasPerPlayer] = useState(1);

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
    setLobbyPlayers([{ name: userName.trim(), role: 'Host' }]);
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
    
    // Simulate joining and populating lobby with existing dummy players for realism
    setLobbyPlayers([
      { name: 'Umar (Host)', role: 'Host' },
      { name: 'Aisyah', role: 'Player' },
      { name: userName.trim(), role: 'Player' }
    ]);
    setView('lobby');
  };

  // Simulate players joining dynamically while in lobby for immersive UI feel
  useEffect(() => {
    if (view !== 'lobby') return;
    
    const interval = setTimeout(() => {
      if (lobbyPlayers.length < 5) {
        const dummyNames = ["Fathimah", "Zubair", "Khansa", "Hamzah"];
        const randomName = dummyNames[Math.floor(Math.random() * dummyNames.length)];
        
        // Ensure no duplicates
        if (!lobbyPlayers.some(p => p.name === randomName)) {
          setLobbyPlayers(prev => [...prev, { name: randomName, role: 'Player' }]);
        }
      }
    }, 4000);

    return () => clearTimeout(interval);
  }, [view, lobbyPlayers]);

  return (
    <div className="dark min-h-screen w-full bg-[#0D1F2D] text-[#ECEFF1] font-sans flex flex-col p-4 md:p-8 select-none">
      {/* Premium Header */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between border-b border-[#D4AF37]/20 pb-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center font-bold text-lg text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            H40
          </div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-wider text-[#D4AF37]">Hidup40</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest -mt-0.5">Simulasi Karakter Nabawiyah</p>
          </div>
        </div>
        <div className="bg-[#1B4332]/30 border border-[#1B4332]/60 px-3 py-1.5 flex items-center gap-2 text-xs font-semibold text-[#52B788] rounded-sm">
          <Trophy className="w-3.5 h-3.5" />
          <span>Lobi Aktif: <span className="font-bold">{view === 'lobby' ? lobbyCode : '-'}</span></span>
        </div>
      </header>

      {/* Main Layout Area */}
      <main className="w-full max-w-4xl mx-auto flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* VIEW: MENU UTAMA */}
          {view === 'menu' && (
            <motion.section
              key="menu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-[#132A3A] border border-[#D4AF37]/10 p-8 rounded-lg max-w-md mx-auto w-full shadow-[0_8px_30px_rgba(0,0,0,0.4)] backdrop-blur-md relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/5 to-transparent pointer-events-none" />
              
              <div className="text-center mb-6">
                <span className="text-[9px] bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] font-black px-2 py-0.5 uppercase tracking-wider">
                  Menu Utama
                </span>
                <h2 className="text-2xl font-black mt-3 text-slate-100 uppercase tracking-wide">
                  Masuk Lobi Hidup40
                </h2>
              </div>

              {/* Form Input */}
              <div className="space-y-4 relative z-10">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] block mb-1">
                    Nama/Alias Anda
                  </label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Contoh: Fulan"
                    maxLength={15}
                    className="w-full bg-[#0D1F2D] border border-[#264653] text-[#ECEFF1] px-4 py-2 text-sm focus:outline-none focus:border-[#D4AF37] transition rounded-sm"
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
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#c29f30] text-[#0D1F2D] font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition duration-150 rounded-sm active:scale-[0.98]"
                >
                  <Plus className="w-4 h-4" />
                  Buat Lobi Baru
                </button>

                <div className="flex items-center gap-2 my-4">
                  <div className="h-px bg-[#264653] flex-1" />
                  <span className="text-[9px] font-black text-muted-foreground uppercase">ATAU</span>
                  <div className="h-px bg-[#264653] flex-1" />
                </div>

                {/* Masuk Lobi yang Ada */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block mb-1">
                    Kode Lobi (2 Kata Islami)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={lobbyCodeInput}
                      onChange={(e) => setLobbyCodeInput(e.target.value)}
                      placeholder="Contoh: Amanah-Ihsaan"
                      className="flex-1 bg-[#0D1F2D] border border-[#264653] text-[#ECEFF1] px-4 py-2 text-sm focus:outline-none focus:border-[#D4AF37] transition rounded-sm"
                    />
                    <button
                      onClick={handleJoinLobby}
                      className="px-4 py-2 bg-[#2A4B7C] hover:bg-[#3b609c] text-white font-black uppercase tracking-wider text-xs flex items-center gap-1 transition rounded-sm active:scale-95"
                    >
                      Masuk
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* VIEW: LOBBY ROOM */}
          {view === 'lobby' && (
            <motion.section
              key="lobby"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full mx-auto"
            >
              {/* KOLOM 1 & 2: DETAIL LOBI & PEMAIN */}
              <div className="md:col-span-2 bg-[#132A3A] border border-[#D4AF37]/10 p-6 rounded-lg shadow-lg flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent pointer-events-none" />
                
                <div>
                  <div className="flex items-center justify-between border-b border-[#264653] pb-4 mb-4">
                    <div>
                      <span className="text-[9px] bg-[#1B4332] text-[#52B788] border border-[#52B788]/20 font-black px-2 py-0.5 uppercase tracking-wider">
                        Ruang Tunggu Lobi
                      </span>
                      <h2 className="text-3xl font-black text-[#D4AF37] uppercase tracking-wider mt-1">
                        {lobbyCode}
                      </h2>
                    </div>
                    <button
                      onClick={() => setView('menu')}
                      className="p-1.5 bg-[#0D1F2D] hover:bg-rose-950/30 hover:text-rose-400 border border-[#264653] transition rounded-sm"
                      title="Keluar Lobi"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>

                  {/* List Players */}
                  <div className="space-y-3">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      Anggota Lobi ({lobbyPlayers.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                      {lobbyPlayers.map((player, idx) => (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          key={idx}
                          className="bg-[#0D1F2D] border border-[#264653] px-3 py-2.5 flex items-center justify-between rounded-sm"
                        >
                          <span className="text-sm font-semibold tracking-wide flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#52B788] animate-pulse" />
                            {player.name}
                          </span>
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
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#264653] pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest text-center sm:text-left">
                    Menunggu pemain lain bergabung...
                  </div>
                  {isHost ? (
                    <button
                      onClick={() => setView('game')}
                      className="w-full sm:w-auto px-6 py-3 bg-[#52B788] hover:bg-[#409c6f] text-[#0D1F2D] font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition rounded-sm active:scale-95 shadow-[0_4px_15px_rgba(82,183,136,0.2)]"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      Mulai Simulasi
                    </button>
                  ) : (
                    <div className="text-xs font-bold text-amber-500 bg-amber-950/20 border border-amber-900/50 px-4 py-2.5 text-center rounded-sm">
                      Menunggu Host memulai simulasi...
                    </div>
                  )}
                </div>
              </div>

              {/* KOLOM 3: PANEL KONFIGURASI PERMAINAN */}
              <div className="bg-[#132A3A] border border-[#D4AF37]/10 p-6 rounded-lg shadow-lg relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#D4AF37]/3 to-transparent pointer-events-none" />
                
                <div>
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] border-b border-[#264653] pb-3 mb-4 flex items-center gap-1.5">
                    <Settings className="w-3.5 h-3.5" />
                    Konfigurasi Permainan
                  </h3>

                  {/* Config Inputs */}
                  <div className="space-y-4">
                    {/* Jumlah Kelompok */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 flex justify-between">
                        <span>Jumlah Kelompok</span>
                        <span className="text-[#D4AF37] font-black">{numGroups}</span>
                      </label>
                      <div className="flex items-center gap-1">
                        <button
                          disabled={!isHost || numGroups <= 1}
                          onClick={() => setNumGroups(prev => prev - 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-[#264653] text-[#ECEFF1] font-bold text-sm transition rounded-sm flex items-center justify-center"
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
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-[#264653] text-[#ECEFF1] font-bold text-sm transition rounded-sm flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Peserta per Kelompok */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 flex justify-between">
                        <span>Peserta per Kelompok</span>
                        <span className="text-[#D4AF37] font-black">{participantsPerGroup} Orang</span>
                      </label>
                      <div className="flex items-center gap-1">
                        <button
                          disabled={!isHost || participantsPerGroup <= 1}
                          onClick={() => setParticipantsPerGroup(prev => prev - 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-[#264653] text-[#ECEFF1] font-bold text-sm transition rounded-sm flex items-center justify-center"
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
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-[#264653] text-[#ECEFF1] font-bold text-sm transition rounded-sm flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Jumlah Persona per Orang */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 flex justify-between">
                        <span>Persona per Orang</span>
                        <span className="text-[#D4AF37] font-black">{personasPerPlayer} Persona</span>
                      </label>
                      <div className="flex items-center gap-1">
                        <button
                          disabled={!isHost || personasPerPlayer <= 1}
                          onClick={() => setPersonasPerPlayer(prev => prev - 1)}
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-[#264653] text-[#ECEFF1] font-bold text-sm transition rounded-sm flex items-center justify-center"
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
                          className="w-8 h-8 bg-[#0D1F2D] hover:bg-[#264653] disabled:opacity-30 disabled:hover:bg-[#0D1F2D] border border-[#264653] text-[#ECEFF1] font-bold text-sm transition rounded-sm flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Host Disclaimer */}
                <div className="mt-6 p-3 bg-[#0D1F2D]/55 border border-[#264653]/40 rounded-sm text-[10px] text-slate-400 tracking-wide leading-relaxed">
                  {isHost ? (
                    <span>💡 **Anda adalah Host**. Hanya Anda yang dapat menentukan jumlah kelompok, anggota, dan pembagian persona permainan.</span>
                  ) : (
                    <span>🔒 **Mode View-Only**. Konfigurasi di atas hanya dapat diubah oleh Host lobi ({lobbyPlayers[0]?.name || 'Umar'}).</span>
                  )}
                </div>
              </div>
            </motion.section>
          )}

          {/* VIEW: GAME RUNNING SIMULATION */}
          {view === 'game' && (
            <motion.section
              key="game"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-[#132A3A] border border-[#D4AF37]/15 p-8 rounded-lg max-w-2xl mx-auto w-full text-center relative overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_/_0.05,_transparent)] pointer-events-none" />
              
              <div className="w-16 h-16 bg-[#D4AF37]/10 border-2 border-[#D4AF37]/50 flex items-center justify-center mx-auto mb-6 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.15)] animate-pulse">
                <Play className="w-6 h-6 text-[#D4AF37] fill-current" />
              </div>

              <h2 className="text-3xl font-black uppercase text-[#D4AF37] tracking-wider mb-2">
                Simulasi Dimulai!
              </h2>
              <p className="text-xs text-[#52B788] uppercase tracking-widest font-semibold border border-[#52B788]/20 bg-[#1B4332]/25 px-4 py-1.5 rounded-sm inline-block mb-6">
                Ruang: {lobbyCode}
              </p>

              {/* Lobby Configuration Table SUMMARY */}
              <div className="max-w-md mx-auto bg-[#0D1F2D] border border-[#264653] rounded-sm p-4 text-left space-y-3 mb-8">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] border-b border-[#264653] pb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Konfigurasi Terpilih
                </h4>
                <div className="grid grid-cols-2 gap-y-2 text-xs text-slate-300">
                  <span>Jumlah Kelompok:</span>
                  <span className="font-bold text-slate-100 text-right">{numGroups} Kelompok</span>
                  
                  <span>Peserta Kelompok:</span>
                  <span className="font-bold text-slate-100 text-right">{participantsPerGroup} Orang per Kelompok</span>
                  
                  <span>Persona per Pemain:</span>
                  <span className="font-bold text-slate-100 text-right">{personasPerPlayer} Persona per Orang</span>
                  
                  <span>Total Anggota Aktif:</span>
                  <span className="font-bold text-emerald-400 text-right">{lobbyPlayers.length} Orang</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => setView('lobby')}
                  className="w-full sm:w-auto px-6 py-3 bg-[#0D1F2D] hover:bg-[#22394a] text-slate-300 border border-[#264653] font-black uppercase tracking-wider text-xs flex items-center justify-center gap-1.5 transition rounded-sm active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali ke Lobi
                </button>
                <button
                  onClick={() => {
                    setView('menu');
                    setLobbyCode('');
                    setLobbyPlayers([]);
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-[#D4AF37] hover:bg-[#c29f30] text-[#0D1F2D] font-black uppercase tracking-wider text-xs flex items-center justify-center gap-1.5 transition rounded-sm active:scale-95"
                >
                  <RefreshCw className="w-4 h-4" />
                  Reset Sesi
                </button>
              </div>
            </motion.section>
          )}

        </AnimatePresence>
      </main>

      {/* Premium Footer */}
      <footer className="w-full max-w-6xl mx-auto border-t border-[#D4AF37]/10 mt-12 py-4 flex items-center justify-between text-[10px] text-muted-foreground uppercase tracking-widest">
        <span>Sistem Lobi Hidup40 v1.1.0</span>
        <span>Bismillahir Rahmanir Rahim</span>
      </footer>
    </div>
  );
}
