const chapterLabels = [
  'Pendahuluan & Anatomi Model Bisnis',
  'Analisis Creative Business Management',
  'Kelemahan & Potensi Pengembangan'
];

const brands = {
  bake: { name: 'Bake in Time', location: 'G-Walk · Surabaya' },
  space: { name: 'Space & Time Cube', location: 'Tunjungan Plaza 6 · Surabaya' }
};

const bakeChefs = [
  { title: 'Chef Pengocok', area: '10% 12% 56% 55%', line: 'Takaran sudah siap. Waktunya mencampur bahan menjadi adonan!' },
  { title: 'Chef Sendok', area: '51% 3% 25% 34%', line: 'Pilih resepmu, lalu ikuti panduan baking selangkah demi selangkah.' },
  { title: 'Chef Milk Pie', area: '35% 37% 31% 58%', line: 'Saat kunjungan pertama, tim kami mencoba membuat milk pie.' },
  { title: 'Chef Dekorasi', area: '67% 37% 27% 57%', line: 'Bagian paling seru adalah menikmati hasil buatanmu sendiri.' }
];

const spaceCharacters = [
  { title: 'Karakter di kiri', area: '8% 26% 34% 66%', line: 'Lihat cahaya itu! Rasanya seperti sedang menjelajahi dunia lain.' },
  { title: 'Karakter di atas', area: '44% 4% 28% 35%', line: 'Penasaran seperti apa efek 3D di Fantasy Cinema!' },
  { title: 'Karakter di tengah', area: '43% 40% 28% 59%', line: 'Aku mau coba foto dari sudut ini. Cahayanya beda!' },
  { title: 'Karakter di kanan', area: '72% 31% 26% 67%', line: 'Tema ruangannya beda-beda. Yuk, lihat yang berikutnya!' }
];

