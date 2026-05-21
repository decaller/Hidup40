# 🎮 Hidup40: Simulasi Eksplorasi Diri & Pendidikan Karakter Nabawiyah

> **Bismillahir Rahmanir Rahim**
>
> *"Setiap anak dilahirkan di atas fitrah..." (HR. Bukhari & Muslim)*
>
> **Hidup40** adalah sebuah board game edukatif dan strategis yang dirancang untuk mensimulasikan proses eksplorasi diri, pengembangan karakter, dan navigasi ujian kehidupan. Game ini mengintegrasikan konsep **Pendidikan Karakter Nabawiyah (PKN)** dengan **Tafsir Bakat 40 (Metode Observasi Bakat)** ke dalam mekanisme permainan berbasis kartu, narasi, dan manajemen sumber daya (*resource management*).

---

## 🌟 Pilar Utama Permainan

Game ini dirancang untuk merefleksikan pertumbuhan manusia dari masa kecil hingga usia matang (40 tahun ke atas/Syaikh) melalui dua elemen jiwa:

1. **Fitrah (Potensi Bawaan/Vessel)**: Wadah kapasitas bakat alami yang unik pada setiap manusia sejak lahir.
2. **Karakter (Aktualisasi Potensi/Fill)**: Hasil usaha, latihan, dan ketahanan dalam memecahkan tantangan kehidupan nyata yang mengisi wadah Fitrah tersebut.

---

## 📅 Fase Kehidupan (Game Stages)

Permainan terdiri dari **1 Fase Persiapan** dan **6 Fase Bermain** yang dibagi oleh sebuah **Checkpoint Utama**:

```mermaid
graph TD
    A[Fase Persiapan: Pilih Persona & Alokasi Token] --> B[Fase 1: Thufulah <br> Ego Rendah]
    B --> C[Fase 2: Tamyiz <br> Ego Sedang]
    C --> D[Fase 3: Murahaqah <br> Ego Tinggi]
    D --> E{🚩 Checkpoint 1: Akil Baligh / Dewasa}
    
    E -->|Lanjut Opsional| F[Fase 4: Syabab Awal]
    F --> G[Fase 5: Syabab Menikah]
    G --> H[Fase 6: Syaikh]
    
    style E fill:#f9f,stroke:#333,stroke-width:2px
```

### Karakteristik Tiap Fase:
*   **Fase 1: Thufulah (Kanak-kanak)** Focus pada pembentukan *Karakter Ego Rendah*.
*   **Fase 2: Tamyiz (Fase Membedakan Baik/Buruk)** Focus pada pembentukan *Karakter Ego Sedang*.
*   **Fase 3: Murahaqah (Pre-Dewasa/Remaja)** Focus pada pembentukan *Karakter Ego Tinggi*.
*   **Checkpoint 1**: Akhir fase pertumbuhan dasar. Permainan utama secara ideal dapat diselesaikan di sini, atau dilanjutkan ke fase dewasa dengan kompleksitas tantangan yang lebih tinggi.

---

## 🧬 Klasifikasi Bakat (Tafsir Bakat 40)

Setiap Persona memiliki **6 Kategori Bakat** yang terbagi berdasarkan tingkat ego dan orientasi energi:

| Kategori Ego | Orientasi Introvert (Bekerja Sendiri/Dalam Diri) | Orientasi Ekstrovert (Interaksi Keluar/Sosial) |
| :--- | :--- | :--- |
| **Ego Tinggi** | 💪 **Introvert: Bekerja Keras** | 📢 **Ekstrovert: Mempengaruhi** |
| **Ego Sedang** | 🧠 **Introvert: Berpikir** | 🤝 **Ekstrovert: Bekerja Sama** |
| **Ego Rendah** | ❤️ **Introvert: Berperasaan** | 🤲 **Ekstrovert: Melayani** |

---

## ⚙️ Mekanisme Token Awal & Persiapan

Pemain memilih Persona (Nama Islami & Gender) dengan 6 kategori bakat kosong. Pembagian token awal diatur sebagai berikut:

