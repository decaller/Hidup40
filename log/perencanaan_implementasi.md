# 🗺️ Dokumen Perencanaan Implementasi Digital Game: Hidup40

> **Bismillahirrohmanirrohim**
>
> *"Dan katakanlah, 'Bekerjalah kamu, maka Allah akan melihat pekerjaanmu, begitu juga Rasul-Nya dan orang-orang mukmin...'" (QS. At-Taubah: 105)*

Dokumen ini disusun sebagai panduan arsitektur dan langkah-langkah implementasi digital untuk game **Hidup40** (Simulasi Eksplorasi Diri & Pendidikan Karakter Nabawiyah). Desain sistem ini mengintegrasikan logika permainan berbasis state machine yang kokoh di backend/client dengan antarmuka pengguna (UI) modern yang mengedepankan aspek visual premium, micro-animations, dan kemudahan bermain.

---

## 🏗️ 1. Arsitektur Teknologi & Frameworks

Untuk menjamin skalabilitas, kecepatan pengembangan, dan performa yang optimal, game digital **Hidup40** akan dibangun menggunakan tumpukan teknologi modern berikut:

```mermaid
graph TD
    A[Vite + React + TypeScript] -->|State Management| B[boardgame.io]
    A -->|Styling & Design System| C[Vanilla CSS + Custom Properties]
    A -->|Micro-animations| D[Framer Motion]
    B -->|State Sync| E[Local Storage / Multi-persona Engine]
```

1.  **Frontend Core**: **Vite + React + TypeScript**. Vite digunakan untuk memastikan hot-module replacement (HMR) yang super cepat, sedangkan TypeScript memastikan keamanan tipe data (*type safety*) untuk seluruh struktur kartu, persona, dan state permainan.
2.  **State Machine Engine**: **boardgame.io**. Framework open-source ini sangat ideal untuk memisahkan logika permainan (rules, phases, turns, moves) dari UI rendering, sehingga meminimalkan bug desinkronisasi state.
3.  **Aesthetics & Styling**: **Vanilla CSS** dengan pemanfaatan CSS Custom Properties (Variables) secara penuh untuk memudahkan implementasi tema (Dark Mode/Harmonious Islamic Teal) dan responsivitas layout.
4.  **Taktil & Animasi**: **Framer Motion** untuk menghadirkan sensasi seret-lepas (*drag-and-drop*) kartu aktivitas ke slot situasi secara natural, micro-animations pada kepingan token, dan transisi antar-fase kehidupan yang mulus.

---

## 📊 2. Representasi Data & Model State (`G` & `ctx`)

Logika internal game dikelola dalam state tunggal `G` yang disinkronkan oleh boardgame.io. Berikut adalah rancangan struktur state data utama:

```typescript
export interface Persona {
  id: string;
  name: string;
  gender: 'male' | 'female';
  fitrah: {
    bekerjaKeras: number;   // Max Cap 3-7
    mempengaruhi: number;
    berpikir: number;
    bekerjasama: number;
    berperasaan: number;
    melayani: number;
  };
  karakter: {
    bekerjaKeras: number;   // Level aktual (0 s.d. Fitrah)
    mempengaruhi: number;
    berpikir: number;
    bekerjasama: number;
    berperasaan: number;
    melayani: number;
  };
  karakterPieces: {
    bekerjaKeras: number;   // 0-3 kepingan (1/4 lingkaran). 4 kepingan = +1 Karakter
    mempengaruhi: number;
    berpikir: number;
    bekerjasama: number;
    berperasaan: number;
    melayani: number;
  };
  handDestiny: DestinyCard[]; // Takdir baik yang disimpan di tangan
  successTokens: number;      // Jumlah kesuksesan situasi
  effortTokens: number;       // Jumlah usaha situasi (gagal sempurna)
}

export interface SituationCard {
  nama: string;
  deskripsi: string;
  kebutuhan: {
    bekerjaKeras: number;
    mempengaruhi: number;
    berpikir: number;
    bekerjasama: number;
    berperasaan: number;
    melayani: number;
  };
}

export interface ActivityCard {
  nama: string;
  arab: string;
  jenis: 'Kata Kerja' | 'Kata Sifat' | 'Kata Objek';
  definisi: string;
  alternatif: string[];
}

export interface DestinyCard {
  nama: string;
  deskripsi: string;
  level: 1 | 2 | 3;
  efek: string;
  jenis: 'baik' | 'buruk';
}

export interface GameState {
  personas: Record<string, Persona>;
  activePersonaId: string;
  currentPhase: 1 | 2 | 3 | 4 | 5 | 6; // Thufulah s.d. Syaikh
  phaseSituations: SituationCard[];     // 15 kartu situasi fase aktif (di-shuffle)
  activeSituation: SituationCard | null;
  drawnActivityCards: ActivityCard[];   // Kartu aktivitas di tangan pemain aktif
  activeDestinyEffects: DestinyCard[]; // Efek takdir buruk yang sedang aktif instan
}
```