const bakeChapterOne = {
  narrative: [
    {
      label: 'Behind The Experience',
      title: 'Behind The Experience',
      subtitle: 'Mengapa Bake In Time?',
      paragraphs: [
        'Melihat bagaimana aktivitas sederhana membuat kue berkembang menjadi sebuah pengalaman bisnis kreatif.'
      ]
    },
    {
      label: 'Awal kunjungan',
      title: 'The Beginning of Our Visit',
      paragraphs: [
        'Berawal dari keinginan untuk mencoba suasana belajar yang berbeda dari perkuliahan biasanya, kami memutuskan mencari tempat menarik di sekitar Universitas Ciputra. Pilihan kami jatuh pada Bake In Time, sebuah D.I.Y Baking Lab di kawasan G-Walk yang sebelumnya belum pernah kami kunjungi.',
        'Kami tertarik karena tempat ini menawarkan pengalaman membuat pastry secara langsung, bukan sekadar membeli produk yang sudah jadi. Pada kunjungan tersebut, kami mencoba membuat milk pie sebagai pengalaman pertama dalam mengenal konsep DIY baking.'
      ]
    },
    {
      label: 'Konteks bisnis',
      title: 'The Business Context',
      subtitle: 'From Retail to Experience',
      paragraphs: [
        'Industri ritel kreatif mulai bergeser dari sekadar menawarkan produk menjadi menciptakan pengalaman yang melibatkan pelanggan. Bake In Time menjadi salah satu contoh bisnis yang menggabungkan aktivitas kuliner, edukasi, dan hiburan dalam satu tempat.',
        'Melalui konsep ini, pelanggan tidak hanya berperan sebagai konsumen, tetapi juga terlibat sebagai pembuat produk. Inilah yang menjadi dasar ketertarikan kami untuk membedah anatomi model bisnis Bake In Time.'
      ]
    }
  ],
  blocks: [
    {
      key: 'segments', title: 'Customer Segments', label: 'Segmen Pelanggan',
      detail: 'Anak-anak, remaja, keluarga, pasangan, kelompok pertemanan, serta masyarakat yang tertarik dengan aktivitas baking. Target lainnya adalah pelanggan yang mencari kegiatan rekreatif, pengalaman baru, dan aktivitas bersama di luar kegiatan makan atau berbelanja biasa.'
    },
    {
      key: 'value', title: 'Value Propositions', label: 'Proposisi Nilai',
      detail: 'Menawarkan pengalaman DIY baking yang memungkinkan pelanggan merasakan langsung menjadi seorang baker atau pastry chef. Pelanggan memperoleh bahan-bahan, peralatan, oven, apron, serta panduan pembuatan melalui tablet/iPad secara bertahap dan dilengkapi takaran bahan. Pengalaman ini menggabungkan aktivitas edukatif, hiburan, kreativitas, dan hasil kue yang dapat dinikmati sendiri.'
    },
    {
      key: 'channels', title: 'Channels', label: 'Saluran',
      detail: 'Menggunakan Instagram dan TikTok sebagai media promosi dan pengenalan produk melalui konten aktivitas pelanggan. Reservasi dilakukan melalui website yang terhubung dari Instagram, dengan fitur Home, Menu, Reservasi, Check In, dan Admin. Selain itu, lokasi fisik di G-Walk menjadi tempat utama pelanggan merasakan pengalaman baking secara langsung.'
    },
    {
      key: 'relationships', title: 'Customer Relationships', label: 'Hubungan Pelanggan',
      detail: 'Membangun hubungan melalui pendampingan staf selama proses pembuatan kue, panduan digital yang mudah diikuti, serta komunitas membership melalui grup WhatsApp untuk berbagi informasi kepada pelanggan. Pengalaman baking secara langsung juga menciptakan interaksi antara pelanggan dengan staf maupun sesama peserta.'
    },
    {
      key: 'revenue', title: 'Revenue Streams', label: 'Arus Pendapatan',
      detail: 'Pendapatan utama berasal dari paket DIY baking dengan harga berbeda berdasarkan jenis produk dan tingkat kesulitan pembuatannya. Berdasarkan daftar menu, harga paket berkisar Rp150.000–Rp380.000. Pendapatan tambahan berasal dari penjualan makanan dan minuman siap saji dengan harga mulai sekitar Rp20.000, yang dapat dinikmati pelanggan sambil menunggu hasil baking selesai.'
    },
    {
      key: 'resources', title: 'Key Resources', label: 'Sumber Daya Utama',
      detail: 'Tempat usaha dan fasilitas baking, oven, peralatan serta perlengkapan pembuatan kue, bahan baku, tablet/iPad sebagai panduan digital, apron, tenaga kerja atau staf pendamping, serta website dan media sosial sebagai aset pemasaran dan reservasi.'
    },
    {
      key: 'activities', title: 'Key Activities', label: 'Aktivitas Utama',
      detail: 'Menyediakan dan mempersiapkan bahan serta peralatan baking, mengembangkan variasi menu kue, memberikan panduan proses pembuatan melalui tablet, mendampingi pelanggan selama aktivitas berlangsung, memanggang hasil kue, melayani penjualan makanan dan minuman, serta mengelola reservasi dan promosi digital.'
    },
    {
      key: 'partners', title: 'Key Partnerships', label: 'Mitra Utama',
      detail: 'Pemasok bahan baku baking dan perlengkapan operasional, penyedia peralatan serta fasilitas pendukung, pengelola kawasan G-Walk, dan mitra promosi atau content creator yang membantu memperkenalkan pengalaman DIY baking kepada masyarakat.'
    },
    {
      key: 'cost', title: 'Cost Structure', label: 'Struktur Biaya',
      detail: 'Biaya pembelian bahan baku kue dan minuman, pengadaan serta perawatan oven dan peralatan baking, biaya sewa tempat, gaji staf, listrik dan air, perlengkapan pelanggan seperti apron, biaya operasional website, serta biaya pemasaran dan promosi.'
    }
  ]
};