1.  **Token Fitrah Awal**: Setiap peserta mendapatkan **3 Token Fitrah** untuk setiap bakat sebagai basis potensi dasar.
2.  **Kecenderungan Fitrah Berbasis Gender**:
    *   **Persona Pria**: Mendapat **+2 Token Fitrah** pada kategori **Ego Tinggi** (Introvert: Bekerja Keras & Ekstrovert: Mempengaruhi).
    *   **Persona Wanita**: Mendapat **+2 Token Fitrah** pada kategori **Ego Rendah** (Introvert: Berperasaan & Ekstrovert: Melayani).
3.  **Kustomisasi Strategis**: Pemain mendapatkan **5 Token Fitrah Tambahan** dan **5 Token Karakter** untuk dialokasikan pada 2 bakat pilihan (dengan rasio `3:2` atau `4:1`), disesuaikan dengan kebutuhan sinergi kelompok.
4.  **Token Karakter Fase Awal**: Di setiap 3 fase awal (Thufulah, Tamyiz, Murahaqah), setiap persona mendapatkan **2 Token Karakter** tambahan sesuai tema ego fase tersebut.

---

## 🔄 Alur Putaran Permainan (Game Loop)

Setiap fase dimainkan dengan menyelesaikan **3 hingga 5 Kartu Kejadian (Event)** melalui langkah-langkah berikut:

```mermaid
sequenceDiagram
    autonumber
    participant D as Deck Kejadian
    participant P as Pemain / Tim
    participant A as Deck Aktivitas Bakat
    participant G as Game Master / Juri (Voting)

    D->>P: Buka Kartu Kejadian (Berisi Kebutuhan Aktivitas Bakat)
    Note over P: Contoh Kejadian butuh:<br/>3 Melayani (Ego Rendah) & 2 Bekerja Sama (Ego Sedang)
    P->>A: Ambil Kartu Aktivitas (Jumlah Kartu = Token Karakter Bakat x 2)
    Note over P: Terbagi menjadi Kartu Kata Kerja & Kartu Komplementer (Objek/Sifat)
    P->>P: Susun kartu menjadi Alur Cerita logis & kreatif
    P->>G: Sampaikan alur cerita pemecahan masalah
    G-->>P: Berikan keputusan (Diterima / Ditolak)
    alt Alur Cerita Diterima
        P->>P: Dapatkan Token Kesuksesan & Konversi kartu bekas pakai jadi Token Karakter (1 kartu = 1/4 Token)
    else Cerita Ditolak / Kebutuhan Kurang
        P->>P: Dapatkan Token "Sudah Berusaha" & Konversi kartu bekas pakai jadi Token Karakter (1 kartu = 1/4 Token)
    end
    Note over P: Kembalikan kartu aktivitas ke deck terbawah
```

### 🎲 Mekanisme Takdir (Fate Cards)
*   **Fase Tumbuh (Sebelum Checkpoint 1)**: Di akhir setiap fase, persona wajib mengambil **1 Kartu Takdir Baik** dan **1 Kartu Takdir Buruk** untuk diaplikasikan ke stat persona secara permanen.
*   **Fase Dewasa (Setelah Checkpoint 1)**: Tidak ada bonus token karakter otomatis. Namun, setiap berhasil menyelesaikan kejadian dengan sempurna, persona mendapat **1 Set Kartu Takdir (Baik & Buruk)** tambahan.

---

## 🏆 Penentuan Kemenangan (Victory Conditions)

Di akhir permainan, tim pemenang ditentukan berdasarkan prioritas berikut:
1.  Tim dengan **Persona paling banyak yang Token Fitrah-nya terisi penuh oleh Token Karakter**.
2.  Jika seri, pemenang adalah yang memiliki **total Token Karakter terbanyak**.
3.  Jika masih seri, pemenang adalah yang memiliki **total Token Kesuksesan terbanyak**.

---

## 🧠 Analisis Desain & Rekomendasi Improvement

Setelah menganalisis konsep awal game **Hidup40**, berikut adalah beberapa area potensial yang perlu ditingkatkan:

### 1. Klarifikasi Mekanisme Fitrah vs. Karakter
*   **Perjelasan**: **Token Fitrah** bertindak sebagai **"Kapasitas Maksimal (Max Cap)"** dari bakat tersebut, sedangkan **Token Karakter** bertindak sebagai **"Level Aktual"** yang bisa dikembangkan pemain melalui konversi kartu aktivitas.
    > 💡 **Ilustrasi**: Jika Fitrah Bekerja Keras adalah 3, maka Karakter Bekerja Keras maksimal hanya bisa diisi sampai 3. Pemain tidak bisa menaikkan Karakter melampaui batas Fitrahnya kecuali ada kejadian khusus atau efek kartu Takdir Baik yang meningkatkan kapasitas Fitrah itu sendiri.

### 2. Mekanisme Evaluasi Cerita & Sistem Sintaksis Bakat (Talent Syntax Engine)
*   **Penyederhanaan & Solusi**: Agar tidak terlalu rumit bagi pemain dalam merangkai alur cerita dan meminimalkan perdebatan subjektif, kartu aktivitas dibagi menjadi **2 Jenis Utama** dengan aturan penyusunan kalimat yang terstruktur (*Syntax Rules*):
    
    #### 🎴 Pembagian Jenis Kartu Aktivitas:
    1.  **Kartu Kata Kerja (Verbs)**: Kartu yang merepresentasikan tindakan aktif bakat (misalnya: *membantu, mengajar, menganalisis, tersenyum, memberi*).
        *   *Transitif (Butuh Objek)*: Kartu yang wajib diikuti oleh kartu Objek (misal: *memberi [objek]*, *mengajar [objek]*).
        *   *Intransitif (Mandiri)*: Kartu yang bisa berdiri sendiri (misal: *tersenyum*, *berpikir*, *berdoa*).
    2.  **Kartu Komplementer (Objek/Kata Sifat)**: Kartu yang berisi benda/hal (nouns) atau sifat/keadaan (adjectives) (misalnya: *makanan, ilmu, ikhlas, sabar, marah*).

    #### 📝 Aturan Penyusunan Kalimat (*Syntax Rules*):
    *   **Aturan Emas**: Setiap kartu **Objek** atau **Kata Sifat** *wajib* didahului oleh kartu **Kata Kerja** di dalam barisan drop zone agar kalimat menjadi utuh (SPO/SP).
        *   *Penyusunan Valid*: 
            *   `Kata Kerja (Intransitif)` ➡️ *"berpikir"* (valid)
            *   `Kata Kerja (Transitif)` + `Objek` ➡️ *"memberi"* + *"makanan"* (valid)
            *   `Kata Kerja` + `Kata Sifat` ➡️ *"membantu"* + *"ikhlas"* (valid)
        *   *Penyusunan Tidak Valid*: 
            *   `Objek` saja ➡️ *"makanan"* (tidak valid, karena tidak diawali kata kerja).
            *   `Kata Sifat` + `Kata Kerja` ➡️ *"ikhlas"* + *"membantu"* (tidak valid).
    
    #### ⚡ Sistem Pengali Skor (Word Multipliers):
    Untuk menambah keseruan taktis, setiap aktivitas memiliki pengali multiplier khusus untuk kombinasi kata tertentu:
    *   **Multiplier Sinergi Alami (x2.0)**: Menggabungkan kata kerja dan kata sifat yang sangat selaras, misalnya kata kerja ego rendah *"melayani"* + kata sifat *"ikhlas"* memberikan pengali **x2** pada kepingan token bakat terkait.
    *   **Multiplier Relevansi Kejadian (x1.5)**: Jika kartu kejadian bertema *"Krisis Kelaparan"* dan pemain sukses menggunakan kartu objek *"makanan"* atau *"sedekah"*, mereka mendapat bonus pengali **x1.5** karena kesesuaian cerita dengan konteks ujian.

