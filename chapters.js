const chapterLabels = [
  'Pendahuluan & Anatomi Model Bisnis',
  'Analisis Creative Business Management',
  'Kelemahan & Potensi Pengembangan'
];

const brands = {
  bake: {
    name: 'Bake in Time',
    location: 'G-Walk · Surabaya',
    chapters: [
      null,
      [
        ['Experience Economy', 'Educational melalui praktik resep. Entertainment hadir saat membuat bersama, escapist lewat peran sebagai baker, dan esthetic dari penataan serta hasil baking.'],
        ['Co-creation', 'Pilihan resep, cara peserta mengikuti proses, dan hasil yang dibuat sendiri membentuk nilai setiap sesi.'],
        ['Harga & pemasaran', 'Uji daya tarik paket berdua dan sesi kelompok. Proses serta hasil buatan pelanggan bisa menjadi konten organik.']
      ],
      [
        ['Instruksi pemula', 'Jika banyak peserta berhenti di langkah yang sama, uji kartu resep visual. Ukur permintaan bantuan per sesi.'],
        ['Waktu tunggu alat', 'Jika alat dipakai bersamaan, uji pengaturan giliran berdasarkan resep. Catat durasi antrean sebelum dan sesudah.'],
        ['Alasan untuk kembali', 'Uji rotasi resep dan jalur kelas pemula ke lanjutan. Pantau apakah pelanggan memesan sesi berikutnya.']
      ]
    ]
  },
  space: {
    name: 'Space & Time Cube',
    location: 'Tunjungan Plaza 6 · Surabaya',
    chapters: [
      [
        ['Konsep bisnis', 'Ruang seni digital imersif. Pengunjung bergerak melalui instalasi visual, cahaya, dan elemen interaktif.'],
        ['Nilai bagi pelanggan', 'Eksplorasi ruang dan pengalaman visual yang dapat dinikmati bersama atau didokumentasikan.'],
        ['Anatomi bisnis', 'Instalasi, konten digital, dan staf mendukung kunjungan bertiket. Cek jenis akses dan paket dari bukti transaksi.']
      ],
      [
        ['Experience Economy', 'Esthetic dari komposisi visual dan escapist dari eksplorasi ruang. Proyeksi memberi entertainment, sementara penjelasan karya dapat menambah unsur educational.'],
        ['Co-creation', 'Pengunjung memilih rute, cara berinteraksi dengan instalasi, dan sudut pengambilan foto.'],
        ['Harga & pemasaran', 'Uji paket keluarga atau komunitas. Amati apakah unggahan foto dan video pengunjung membantu promosi organik.']
      ],
      [
        ['Antrean instalasi', 'Jika antrean terkonsentrasi di zona foto tertentu, uji alokasi masuk per slot dan ukur waktu tunggu.'],
        ['Orientasi pengunjung', 'Jika pengunjung sering bertanya arah, uji peta rute dan instruksi interaksi. Catat pertanyaan per slot.'],
        ['Alasan untuk kembali', 'Uji satu instalasi dengan tema bergilir. Pantau kunjungan ulang saat tema berikutnya dirilis.']
      ]
    ]
  }
};

const bakeChefs = [
  { title: 'Chef Pengocok', area: '10% 12% 56% 55%', line: 'Takaran sudah siap. Waktunya mencampur bahan menjadi adonan!' },
  { title: 'Chef Sendok', area: '51% 3% 25% 34%', line: 'Pilih resepmu, lalu ikuti panduan baking selangkah demi selangkah.' },
  { title: 'Chef Milk Pie', area: '35% 37% 31% 58%', line: 'Saat kunjungan pertama, tim kami mencoba membuat milk pie.' },
  { title: 'Chef Dekorasi', area: '67% 37% 27% 57%', line: 'Bagian paling seru adalah menikmati hasil buatanmu sendiri.' }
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