const bakeChapterTwo = [
  {
    tab: 'Experience Economy',
    title: 'The Experience Economy (Pine & Gilmore)',
    points: [
      ['Educational', 'Pelanggan belajar menyiapkan bahan, mengolah adonan, hingga menghias kue dengan arahan instruktur. Ini dimensi yang paling menonjol.'],
      ['Entertainment', 'Aktivitas baking menjadi hiburan yang bisa dilakukan bersama teman atau pasangan.'],
      ['Escapist', 'Pelanggan mencoba peran baker dalam suasana kelas yang berbeda dari rutinitas sehari-hari.'],
      ['Esthetic', 'Studio tertata rapi, peralatan baking lengkap, dan dekorasi kue menarik secara visual.']
    ],
    analysis: 'DIY Baking Lab menggabungkan belajar, hiburan, dan kreativitas dalam pengalaman membuat kue secara langsung.'
  },
  {
    tab: 'Co-Creation',
    title: 'Value Co-Creation & Interaktivitas',
    points: [
      ['Peran pelanggan', 'Pelanggan ikut membuat dan menghias kue sesuai kreativitasnya. Setiap hasil punya sentuhan personal dan bisa dibawa pulang.'],
      ['Peran studio', 'Instruktur memberi panduan, studio menyediakan alat baking, dan referensi desain di tablet membantu proses dekorasi.']
    ],
    analysis: 'Keterlibatan dalam proses produksi memberi pelanggan pengalaman, keterampilan, dan kepuasan saat menikmati karya sendiri.'
  },
  {
    tab: 'Pendapatan & Harga',
    title: 'Arsitektur Pendapatan & Strategi Harga',
    points: [
      ['Kelas baking', 'Pendapatan utama berasal dari kelas membuat cookies dan cupcake serta kelas menghias kue. Tarif bervariasi menurut aktivitas, bahan, dan fasilitas.'],
      ['Kisaran publikasi November 2025', 'Kabarjagad melaporkan kisaran sekitar Rp150.000–Rp350.000. Angka ini merupakan referensi historis dan perlu dikonfirmasi untuk harga aktual.'],
      ['Potensi B2C', 'Kelas individu serta paket berdua, teman, keluarga, atau kelompok.'],
      ['Potensi B2B', 'Kerja sama dengan sekolah, komunitas, dan perusahaan untuk edukasi, workshop, atau team building.']
    ],
    analysis: 'Pelanggan membayar pengalaman praktik, termasuk bahan, fasilitas, pendampingan instruktur, dan hasil kue.',
    source: { title: 'Kabarjagad, 9 November 2025', url: 'https://www.kabarjagad.id/jatim/surabaya/mendadak-chef-bersama-peduly-surabaya-di-bake-in-time/' }
  },
  {
    tab: 'Pemasaran & Virality',
    title: 'Mesin Pemasaran & Virality',
    points: [
      ['Proses dan hasil karya', 'Pelanggan dapat merekam kegiatan baking dan dekorasi. Desain personal serta kemasan hasil kue memberi bahan untuk konten.'],
      ['Instagram & TikTok', 'Foto dan video dari pelanggan membantu calon pengunjung memahami konsep DIY Baking Lab sebelum berkunjung.']
    ],
    analysis: 'User-Generated Content (UGC) berpotensi menjadi promosi organik. Karya yang unik dan pengalaman yang menyenangkan memberi pelanggan alasan untuk membagikannya.'
  }
];