### 3. Penyeimbangan Mekanisme Kartu Takdir (Fate Cards Balance)
Setiap persona **selalu menarik kedua jenis kartu takdir (1 Baik & 1 Buruk)** di akhir fase. Namun, **skala dampak** disesuaikan dengan pencapaian:
*   ⭐ **Jika Sukses Sempurna**: Menarik **1 Takdir Baik (Major)** dan **1 Takdir Buruk (Minor)**.
*   🛡️ **Jika "Sudah Berusaha"**: Menarik **1 Takdir Buruk (Major)** dan **1 Takdir Baik (Minor)**.

### 4. Matematika Pecahan Token Karakter
Menggunakan inovasi komponen fisik berupa **Token Kepingan Seperempat Lingkaran (Quarter-Circle Tokens)**:
*   Papan Persona memiliki **circular slot** untuk setiap bakat.
*   Pemain mengumpulkan **4 kepingan seperempat lingkaran** yang akan membentuk **1 Lingkaran Utuh (1 Token Karakter Penuh)**. Ini sangat taktil, intuitif, dan menghilangkan kebutuhan perhitungan desimal.

### 5. Sinergi Kebutuhan Kartu & Skala Kesulitan
*   **Deck Terpisah Tiap Fase**: Setiap fase memiliki **Deck Kejadian** dan **Deck Aktivitas** mandiri.
*   **Eskalasi Jumlah Kartu**: Fase Awal hanya membutuhkan **1-2 kartu aktivitas**, sementara Fase Dewasa membutuhkan akumulasi **4-5 kartu aktivitas** dengan sinergi lintas bakat yang kompleks.

---

## 💻 Rencana Arsitektur Digital (Vite + React + boardgame.io)

