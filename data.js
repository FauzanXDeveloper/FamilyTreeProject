/* Data kuiz herba — Siri Pengajian Pengubatan Islam (Jilid 2)
   Teks kegunaan/kaedah diolah semula supaya nama herba tidak terbocor. */
const HERBS = [
  {
    no: 3,
    nama: "Kurma 'Ajwah",
    saintifik: "",
    img: "img/h03.jpg",
    kegunaan: "Rawatan terkena sihir dan racun.",
    kaedah: "Amalkan makan tujuh biji buah ini setiap hari sehingga penyakit sembuh."
  },
  {
    no: 4,
    nama: "Daun Bidara",
    saintifik: "Ziziphus mauritiana",
    img: "img/h04.jpg",
    kegunaan: "Rawatan penyakit yang bersifat rohani seperti gangguan emosi, gangguan makhluk halus dan sihir.",
    kaedah: "Ambil sekurang-kurangnya 21 helai daun ini untuk kegunaan tiga hari, iaitu tujuh helai setiap hari. Tumbuk tujuh helai daun dengan lesung batu sehingga separuh hancur. Campurkan dengan air yang telah didoakan, kemudian minum sedikit airnya. Air yang sama juga digunakan untuk bilasan mandi pada waktu petang. Lakukan selama tiga hari berturut-turut."
  },
  {
    no: 9,
    nama: "Daun Semperai",
    saintifik: "",
    img: "img/h09.jpg",
    kegunaan: "Rawatan penyakit buasir.",
    kaedah: "Ambil tujuh helai daun ini dan minyak sapi asli. Panaskan minyak sapi di dalam kuali; apabila menggelegak, masukkan daun yang telah ditumbuk lumat. Kacau dengan senduk dan masak sehingga kering dan pekat. Gentel menjadi majun sebesar jari kelinking. Makan lima biji sekali makan bersama air yang didoakan, tiga kali sehari: sebelum sarapan, selepas makan tengah hari dan selepas makan malam."
  },
  {
    no: 10,
    nama: "Daun Kelo",
    saintifik: "Moringa oleifera",
    img: "img/h10.jpg",
    kegunaan: "Rawatan penyakit buasir.",
    kaedah: "Gunakan daun ini, daun semperai dan mentega Fernleaf. Panaskan mentega di dalam kuali; apabila menggelegak, masukkan daun semperai yang ditumbuk lumat. Gunakan daun ini yang masih melekat pada tangkainya untuk mengacau. Masak sehingga kering dan pekat, kemudian gentel menjadi majun sebesar jari kelinking. Makan lima biji sekali makan bersama air yang didoakan, tiga kali sehari."
  },
  {
    no: 11,
    nama: "Serai Wangi",
    saintifik: "Cymbopogon nardus",
    img: "img/h11.jpg",
    kegunaan: "Tidak dinyatakan dalam sumber (bahagian halaman terpotong).",
    kaedah: "Ambil 15 batang pokok ini dari daun hingga ke akar (untuk rawatan tiga hari). Bersihkan dan ketuk sedikit bahagian batang. Rebus di dalam periuk tanah bersama air sehingga air tinggal separuh (contoh: 10 cawan menjadi 5 cawan). Tuang ke dalam gelas, masukkan gula batu dan kacau sehingga larut. Minum ketika masih suam, pada waktu pagi dan sebelum tidur malam."
  },
  {
    no: 12,
    nama: "Pecah Beling",
    saintifik: "Strobilanthes crispus",
    img: "img/h12.jpg",
    kegunaan: "Rawatan penyakit batu karang.",
    kaedah: "Rendam tiga helai daun ini di dalam segelas air panas yang baru mendidih. Tutup dan tunggu hingga suam, kemudian minum. Amalkan pada waktu pagi dan sebelum tidur malam."
  },
  {
    no: 13,
    nama: "Pokok Letup-letup",
    saintifik: "Passiflora foetida",
    img: "img/h13.jpg",
    kegunaan: "Rawatan penyakit kencing manis.",
    kaedah: "Ambil sebatang pokok ini (buah, daun, batang dan akar), kemudian bersihkan. Potong kecil-kecil dan jemur hingga betul-betul kering. Rebus dengan air yang telah didoakan sehingga air susut menjadi tiga suku. Minum pada waktu pagi dan malam."
  },
  {
    no: 14,
    nama: "Daun Misai Kucing",
    saintifik: "Orthosiphon aristatus / stamineus benth",
    img: "img/h14.jpg",
    kegunaan: "Rawatan penyakit kencing manis.",
    kaedah: "Ambil tiga helai daun ini dan bunganya, kemudian bersihkan. Rebus dengan tiga gelas air yang telah didoakan. Sebaik-baiknya gunakan periuk tanah. Rebus sehingga air susut kira-kira setengah gelas. Minum pada waktu pagi dan malam."
  },
  {
    no: 15,
    nama: "Daun Hempedu Bumi",
    saintifik: "Andrographis paniculata",
    img: "img/h15.jpg",
    kegunaan: "Rawatan penyakit kencing manis.",
    kaedah: "Ambil tiga helai daun ini, kemudian bersihkan. Rebus dengan tiga gelas air yang telah didoakan. Sebaik-baiknya gunakan periuk tanah. Rebus sehingga air susut kira-kira setengah gelas. Minum pada waktu pagi dan malam."
  },
  {
    no: 16,
    nama: "Akar Seruntun",
    saintifik: "Petawali / Tinospora tuberculata",
    img: "img/h16.jpg",
    kegunaan: "Rawatan penyakit kencing manis.",
    kaedah: "Ambil akar ini dan rincik halus-halus. Ambil pisang (selain pisang emas; seeloknya pisang berangan), belah dua, taburkan akar pada bahagian belahan, kemudian tangkup semula. Bacakan doa. Makan sebiji pada waktu pagi dan malam."
  },
  {
    no: 17,
    nama: "Daun Tin",
    saintifik: "Ficus",
    img: "img/h17.jpg",
    kegunaan: "Rawatan penyakit kencing manis.",
    kaedah: "Ambil sehelai daun ini dan sehelai daun betik yang telah gugur ke tanah, kemudian bersihkan. Rebus kedua-duanya dengan tiga gelas air yang telah didoakan. Sebaik-baiknya gunakan periuk tanah. Rebus sehingga air susut kira-kira setengah gelas. Minum pada waktu pagi dan malam."
  },
  {
    no: 18,
    nama: "Rumput Sambau",
    saintifik: "Eleusine indica",
    img: "img/h18.jpg",
    kegunaan: "Rawatan penyakit barah, barah tulang dan kayap.",
    kaedah: "Ambil seluruh pokok ini (daun, batang dan akar), kemudian bersihkan. Bancuh bedak sejuk dengan air (kepekatan sederhana) di dalam mangkuk putih yang tidak bercorak. Pegang batang pokok ini dan kacau bancuhan menggunakan akarnya sambil membaca doa. Sapu pada tempat barah atau kayap dengan menyentuhkan akar tersebut."
  },
  {
    no: 19,
    nama: "Pokok Kenerak",
    saintifik: "Goniothalamus umbrosus",
    img: "img/h19.jpg",
    kegunaan: "Rawatan penyakit barah tulang.",
    kaedah: "Ambil mana-mana bahagian pokok ini (kayu, kulit kayu, daun atau akar). Bacakan doa pada air dan bahan, kemudian rebus. Sebaik-baiknya gunakan periuk tanah. Rebus sehingga air susut suku periuk. Minum air rebusan yang telah suam pada waktu pagi dan petang."
  },
  {
    no: 20,
    nama: "Kayu Sepang",
    saintifik: "Caesalpinia sappan / Sappan wood",
    img: "img/h20.jpg",
    kegunaan: "Rawatan penyakit kayap, khususnya kayap yang telah bercantum (mengelilingi badan) dan telah masuk ke dalam badan.",
    kaedah: "Bacakan doa pada kayu ini dan air. Kikis kayu menggunakan pisau halus atau gergaji, kemudian sapu serbuknya pada tempat kayap yang telah bercantum. Rendam kayu dalam air yang telah didoakan dan minum."
  },
  {
    no: 21,
    nama: "Pokok Pekang",
    saintifik: "Suliak daga / Canthium horridum",
    img: "img/h21.jpg",
    kegunaan: "Rawatan penyakit migrain.",
    kaedah: "Pokok ini menjalar dan mempunyai lendir pada batangnya. Ambil lendir itu dan sapukan pada kepala pesakit. Daunnya pula dipecah-pecahkan, campur sedikit air dan jadikan jaram: tuang atau basahkan pada kepala. Boleh juga digunakan untuk mandi."
  },
  {
    no: 22,
    nama: "Buah Limau Nipis",
    saintifik: "Citrus aurantifolia",
    img: "img/h22.jpg",
    kegunaan: "Rawatan penyakit gout.",
    kaedah: "Campurkan air perahan buah ini dengan kapur sirih, kemudian sapu pada tempat yang kena gout. Setelah kapur kering, sapu madu lebah di atasnya. Bacakan doa pada air, basahkan kain tuala dengan air tersebut, dan balut tempat yang disapu. Lakukan sebelum tidur setiap malam selama seminggu."
  },
  {
    no: 23,
    nama: "Senduduk Putih",
    saintifik: "Melastoma malabathricum",
    img: "img/h23.jpg",
    kegunaan: "Rawatan penyakit resdung.",
    kaedah: "Ketika diserang resdung (contohnya hidung berair), ambil sekuntum bunga ini, bersihkan dengan air, lipat atau gulung sehingga kecil, kemudian masukkan ke dalam hidung. Selain bunga, akar pokok ini juga boleh digunakan: asahkan pada belakang pasu untuk mendapatkan airnya. Sapu air itu di bahagian luar hidung dan titiskan sedikit ke dalam lubang hidung."
  },
  {
    no: 24,
    nama: "Bunga Betik Jantan",
    saintifik: "",
    img: "img/h24.jpg",
    kegunaan: "Rawatan penyakit gastrik.",
    kaedah: "Sediakan air dan ambil lima jambak bunga ini yang segar. Bacakan doa pada air dan bunga, kemudian rebus sehingga mendidih selama seminit. Boleh ditambah sedikit garam besar selepas air mendidih. Minum air rebusan semasa suam pada waktu pagi sebelum sarapan, sebelum makan tengah hari dan sebelum makan malam. Amalkan selama lima hari berturut-turut."
  },
  {
    no: 25,
    nama: "Daun Mamu",
    saintifik: "Azadirachta indica",
    img: "img/h25.jpg",
    kegunaan: "Untuk menghilangkan gatal-gatal dan lenguh-lenguh pada badan ketika demam campak, terutama bagi kanak-kanak atau orang dewasa yang masih di peringkat awal campak.",
    kaedah: "Letakkan daun ini pada tempat tidur pesakit, iaitu di bawah tilam dan di bawah bantal. Bagi kanak-kanak yang tidur dalam buaian, letakkan di bawah kain lapik. Apabila biji atau ruam campak kelihatan, sapu daun ini pada seluruh badan. Daun ini juga boleh dimasukkan ke dalam baldi dan diramas bersama air untuk mandian pesakit."
  },
  {
    no: 26,
    nama: "Akar Jejawi",
    saintifik: "Genus Ficus / Subgenus urostigma",
    img: "img/h26.jpg",
    kegunaan: "Rawatan penyakit mandul.",
    kaedah: "Ambil dua batang akar pokok ini yang berbelit seperti pintalan tali: satu untuk suami dan satu untuk isteri. Panjangnya mengikut ketinggian suami dan isteri masing-masing. Sediakan air zamzam atau air hujan malam Jumaat dan doakan. Minum setiap malam sebelum tidur. Letakkan akar yang telah didoakan di bawah tempat tidur: akar sepanjang tinggi suami di bawah tempat tidur isteri, dan akar setinggi isteri di bawah tempat tidur suami."
  },
  {
    no: 27,
    nama: "Batang Pokok Saderi",
    saintifik: "Celery / Apium graveolens",
    img: "img/h27.jpg",
    kegunaan: "Untuk mengurangkan paras kolesterol tidak baik (Low Density Lipoprotein) yang berlebihan di dalam darah.",
    kaedah: "Ambil 3 atau 5 batang herba ini yang sederhana besar. Potong kecil-kecil dan masukkan ke dalam alat pengisar bersama air yang telah didoakan. Kisar sehingga hancur dan jadikan jus. Minum selepas makan tengah hari dan pada waktu malam."
  },
  {
    no: 28,
    nama: "Buah Delima",
    saintifik: "Punica granatum",
    img: "img/h28.jpg",
    kegunaan: "Rawatan penyakit barah tulang.",
    kaedah: "Ambil kulit dan pangsa buah ini sekurang-kurangnya tiga biji, satu genggam daun inai dan ibu kunyit sebesar ibu jari kaki, kemudian kisar sehingga hancur. Masukkan ke dalam mangkuk putih yang tidak bercorak atau bertulisan. Bancuh dengan air, rumput sambau dan kapur; kacau menggunakan akar rumput sambau sambil membaca doa. Sapu bancuhan pada kawasan kulit di tempat tulang yang sakit. Ulang selama tiga hari dengan rumput sambau dan kapur yang sama; selepas tiga hari, bancuh bahan baru."
  },
  {
    no: 29,
    nama: "Daun Inai",
    saintifik: "Lawsonia inermis",
    img: "img/h29.jpg",
    kegunaan: "Rawatan penyakit barah tulang.",
    kaedah: "Kaedahnya sama seperti rawatan barah tulang No. 28: ambil daun ini, kulit dan pangsa buah delima, ibu kunyit, air, rumput sambau dan kapur. Kisar dan bancuh, kemudian sapu pada kawasan tulang yang sakit. Ulang selama tiga hari dengan bahan baru."
  },
  {
    no: 30,
    nama: "Ibu Kunyit",
    saintifik: "Curcuma longa / Curcuma domestica",
    img: "img/h30.jpg",
    kegunaan: "Rawatan penyakit barah tulang.",
    kaedah: "Kaedahnya sama seperti rawatan barah tulang No. 28: ambil herba ini, kulit dan pangsa buah delima, segenggam daun inai, air, rumput sambau dan kapur. Kisar dan bancuh, kemudian sapu pada kawasan tulang yang sakit. Ulang selama tiga hari dengan bahan baru."
  },
  {
    no: 31,
    nama: "Bedak Sejuk Asli",
    saintifik: "",
    img: "img/h31.jpg",
    kegunaan: "Rawatan penyakit barah, barah tulang dan kayap.",
    kaedah: "Gunakan seperti kaedah rawatan barah tulang No. 28: bancuh herba ini dengan air, rumput sambau dan kapur, kemudian sapu pada bahagian yang sakit. Ulang selama tiga hari."
  },
  {
    no: 32,
    nama: "Akar Pokok Mengkuang",
    saintifik: "Pandanus odoratissimus",
    img: "img/h32.jpg",
    kegunaan: "Rawatan penyakit bah pinggang.",
    kaedah: "Ambil akar yang keluar pada batang menjalar dan akar di dalam tanah. Potong kecil-kecil, kemudian kisar dengan alat pengisar. Tapis larutan ke dalam gelas dan biarkan mendap selama 15 minit. Asingkan cecair jernih dan hampas. Minum cecair jernih; lumur atau sapu hampas pada bahagian hadapan dan belakang pinggang. Ikat dengan kain pembalut supaya hampas tidak jatuh."
  },
  {
    no: 33,
    nama: "Daun Kacang Botol",
    saintifik: "P. tetragonolobus",
    img: "img/h33.jpg",
    kegunaan: "Rawatan penyakit sawan tarik.",
    kaedah: "Ambil 15 hingga 21 helai daun ini, susun dan genggam dengan tangan kiri. Bacakan doa rawatan sawan tarik pada air dan daun. Sapu air yang telah didoakan pada badan pesakit sambil mengurut bahagian-bahagian tertentu. Campurkan daun ini dalam air yang didoakan untuk mandian pesakit. Mandikan pesakit beberapa hari sebelum waktu Maghrib."
  }
];