---

## ⚡ 3. Mekanika Inti Permainan (Game Loop & Flow)

Siklus game digital dirancang mengikuti alur natural board game aslinya dengan bantuan state machine transitions:

```mermaid
sequenceDiagram
    participant P as Pemain / Persona
    participant S as State Engine (boardgame.io)
    participant U as User Interface (Vite)

    Note over P, U: == 1. FASE PERSIAPAN (Setup) ==
    P->>U: Pilih Nama, Gender & Alokasi Token Awal (Fitrah/Karakter)
    U->>S: Inisialisasi GameState G

    Note over P, U: == 2. SIKLUS FASE BERMAIN (Thufulah s.d. Syaikh) ==
    loop 3 hingga 5 Ujian per Fase
        S->>U: Buka Kartu Situasi Aktif (Kebutuhan Bakat)
        P->>U: Tunjuk Persona yang akan berkontribusi
        U->>S: Draw Kartu Aktivitas (Jumlah = Token Karakter Persona x 2)
        P->>U: Seret-lepas Kartu Aktivitas ke Slot Konstruksi Cerita
        P->>U: Tulis/Sampaikan Alur Cerita Logis
        U->>S: Kirim Proposal Sintaksis (Move: submitNarrative)
        S->>S: Validasi Sintaksis & Hitung Multiplier Skor
        Note over S: Juri / Voting Pemain menilai cerita
        S->>U: Hasil Evaluasi (Diterima / Ditolak)
        S->>P: Konversi Kartu terpakai jadi Kepingan Karakter (+1/4 Token)
    end

    Note over P, U: == 3. TRANSISI FASE & TAKDIR ==
    S->>U: Akhir Fase Pertumbuhan (Sebelum Dewasa)
    P->>U: Nyatakan target persona, tarik 1 Takdir Baik & 1 Takdir Buruk
    U->>S: Terapkan Takdir Buruk instan, Simpan Takdir Baik ke tangan
    S->>U: Transisi ke Fase Berikutnya (Naik Tingkat Kesulitan)
```

---

## ✍️ 4. Sistem Sintaksis Bakat (Talent Syntax Engine)

Salah satu inovasi digital penting untuk meminimalisasi subjektivitas penilaian adalah **Talent Syntax Engine**:

1.  **Pola Kalimat Valid (Syntax Validation)**:
    *   **Kata Kerja Transitif** *wajib* diikuti oleh **Kata Objek** (Contoh: *Ihsaan* [Kerja] + *Sedekah* [Objek] = Valid).
    *   **Kata Kerja Intransitif** dapat berdiri sendiri atau diikuti **Kata Sifat** (Contoh: *Sabar* [Sifat] + *Diam* [Kerja] = Valid).
    *   **Kata Objek / Kata Sifat** saja tanpa didahului Kata Kerja = **Tidak Valid** (Sistem akan memberikan tanda peringatan merah pada slot konstruksi).
2.  **Sistem Pengali Skor (Word Multipliers)**:
    *   **Sinergi Alami (x2.0)**: Menggabungkan kata kerja Nabawiyah dengan kata sifat pelengkap yang selaras secara spiritual (misal: *Itsaar* + *Tulus*).
    *   **Relevansi Kasus (x1.5)**: Menggunakan kata alternatif objek yang sangat cocok dengan tema krisis kartu situasi (misal: menggunakan kata alternatif *Uang* pada situasi *Defisit Finansial*).

---

## 🎨 5. Desain Visual & Pengalaman Pengguna Premium

Aplikasi web **Hidup40** harus memberikan kesan premium, khusyuk, dan taktil saat dimainkan:

1.  **Palet Warna (Aesthetic Palette)**:
    *   Menggunakan skema warna **Islamic Dark Teal & Gold** yang elegan:
        *   Teal Gelap (`#0D1F2D`) sebagai latar belakang utama (Dark Mode bawaan).
        *   Emas Lembut HSL (`#D4AF37`) sebagai aksen border kartu dan token penting.
        *   Emerald HSL (`#1B4332`) untuk indikator bakat ego rendah (melayani/berperasaan).
2.  **Papan Persona Taktil (Circular Slot Character)**:
    *   Stat bakat digambarkan sebagai **lingkaran kosong ber-border emas** di papan kayu digital persona.
    *   Setiap kali mendapatkan *1/4 token karakter*, sistem akan memicu animasi **Framer Motion** yang menempatkan kepingan busur lingkaran (seperempat lingkaran) ke dalam slot. Ketika terisi 4 kepingan, lingkaran akan menyala memancarkan cahaya emas lembut menandakan kenaikan level karakter secara permanen.
3.  **Sensasi Kartu Fisik (Card Physics)**:
    *   Kartu situasi dan aktivitas memiliki bayangan lembut (*box-shadow*) dengan efek **glassmorphism** (semi-transparan dengan filter backdrop-blur).
    *   Saat di-drag atau di-hover, kartu akan sedikit melengkung (*tilt effect*) mengikuti arah kursor untuk meniru fleksibilitas kartu kertas fisik.

---

## 🛠️ 6. Rencana Tahapan Implementasi (Roadmap)

### Tahap 1: Setup Fondasi & Core Logic (Pekan 1)
*   [ ] Inisialisasi proyek menggunakan Vite + React + TypeScript + boardgame.io.
*   [ ] Membuat folder `src/components/`, `src/game/`, dan `src/styles/`.
*   [ ] Mengimpor seluruh database CSV (`decks/fase/`, `decks/aktivitas/`, `decks/takdir/`) ke dalam static JSON asset game.
*   [ ] Menulis state machine initialization untuk 6 kategori bakat, token fitrah awal, dan pengali gender.

### Tahap 2: Implementasi Game Loops & State Transition (Pekan 2)
*   [ ] Menulis fungsi move `drawActivityCard`, `submitNarrative`, dan `evaluateNarrative` di boardgame.io.
*   [ ] Membuat algoritma deteksi pola validasi sintaksis kalimat (Talent Syntax Engine).
*   [ ] Membuat sistem auto-apply efek Takdir Buruk secara instan ke dalam state persona, serta penyimpanan Takdir Baik ke dalam *hand*.
*   [ ] Mengimplementasikan transisi fase tamyiz, murahaqah, hingga syaikh dengan kenaikan tingkat kesulitan (3x token basis).

### Tahap 3: Desain UI Premium & Framer Motion (Pekan 3)
*   [ ] Membuat layout dasbor utama ber-tema gelap (*Islamic Dark Teal & Gold*).
*   [ ] Membuat visualisasi Papan Persona interaktif lengkap dengan slot token kepingan seperempat lingkaran (*Circular Slot*).
*   [ ] Membuat komponen Drag-and-Drop Dropzone menggunakan `framer-motion` atau `react-beautiful-dnd` untuk penataan kartu aktivitas.
*   [ ] Menambahkan efek sound-effect lembut saat kartu ditarik, diletakkan, atau saat token karakter berhasil terbentuk penuh.

### Tahap 4: Pengujian, Balancing & Penyempurnaan (Pekan 4)
*   [ ] Melakukan simulasi solo-play dengan 3 persona untuk menguji keseimbangan tingkat kesulitan fase murahaqah dan syaikh.
*   [ ] Memperbaiki bug validasi kata pada kolom `Alternatif` di deck aktivitas.
*   [ ] Optimasi performa render halaman agar FPS tetap stabil di angka 60 FPS pada perangkat mobile dan tablet.
*   [ ] Penyusunan panduan bermain digital interaktif di menu utama.

---

## 🧪 7. Rencana Pengujian (Verification Plan)

### Pengujian Otomatis (Automated Testing)
*   **Unit Test Logika State**: Menulis unit test menggunakan `Jest`/`Vitest` untuk memastikan state `karakter` bertambah 1 jika `karakterPieces` mencapai kelipatan 4, dan tidak dapat melebihi batas `fitrah` persona.
*   **Syntax Engine Test**: Memasukkan rangkaian kata input acak untuk menguji keakuratan deteksi kalimat transitif/intransitif dan kalkulasi pengganda multiplier (x1.5, x2.0).