Untuk mengimplementasikan game **Hidup40** ke dalam aplikasi web interaktif, kita dapat memanfaatkan arsitektur state-machine terpisah menggunakan `boardgame.io` (seperti yang dianalisis dalam [analysis.md](file:///home/abuhafi/Project/Hidup40/analysis.md)):

### 1. Struktur State Game (`G` & `ctx`)
```javascript
const Hidup40Game = {
  name: 'hidup40',
  
  setup: (ctx) => ({
    // Data Persona Pemain
    personas: {
      player_0: {
        name: "Fulan",
        gender: "male",
        fitrah: { BekerjaKeras: 5, Mempengaruhi: 5, Berpikir: 3, BekerjaSama: 3, Berperasaan: 3, Melayani: 3 },
        karakter: { BekerjaKeras: 1, Mempengaruhi: 1, Berpikir: 0, BekerjaSama: 0, Berperasaan: 0, Melayani: 0 },
        karakterPieces: { BekerjaKeras: 0, Mempengaruhi: 0, Berpikir: 0, BekerjaSama: 0, Berperasaan: 0, Melayani: 0 }, // 0-3 kepingan (1/4 lingkaran)
        successTokens: 0,
        effortTokens: 0
      },
      // ... player lainnya
    },
    
    // Status Dek Game
    currentPhase: 1, // 1: Thufulah, dst.
    eventDeck: [],   // Di-shuffle berdasarkan fase aktif
    activeEvent: null,
    drawnActivityCards: [], // Kartu aktivitas yang sedang dipegang pemain
  }),

  moves: {
    // Aksi Pemain memilih kartu aktivitas dari deck bakat
    drawActivityCard(G, ctx, { personaId, talentCategory, amount }) {
      // Validasi: jumlah draw maksimal adalah karakter[talentCategory] * 2
      // Draw kartu dari deck aktivitas terkait dan masukkan ke hand
    },
    
    // Aksi menyusun cerita dan menyerahkan proposal penyelesaian
    submitNarrative(G, ctx, { usedCards, storyText }) {
      // Validasi Sintaksis Bakat:
      // 1. Pastikan setiap Objek/Sifat didahului oleh Kata Kerja
      // 2. Periksa apakah Kata Kerja Transitif memiliki Objek pelengkap
      // 3. Hitung Multiplier khusus (x1.5 atau x2.0) jika menyusun kombinasi kata kunci emas
    },

    // Aksi penilaian (oleh GM atau voting pemain)
    evaluateNarrative(G, ctx, { approved, ratingPoints }) {
      // Jika disetujui: tambah successTokens, tambah kepingan pada bakat terkait (1 kartu = +1 kepingan)
      // Jika kepingan mencapai 4, naikkan karakter +1 (maksimal dibatasi oleh fitrah)
      // Jika ditolak: tambah effortTokens, tetap dapat kepingan (+1 kepingan per kartu yang digunakan)
      // Cek apakah target kejadian fase ini sudah terpenuhi untuk lanjut fase berikutnya
    }
  },
  
  // Kontrol giliran dan transisi fase
  turn: {
    minMoves: 1,
  },
  
  endIf: (G, ctx) => {
    // Evaluasi pemenang saat mencapai akhir fase 6 (Syaikh) atau akhir fase 3 (Akil Baligh)
  }
};
```

---

## 📖 Kamus 40 Kartu Bakat (Tafsir Bakat 40)

Bagian ini adalah pustaka referensi resmi kartu aktivitas game **Hidup40** yang disarikan langsung dari `tb40.csv`. Kartu-kartu ini dibagi ke dalam **6 Kategori Bakat Utama** dan dikelompokkan berdasarkan peran dalam **Sistem Sintaksis Bakat (Talent Syntax Engine)**:

### 1. 💪 Kategori: Bekerja Keras (Karsa - Introvert)
Dek kartu yang berfokus pada ketangguhan, usaha internal, dan penyelesaian tugas pribadi.

| Nama Kartu & Arab | Klasifikasi Sintaksis | Definisi Singkat (tb40.csv) | Contoh Sinergi & Multiplier |
| :--- | :--- | :--- | :--- |
| **‘aziimah** (العَزِيمَة) | 🏁 **Kata Kerja (Intransitif)** | Memiliki tekad kuat untuk segera memulai suatu tindakan atau amalan. | Bersinergi dengan kartu kata sifat **Shabr** (Sabar) ➡️ **Multiplier x1.5** |
| **Himmah** (الهِمَّة) | 💎 **Komplementer (Sifat)** | Memiliki rasa ingin tahu dan gairah yang sangat tinggi untuk meraih cita-cita tertinggi. | Wajib didahului Kata Kerja (misal: *Berjuang dengan Himmah*) ➡️ **Multiplier x1.5** |
| **Ihsaan** (الاِحْسَان) | 🎬 **Kata Kerja (Transitif)** | Mampu berbuat yang terbaik dalam amalan ibadah maupun memberikan manfaat. | Butuh Objek (misal: *Ihsaan pada sesama*) ➡️ **Multiplier x2.0** |
| **‘izzah** (العِزَّة) | 💎 **Komplementer (Sifat)** | Mampu bersikap kuat, tegas, tangguh mempertahankan harga diri sehingga tidak direndahkan. | Menggambarkan wibawa tangguh ➡️ **Multiplier x1.5** |
| **Nasyaath** (النَّشَاط) | 🎬 **Kata Kerja (Transitif)** | Memiliki semangat dan bekerja keras untuk menyelesaikan apa yang sedang dilakukan. | Butuh Objek tugas (misal: *Nasyaath menuntaskan amanah*) ➡️ **Multiplier x1.5** |
| **Waqaar** (الوَقَار) | 💎 **Komplementer (Sifat)** | Memiliki sikap tenang tapi kelihatan tangguh, tidak tergesa dalam semua urusan. | Memperlancar alur penyelesaian krisis ➡️ **Multiplier x1.5** |

### 📢 2. Kategori: Mempengaruhi (Karsa - Extrovert)
Dek kartu yang berfokus pada interaksi kepemimpinan, persuasi, kompetisi, dan dorongan sosial.

| Nama Kartu & Arab | Klasifikasi Sintaksis | Definisi Singkat (tb40.csv) | Contoh Sinergi & Multiplier |
| :--- | :--- | :--- | :--- |
| **Fashaahah** (الفَصَاحَة) | 🎬 **Kata Kerja (Transitif)** | Menyampaikan sesuatu dengan ungkapan sederhana meskipun rumit agar mudah dipahami. | Butuh Objek penjelasan (misal: *Fashaahah mengajar ilmu*) ➡️ **Multiplier x1.5** |
| **Ghairah** (الغَيْرَة) | 🏁 **Kata Kerja (Intransitif)** | Rasa tidak senang jika syariat, aturan, hak, atau ketentuan dilanggar orang lain. | Bereaksi defensif terhadap cobaan ➡️ **Multiplier x1.5** |
| **Juud** (الجُوْد) | 🎬 **Kata Kerja (Transitif)** | Senang memberikan sesuatu tanpa diminta & tanpa pamrih/ucapan terima kasih. | Butuh Objek benda (misal: *Juud memberikan makanan*) ➡️ **Multiplier x2.0** |
| **Munaafasah** (المُنَافَسَة) | 🏁 **Kata Kerja (Intransitif)** | Senang bersaing dengan usaha semaksimal mungkin agar menjadi paling unggul. | Menantang tim lawan secara kompetitif ➡️ **Multiplier x1.5** |
| **Nashiihah** (النَّصِيْحَة) | 🎬 **Kata Kerja (Transitif)** | Senang memberikan nasehat, saran, atau dorongan kepada orang lain agar menjadi lebih baik. | Butuh Objek sasaran (misal: *Nashiihah menasihati teman*) ➡️ **Multiplier x1.5** |
| **Nushrah** (النُّصْرَة) | 🎬 **Kata Kerja (Transitif)** | Senang membantu orang lain yang mengalami kesusahan/terzhalimi hingga terlepas. | Butuh Objek target (misal: *Nushrah menolong kaum dhuafa*) ➡️ **Multiplier x2.0** |
| **Syajaa’ah** (الشَّجَاعَة) | 💎 **Komplementer (Sifat)** | Teguh dan berani dalam menghadapi orang untuk mengendalikannya atau mengaturnya. | Didahului Kata Kerja (misal: *Memimpin dengan Syajaa'ah*) ➡️ **Multiplier x1.5** |

### 🧠 3. Kategori: Berpikir (Cipta - Introvert)
Dek kartu yang berfokus pada ketajaman kognitif, kebijaksanaan, pemecahan masalah, dan prasangka internal.

| Nama Kartu & Arab | Klasifikasi Sintaksis | Definisi Singkat (tb40.csv) | Contoh Sinergi & Multiplier |
| :--- | :--- | :--- | :--- |
| **Dzakaa’** (الذَّكَاء) | 💎 **Komplementer (Sifat)** | Memiliki kecepatan & ketajaman berpikir dalam memahami, menghafal, dan menganalisa. | Dipasangkan setelah Kata Kerja (misal: *Menganalisis secara Dzakaa'*) ➡️ **Multiplier x1.5** |
| **Firaasah** (الفِرَاسَة) | 🎬 **Kata Kerja (Transitif)** | Menyimpulkan perkara batiniyah dengan memperhatikan tanda lahiriyah yang terlihat/terasa. | Membaca situasi tersirat ➡️ **Multiplier x1.5** |
| **Hikmah** (الحِكْمَة) | 💎 **Komplementer (Sifat)** | Memiliki keilmuan mendalam hingga dapat menempatkan sesuatu pada porsi sebenarnya. | Digunakan untuk menyelesaikan kejadian bermasalah kompleks ➡️ **Multiplier x2.0** |
| **Husnuzhan** (حُسْنُ الظَّن) | 🏁 **Kata Kerja (Intransitif)** | Cenderung menduga yang baik daripada yang buruk walau fakta sebaliknya. | Menghindari konflik batin / efek takdir buruk ➡️ **Multiplier x1.5** |
| **Nubl** (النُّبْل) | 🎬 **Kata Kerja (Transitif)** | Cepat mengerti tentang situasi & banyak akal dalam mencari jalan pemecahannya. | Sangat baik untuk menyelesaikan krisis darurat ➡️ **Multiplier x2.0** |

### 🤝 4. Kategori: Bekerjasama (Cipta - Extrovert)
Dek kartu yang berfokus pada diplomasi, keadilan, keselarasan sosial, kelembutan, dan persatuan.

| Nama Kartu & Arab | Klasifikasi Sintaksis | Definisi Singkat (tb40.csv) | Contoh Sinergi & Multiplier |
| :--- | :--- | :--- | :--- |
| **‘adaalah** (العَدَالَة) | 💎 **Komplementer (Sifat)** | Bersikap tengah-tengah, tepat menempatkan sesuatu tanpa berlebih dan tidak kurang. | Mengurangi kerugian efek takdir buruk ➡️ **Multiplier x1.5** |
| **Basyaasyah** (البَشَاشَة) | 💎 **Komplementer (Sifat)** | Berseri-seri wajahnya, murah senyum, berkata lembut, dan menyambut gembira orang lain. | Dipasangkan setelah Kata Kerja menyambut ➡️ **Multiplier x1.5** |
| **Muzaah** (المُزَاح) | 🏁 **Kata Kerja (Intransitif)** | Senang bercanda yang santun (tidak menyinggung) dan santai dalam bergaul. | Menghangatkan suasana tim/kelompok ➡️ **Multiplier x1.5** |
| **Ta'aawun** (التَّعَاوُن) | 🏁 **Kata Kerja (Intransitif)** | Senang bekerjasama dengan orang lain untuk mencapai tujuan bersama. | Mengaktifkan sinergi antarpemain ➡️ **Multiplier x2.0** |
| **Ulfah** (الاُلْفَة) | 🏁 **Kata Kerja (Intransitif)** | Senang bersatu dan berkumpul karena adanya kesamaan. | Meningkatkan perolehan token sosial ➡️ **Multiplier x1.5** |
| **Wafaa'** (الوَفَاء) | 🎬 **Kata Kerja (Transitif)** | Teguh memegang janji yang disepakati walaupun sebagai pihak yang dicurangi. | Menyelesaikan tugas dengan loyalitas tinggi ➡️ **Multiplier x2.0** |
| **Rahmah** (الرَّحْمَة) | 🎬 **Kata Kerja (Transitif)** | Berbelas kasihan dan bersimpati karena ingin memberikan yang terbaik bagi sesama. | Butuh Objek (misal: *Mengasihi sesama*) ➡️ **Multiplier x2.0** |
| **Rifq** (الرِّفْق) | 💎 **Komplementer (Sifat)** | Mampu mengambil sisi termudah dalam semua urusan, lemah lembut dalam kata/perbuatan. | Dipasangkan setelah Kata Kerja interaksi ➡️ **Multiplier x1.5** |

### ❤️ 5. Kategori: Berperasaan (Rasa - Introvert)
Dek kartu yang berfokus pada kesucian diri, kepuasan batin, kejujuran, kesabaran, dan ketenangan internal.

| Nama Kartu & Arab | Klasifikasi Sintaksis | Definisi Singkat (tb40.csv) | Contoh Sinergi & Multiplier |
| :--- | :--- | :--- | :--- |
| **Hayaa’** (الحَيَاء) | 💎 **Komplementer (Sifat)** | Rasa malu menyadari keterbatasan diri di hadapan nikmat pemberian yang besar. | Menahan diri dari kesombongan ➡️ **Multiplier x1.5** |
| **‘iffah** (العِفَّة) | 🏁 **Kata Kerja (Intransitif)** | Mampu menahan diri terhadap dorongan hawa nafsu (harta, ucapan, perbuatan). | Menepis efek buruk takdir finansial/sosial ➡️ **Multiplier x2.0** |
| **Qanaa'ah** (القَنَاعَة) | 💎 **Komplementer (Sifat)** | Rela menerima apapun yang diberikan dan merasa cukup terhadap apa yang diterima. | Memulihkan kesabaran mental persona ➡️ **Multiplier x1.5** |
| **Shabr** (الصَّبْر) | 💎 **Komplementer (Sifat)** | Mampu menahan diri untuk tidak bereaksi negatif terhadap kesulitan hidup/tekanan. | Dipasangkan setelah Kata Kerja bertahan ➡️ **Multiplier x2.0** |
| **Shamt** (الصَّمْت) | 🏁 **Kata Kerja (Intransitif)** | Bersikap banyak diam dan hanya berbicara seperlunya atau yang bermanfaat saja. | Mencegah konflik lisan atau salah paham ➡️ **Multiplier x1.5** |
| **Shidq** (الصِّدْق) | 💎 **Komplementer (Sifat)** | Mudah menerima kebenaran serta berkata dan berbuat sesuai kenyataan. | Wajib didahului Kata Kerja (misal: *Berkata dengan Shidq*) ➡️ **Multiplier x2.0** |

### 🤲 6. Kategori: Melayani (Rasa - Extrovert)
Dek kartu yang berfokus pada amanah, dedikasi, kerendahan hati, dan pengorbanan sosial yang tulus.

| Nama Kartu & Arab | Klasifikasi Sintaksis | Definisi Singkat (tb40.csv) | Contoh Sinergi & Multiplier |
| :--- | :--- | :--- | :--- |
| **Amaanah** (الاَمَانَة) | 💎 **Komplementer (Sifat)** | Senang diberi tanggung jawab & menunaikan akad/janji yang disepakati dengan baik. | Meningkatkan kepercayaan kelompok ➡️ **Multiplier x2.0** |
| **Anaah** (الاَنَاة) | 🏁 **Kata Kerja (Intransitif)** | Tenang dan mencari kejelasan (tabayyun) terlebih dahulu sebelum bertindak. | Menghindari kegagalan karena tergesa-gesa ➡️ **Multiplier x1.5** |
| **Hilm** (الحِلْم) | 🏁 **Kata Kerja (Intransitif)** | Mampu menahan diri untuk tidak memarahi atau membalas walaupun sebenarnya mampu. | Meredam kejadian konflik ➡️ **Multiplier x2.0** |
| **Itsaar** (الاِيْثَار) | 🎬 **Kata Kerja (Transitif)** | Mendahulukan kepentingan orang lain daripada dirinya sendiri dan rela berkorban. | Butuh Objek (misal: *Berbagi harta demi Itsaar*) ➡️ **Multiplier x2.5** |
| **Kitmaanus sirr** (كِتْمَانُ السِّرِّ) | 🎬 **Kata Kerja (Transitif)** | Mampu menutupi kabar (bukan aib) demi mencegah timbulnya keburukan. | Menyimpan strategi rahasia tim ➡️ **Multiplier x1.5** |
| **Mahabbah** (المَحَبَّة) | 🎬 **Kata Kerja (Transitif)** | Memiliki kecintaan yang mendalam dan khusus terhadap sesuatu untuk mempererat hubungan. | Butuh Objek (misal: *Mahabbah kepada sesama muslim*) ➡️ **Multiplier x2.0** |
| **Satr** (السَّتْر) | 🎬 **Kata Kerja (Transitif)** | Mampu menutupi dan tidak menceritakan aib diri sendiri atau orang lain. | Melindungi nama baik kelompok dari takdir buruk ➡️ **Multiplier x1.5** |
| **Tawaadhu'** (التَّوَاضُع) | 💎 **Komplementer (Sifat)** | Tidak suka menonjolkan kelebihannya meskipun memiliki kemampuan besar. | Didahului Kata Kerja (misal: *Beramal dengan Tawaadhu'*) ➡️ **Multiplier x1.5** |

---

## 🛠️ Cara Kontribusi & Pengembangan

Game ini dikembangkan menggunakan **Vite + React** untuk antarmuka pengguna yang premium dan interaktif dengan animasi mikro menggunakan **Framer Motion** untuk sensasi taktil kartu fisik.

### Prerequisites
*   Node.js (v18+) atau Bun
*   Docker & Docker Compose (untuk menjalankan di environment terisolasi)

### Menjalankan dalam Dev Container
Untuk memastikan keamanan dan konsistensi environment, jalankan menggunakan Docker:
```bash
# Menjalankan kontainer development
docker-compose up -d
```

---

> **Alhamdulillah**
>
> Pengembangan konsep ini didedikasikan untuk membangun media edukasi Islam yang berkualitas tinggi, menyenangkan, dan bermakna mendalam. Semoga Allah memberkahi ikhtiar ini. Amin.