const spaceChapterOne = {
  narrative: [
    {
      label: 'Behind The Experience',
      title: 'Behind The Experience',
      subtitle: 'Mengapa Space & Time Cube?',
      paragraphs: [
        'Melihat bagaimana perpaduan teknologi digital, instalasi visual, dan kreativitas mampu berkembang menjadi sebuah pengalaman hiburan imersif yang memiliki daya tarik tersendiri bagi pengunjung.'
      ]
    },
    {
      label: 'Awal kunjungan',
      title: 'THE BEGINNING OF OUR VISIT',
      paragraphs: [
        'Berawal dari keinginan untuk mencoba pengalaman hiburan yang berbeda dari aktivitas sehari-hari, kami memutuskan mengunjungi Space & Time Cube yang berlokasi di Tunjungan Plaza 6, Surabaya. Tempat ini menawarkan pengalaman eksplorasi ruang digital dengan berbagai instalasi visual, permainan cahaya, dan efek interaktif.',
        'Pada kunjungan tersebut, kami mencoba menjelajahi berbagai ruangan tematik, menikmati pengalaman Fantasy Cinema, serta mengabadikan momen di berbagai spot menarik. Kunjungan ini menjadi kesempatan bagi kami untuk melihat bagaimana teknologi dan hiburan dapat dikemas menjadi sebuah pengalaman yang berbeda.'
      ]
    },
    {
      label: 'Konteks bisnis',
      title: 'THE BUSINESS CONTEXT',
      subtitle: 'From Entertainment to Experience',
      paragraphs: [
        'Industri hiburan mulai berkembang dari sekadar menyediakan fasilitas rekreasi menjadi menciptakan pengalaman yang lebih interaktif dan berkesan bagi pelanggan. Space & Time Cube menjadi salah satu contoh bisnis yang menggabungkan teknologi digital, seni visual, dan hiburan dalam satu tempat.',
        'Melalui konsep ini, pengunjung tidak hanya berperan sebagai penonton, tetapi juga terlibat langsung dalam mengeksplorasi berbagai instalasi dan menikmati pengalaman visual yang ditawarkan. Inilah yang menjadi dasar ketertarikan kami untuk membedah anatomi model bisnis Space & Time Cube.'
      ]
    }
  ],
  blocks: [
    {
      key: 'segments', title: 'Customer Segments', label: 'Segmen Pelanggan',
      detail: 'Anak-anak, remaja, mahasiswa, keluarga, pasangan, kelompok teman, serta wisatawan yang mencari hiburan digital interaktif, rekreasi indoor, dan spot foto bersama orang terdekat.'
    },
    {
      key: 'value', title: 'Value Propositions', label: 'Proposisi Nilai',
      detail: 'Hiburan digital imersif melalui ruangan tematik, permainan cahaya, instalasi digital, efek 3D, spot foto, dan Fantasy Cinema. Pengalaman ini menggabungkan hiburan, eksplorasi, teknologi, dan fotografi.'
    },
    {
      key: 'channels', title: 'Channels', label: 'Saluran',
      detail: 'Instagram dan TikTok untuk promosi, website untuk informasi wahana, serta Traveloka dan GOERS untuk informasi atau pembelian tiket. Pengalaman berlangsung di Tunjungan Plaza 6.'
    },
    {
      key: 'relationships', title: 'Customer Relationships', label: 'Hubungan Pelanggan',
      detail: 'Pelayanan staf, informasi wahana, dan ruang untuk eksplorasi mandiri. Di media sosial, konten pengunjung dan informasi promosi menjaga interaksi dan berpotensi mendorong kunjungan ulang atau rekomendasi.'
    },
    {
      key: 'revenue', title: 'Revenue Streams', label: 'Arus Pendapatan',
      detail: 'Pendapatan berasal dari tiket Main Exhibition Hall, Fantasy Cinema, atau paket kombinasi. Saat kunjungan, tiket weekday Rp230.000 per orang mencakup Main Hall dan Fantasy Cinema dengan akses all day. Paket kelompok, komunitas, dan acara khusus menjadi potensi tambahan.'
    },
    {
      key: 'resources', title: 'Key Resources', label: 'Sumber Daya Utama',
      detail: 'Lokasi di Tunjungan Plaza 6, instalasi seni digital, layar, pencahayaan, efek 3D, Fantasy Cinema, staf operasional dan teknisi, konten visual digital, website, serta media sosial.'
    },
    {
      key: 'activities', title: 'Key Activities', label: 'Aktivitas Utama',
      detail: 'Mengoperasikan ruangan dan instalasi, menjaga kualitas pengalaman visual, merawat fasilitas dan perangkat, melayani pengunjung, mengelola tiket, serta menjalankan pemasaran digital.'
    },
    {
      key: 'partners', title: 'Key Partnerships', label: 'Mitra Utama',
      detail: 'Pengelola Tunjungan Plaza, penyedia teknologi digital, pemasok instalasi visual, platform tiket Traveloka dan GOERS, serta mitra promosi dan content creator.'
    },
    {
      key: 'cost', title: 'Cost Structure', label: 'Struktur Biaya',
      detail: 'Sewa lokasi, pengadaan dan perawatan teknologi, listrik, operasional fasilitas, gaji staf dan teknisi, pengembangan konten visual, kebersihan, keamanan, promosi, dan kerja sama platform tiket.'
    }
  ]
};