### Pengujian Manual (Manual Playtesting)
*   **Playtest Solo**: Menguji alur permainan menggunakan 3 persona dari fase Thufulah hingga Syaikh untuk melihat apakah tingkat kesulitan kartu situasi (kesulitan 15 token pada fase Syaikh) dapat dipecahkan secara matematis menggunakan strategi sinergi antar-persona.
*   **Playtest Multiplayer**: Menggunakan 1 perangkat bergantian (Pass & Play) dengan kawan untuk menilai kenyamanan UI voting juri dalam menyetujui alur cerita pemain.
*   **Mobile Responsiveness & Touch Interactions**:
    *   **Adaptasi Responsif Grid**: Melakukan audit visual layout menggunakan Chrome DevTools Device Mode (menguji viewport iPhone SE, iPhone 12 Pro, iPad Air, dan Pixel 7) untuk memastikan grid meja permainan, panel mini pemain lain, dan dashboard aktivitas pemain ter-skala secara proporsional serta tidak memicu *overflow-x* horizontal yang rusak.
    *   **Fungsi Ketukan & Gestur Sentuh (Tap/Click & Drag on Mobile)**: Memastikan event gestur sentuh berjalan lancar di mana ketukan tunggal (*single tap*) pada kartu mobile memicu fungsi zoom modal dengan andal (karena layar sentuh tidak memiliki state *hover* alami), serta memastikan modul drag-and-drop mendukung interaksi *touch drag* Framer Motion untuk penataan kartu aktivitas ke slot cerita.

---

## 🚪 8. Sistem Lobi Permainan (Lobby System)

Untuk mendukung sesi bermain multipemain (baik lokal *Pass & Play* maupun sinkronisasi ruangan daring), game dilengkapi dengan sistem **Lobby** interaktif sebelum permainan dimulai:

### 1. Membuat Lobi Baru (Create Lobby)
*   Host menekan tombol **"Buat Lobi Baru"**.
*   Sistem memicu generator kode lobi yang secara acak mengambil 2 kata dari pustaka kata Islami bermakna luhur:
    `["Amanah", "Ihsaan", "Syajaa'ah", "Shabr", "Ulfah", "Aziimah", "Hikmah", "Juud", "Nushrah", "Rifq", "Satr", "Wafaa'"]`
*   Generator menggabungkannya dengan tanda hubung menjadi kode lobi unik (Contoh: `Amanah-Ihsaan`, `Shabr-Hikmah`).
*   Kode lobi ini didaftarkan di state server/lokal sebagai kunci room aktif.

### 2. Fungsi User untuk Masuk Lobi (Join Lobby)
*   Pemain non-host membuka layar utama, memasukkan nama/alias mereka, dan mengetikkan Kode Lobi pada kolom input teks.
*   Pemain menekan tombol **"Masuk Lobi"**.
*   Sistem melakukan verifikasi apakah room key tersebut ada dan aktif. Jika valid, pemain dimasukkan ke dalam daftar tunggu lobi (*Lobby Queue*).

### 3. Konfigurasi Permainan oleh Pembuat Lobi (Host Dashboard)
Hanya pembuat lobi (Host) yang memiliki hak akses untuk merubah konfigurasi parameter permainan sebelum sesi dimulai melalui dasbor host khusus:
*   **Jumlah Kelompok**: Menentukan berapa banyak kubu/kelompok yang berkompetisi (Pilihan: 1 s.d. 4 kelompok).
*   **Peserta per Kelompok**: Menentukan pembagian jumlah pemain di setiap kelompok (Pilihan: 1 s.d. 6 orang).
*   **Jumlah Persona per Orang**: Menentukan alokasi jumlah persona yang dikendalikan oleh masing-masing peserta (Pilihan: 1 s.d. 3 persona). Opsi ini sangat krusial untuk mendukung mode bermain mandiri (solo play dengan 3 persona) maupun kolaboratif (berpasangan dengan 2 persona).

---

## 🖥️ 9. Desain Layout Meja Permainan (Game Table Layout)

Untuk menunjang kemudahan koordinasi, transparansi strategi, dan keterlibatan aktif seluruh pemain, antarmuka meja permainan dirancang dengan struktur layout taktis yang sangat intuitif:

```mermaid
graph TD
    A[Meja Permainan Utama] --> B[Area Tengah: Situasi Aktif & Slot Ujian]
    A --> C[Area Bawah: Tangan & Aktivitas Pemain Aktif]
    A --> D[Area Samping/Atas: Grid Mini Pemain Lain]
    D -->|Click / Hover| E[Zoom Detail & Highlight Kartu]
```

### 1. Visibilitas Global & Interaktivitas Zoom
*   **Global Overview Panel**: Di sisi samping (atau atas untuk layar mobile), terdapat barisan panel mini yang menampilkan status terkini dari pemain lain di kelompok yang sama. Setiap panel mini memuat avatar, tabel ringkasan persona, jumlah kartu aktivitas di tangan mereka, dan kartu takdir yang mereka miliki.
*   **Hover-Zoom Preview**: Mengarahkan kursor (*hover*) ke kartu mana pun di meja permainan (baik kartu sendiri maupun kartu pemain lain) akan memicu micro-animation perbesaran skala kartu (`scale(1.08)`) dengan bayangan yang lebih tegas untuk keterbacaan instan yang mulus.
*   **Click-to-Zoom Modal**: Mengklik kartu apa saja akan membuka overlay detail semi-transparan (*backdrop-blur*) yang menampilkan visual kartu dalam resolusi penuh (zoom 2.5x). Overlay ini menyajikan teks detail kasus situasi, alternatif kata aktivitas, atau konsekuensi implikasi kartu takdir secara sangat jelas.

### 2. Sistem Highlight & Pembatasan Manipulasi Kartu
*   **Highlighting Kartu**: Pemain dapat mengklik kartu milik pemain lain untuk memberikan penanda sorotan (*highlight*). Kartu yang diklik akan memancarkan efek pendaran cahaya emas lembut (*golden glow border*) yang akan disinkronkan ke seluruh layar pemain lain dalam kelompok tersebut. Fitur ini sangat krusial untuk diskusi taktis ("*Saya sarankan kamu menggunakan kartu ini pada giliranku...*").
*   **Anti-Manipulation Shield**: Pemain **tidak dapat menarik, memilih, atau memainkan** kartu milik pemain lain. Kursor mouse akan berubah menjadi ikon larangan (`not-allowed`) jika pemain mencoba menyeret (*drag*) kartu milik orang lain, menjamin keamanan hak kepemilikan kartu masing-masing persona.

### 3. Struktur Layout per Pemain (Player Dashboard)
Setiap pemain memiliki area dashboard terstruktur yang terbagi menjadi tiga komponen utama yang terorganisir dengan rapi:

*   **Tabel Persona**:
    *   Tabel komparatif yang menyajikan 6 kategori bakat Nabawiyah.
    *   Indikator visual lingkaran emas progres karakter. Setiap kali kepingan (*karakterPieces*) bertambah, busur lingkaran emas (seperempat lingkaran) akan menyala terisi hingga penuh menjadi +1 level kapasitas bakat.
*   **Kartu-kartu Takdir**:
    *   **Slot Takdir Buruk Aktif**: Slot vertikal di sebelah papan persona yang menampilkan kartu takdir buruk yang berdampak instan pada stats mereka.
    *   **Slot Takdir Baik di Tangan**: Slot tertutup/terbuka sebagian yang menampung kartu takdir baik yang sedang disimpan (*holdable*) untuk menangkal efek takdir buruk di masa depan.
*   **Kartu-kartu Aktivitas**:
    *   Berbentuk barisan kartu horizontal (*horizontal hand deck*) di bagian bawah layar utama untuk pemain aktif.
    *   Kartu di tangan pemain aktif memiliki warna border dinamis sesuai jenis kosakata (Kata Kerja = Teal, Kata Sifat = Emerald, Kata Objek = Gold) dan dapat diseret (*drag-and-drop*) langsung ke slot konstruksi cerita.

---

> **Alhamdulillah**
>
> Rencana implementasi ini disusun dengan penuh kesungguhan demi mewujudkan game edukatif berkualitas tinggi yang memadukan kedalaman syariat dengan kecanggihan teknologi digital modern. Semoga Allah meridhai ikhtiar ini. Amin.