const spaceChapterTwo = [
  {
    tab: 'Experience Economy',
    title: 'The Experience Economy (Pine & Gilmore)',
    points: [
      ['Esthetic', 'Desain ruangan, permainan cahaya, instalasi digital, dan spot foto membentuk daya tarik visual.'],
      ['Escapist', 'Eksplorasi ruangan bertema membawa pengunjung masuk ke suasana fantasi yang berbeda dari rutinitas.'],
      ['Entertainment', 'Tim mencoba Fantasy Cinema dengan efek 3D dan tempat duduk khusus untuk sekitar 16 orang.'],
      ['Educational', 'Aspek pembelajaran dapat dikembangkan melalui informasi tentang instalasi dan teknologi visual.']
    ],
    analysis: 'Esthetic dan Escapist paling menonjol karena pengunjung menikmati suasana sekaligus menjelajahi ruang imersif.'
  },
  {
    tab: 'Co-Creation',
    title: 'Value Co-Creation & Interaktivitas',
    points: [
      ['Eksplorasi ruangan', 'Pengunjung memilih ruangan dan spot yang ingin dikunjungi serta menentukan aktivitas yang dinikmati.'],
      ['Konten pengunjung', 'Pengunjung membuat foto dan video dari sudut dan latar yang mereka pilih sendiri.']
    ],
    analysis: 'Pengalaman dibentuk oleh pilihan rute, aktivitas, dan cara pengunjung mendokumentasikan kunjungan.'
  },
  {
    tab: 'Pendapatan & Harga',
    title: 'Arsitektur Pendapatan & Strategi Harga',
    points: [
      ['Tiket kunjungan', 'Saat observasi, tiket weekday Rp230.000 per orang mencakup Main Hall dan Fantasy Cinema, dengan akses all day.'],
      ['Potensi B2C dan B2B', 'Tiket individu dan kelompok menjadi jalur B2C. Kunjungan sekolah, perusahaan, dan komunitas berpotensi menjadi jalur B2B.']
    ],
    analysis: 'Nilai paket bagi tim datang dari gabungan eksplorasi berbagai spot dan pengalaman Fantasy Cinema dalam satu tiket.'
  },
  {
    tab: 'Pemasaran & Virality',
    title: 'Mesin Pemasaran & Virality',
    points: [
      ['Spot yang mudah dibagikan', 'Ruangan tematik dan pencahayaan memberi pengunjung banyak pilihan latar untuk foto dan video.'],
      ['User-Generated Content', 'Konten yang dibagikan pengunjung melalui Instagram dan TikTok dapat memperkenalkan pengalaman wahana kepada calon pengunjung.']
    ],
    analysis: 'Desain visual mendukung promosi organik dengan memberi pengunjung alasan untuk merekam dan membagikan kunjungannya.'
  }
];

const finalComparison = [
  ['Pengalaman utama', 'Belajar dan berkreasi lewat DIY baking.', 'Menjelajahi instalasi seni dan hiburan digital.'],
  ['Peran pelanggan', 'Membuat dan menghias kue sendiri.', 'Memilih rute, berinteraksi, dan mengambil foto atau video.'],
  ['Pendapatan utama', 'Biaya kelas baking, bahan, dan fasilitas dalam paket.', 'Tiket Main Hall, Fantasy Cinema, atau paket kombinasi.'],
  ['Promosi organik', 'Konten proses baking dan hasil karya pelanggan.', 'Konten spot foto, pencahayaan, dan ruangan tematik.']
];

const chapterThree = {
  bake: [
    {
      tab: 'Kelemahan',
      title: 'Weaknesses & Pain Points',
      points: [
        ['Antrean oven', 'Saat ramai, jumlah oven terbatas dan pengunjung harus bergantian. Waktu tunggu memperpanjang proses baking dan berpotensi mengurangi kepuasan pelanggan.'],
        ['Segmen pasar sempit', 'DIY baking terutama menarik pelanggan yang menyukai baking atau memasak. Jangkauan pasar dapat terbatas, dan sebagian pelanggan mungkin hanya datang sekali.'],
        ['Instruktur terbatas', 'Ketika banyak pengunjung datang bersamaan, bantuan instruktur bisa lebih lama, terutama bagi pemula yang perlu pendampingan.']
      ]
    },
    {
      tab: 'Pengembangan',
      title: 'Areas for Development',
      points: [
        ['Tambah kapasitas dan atur giliran oven', 'Sesuaikan jumlah oven dengan kapasitas pengunjung atau jadwalkan slot pemakaian. Pengaturan waktu memanggang dapat mengurangi antrean saat ramai.'],
        ['Variasikan aktivitas', 'Tawarkan kelas desain kue, cookie painting, atau lokakarya menghias dessert. Pilihan ini dapat menjangkau keluarga, pasangan, dan kelompok teman yang tertarik pada kegiatan kreatif.'],
        ['Perkuat pendampingan', 'Sesuaikan jumlah instruktur saat ramai dan bagi peserta berdasarkan sesi. Tambahkan tutorial visual singkat atau panduan langkah demi langkah melalui kode QR.']
      ]
    }
  ],
  space: [
    {
      tab: 'Kelemahan',
      title: 'Weaknesses & Pain Points',
      points: [
        ['Visual dan pencahayaan', 'Saat observasi, beberapa visual terlihat buram dan sebagian area terlalu gelap. Kondisi ini mengurangi kualitas pengalaman imersif.'],
        ['Nilai pengalaman dibanding tiket', 'Jumlah area permainan dan aktivitas terasa terbatas dibandingkan harga tiket. Hal ini berpotensi menimbulkan kesenjangan antara biaya dan nilai yang dirasakan pengunjung.'],
        ['Tema visual berulang', 'Beberapa instalasi lampu dan LED memberi pengalaman serupa. Menjelang akhir rute, variasi berkurang dan kunjungan kehilangan kejutan atau penutup yang kuat.']
      ]
    },
    {
      tab: 'Pengembangan',
      title: 'Areas for Development',
      points: [
        ['Tingkatkan perangkat visual', 'Evaluasi layar proyeksi, resolusi gambar, dan pencahayaan per area. Lakukan pemeliharaan dan kalibrasi berkala agar tampilan tetap tajam dan jelas.'],
        ['Tambah aktivitas dan paket', 'Uji permainan sensor gerak, proyeksi interaktif, atau tantangan digital. Susun paket tiket dengan akses tambahan agar pengunjung punya pilihan sesuai nilai yang dicari.'],
        ['Susun tema dan puncak kunjungan', 'Beri identitas berbeda untuk tiap area. Susun alur dari pengenalan, eksplorasi, dan interaksi hingga instalasi penutup sebagai puncak. Perbarui tema berkala untuk mendorong kunjungan ulang.']
      ]
    },
    {
      tab: 'Kesimpulan',
      title: 'Kesimpulan Bab 3 – Space & Time Cube',
      summary: 'Secara keseluruhan, Space & Time Cube menawarkan konsep hiburan digital imersif yang menarik melalui perpaduan teknologi, visual, dan instalasi interaktif. Namun, masih terdapat beberapa aspek yang perlu ditingkatkan, terutama dari segi kualitas visual, variasi aktivitas, serta kesesuaian pengalaman yang diberikan dengan harga tiket. Melalui peningkatan teknologi visual, penambahan aktivitas interaktif, dan pengembangan variasi tema, Space & Time Cube diharapkan dapat memberikan pengalaman yang lebih beragam, menarik, dan berkesan bagi pengunjung. Dengan demikian, kualitas layanan dan nilai pengalaman yang ditawarkan dapat semakin sesuai dengan ekspektasi pelanggan.'
    }
  ]
};
