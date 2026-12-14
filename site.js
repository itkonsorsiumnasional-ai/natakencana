/* ============================================================
   PENGATURAN BERSAMA NATAKENCANA
   Ubah di sini sekali, semua halaman ikut berubah.
   PENTING: ganti dulu nomor WhatsApp, email, dan alamat di bawah.
   ============================================================ */
const SITE = {
  name: "Natakencana",
  fullName: "Natakencana Tours & Transport",
  tagline: "Tours & Transport",
  waNumber: "6281385243263",          // GANTI: format 62..., tanpa tanda + atau 0 di depan
  waDisplay: "0813-8524-3263",        // GANTI: nomor yang tampil di website
  email: "info.natakencanaofficial@gmail.com",                           // isi jika ada, kosong = tidak ditampilkan
  instagram: "natakencana_official",                       // isi username tanpa @, kosong = tidak ditampilkan
  tiktok: "natakencana_official",                          // isi username tanpa @, kosong = tidak ditampilkan
  facebook: "https://web.facebook.com/natakencanatours?locale=id_ID",
  threads: "natakencana_official",                       // username Threads (biasanya sama dengan Instagram), kosong = tidak ditampilkan
  website: "www.natakencana.com",                         // contoh: "www.natakencana.com", kosong = tidak ditampilkan
  address: "",                         // isi alamat kantor, kosong = tidak ditampilkan
  hours: "Senin sampai Sabtu, 09.00 sampai 17.00",
  pixelId: ""                          // isi ID Meta Pixel milik Natakencana jika ada
};

/* ============================================================
   <!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '826364927185561');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=826364927185561&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
   ============================================================ */
(function(){
  if (!SITE.pixelId) return;
  if (document.documentElement.hasAttribute("data-no-track")) return;  // panel admin tidak dilacak
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', SITE.pixelId);
  fbq('track', 'PageView');
})();

/* ============================================================
   ITINERARY (teks persis seperti di brosur PDF, tidak diringkas)
   Format hari: [judul hari, isi, hotel]
   ============================================================ */
const H_D1 = "DAY 1 : KUALA LUMPUR (No Meal)";
const H_D2 = "DAY 2 : KUALA LUMPUR - GENTING HIGHLAND - PUTRAJAYA - JOHOR BAHRU (B,L,D)";
const H_D3 = "DAY 3 : JOHOR BAHRU - SINGAPORE CITY TOUR - MELAKA (B,L,D)";

const T_D1 = "Meeting Point bandara KLIA, Peserta berangkat dari masing-masing kota sesuai jadwal penerbangan dan bersiap menuju Kuala Lumpur, tiba di Kuala Lumpur peserta akan di jemput dengan Local guide malaysia dan diantarkan ke hotel di Kuala Lumpur untuk beristirahat (makan siang dan makan malam dilakukan sendiri oleh tamu di sekitar hotel), Acara bebas.";

const T_D2_SINGLE = "Selesai makan pagi, perjalanan dilanjutkan menuju Genting Highland (photo stop) yang merupakan pusat hiburan keluarga dan arena bermain kasino dengan menggunakan Cable Car (free), makan siang dilokal restoran, mengunjungi Batu Cave Temple (photo stop) yang merupakan kuil India terbesar di Malaysia, berbelanja Makanan Lokal Produk Malaysia, lalu mengunjungi Istana Negara (photo stop) yang merupakan tempat kediaman yang dipertuan agung, menuju KLCC Petronas Twin Tower (photo Stop), mengunjungi Chocolate Factory, perjalanan dilanjutkan menuju Putrajaya (photo stop), Putrajaya adalah merupakan pusat pemerintahan Malaysia, lanjut Makan malam di lokal restoran, lanjut menuju Johor Bahru, check in hotel di Johor Bahru, Istirahat & Acara Bebas.";
const T_D2_7D6N = "Selesai makan pagi, perjalanan dilanjutkan menuju Genting Highland (photo stop) yang merupakan pusat hiburan keluarga dan arena bermain kasino dengan menggunakan Cable Car (free), makan siang dilokal restoran, mengunjungi Batu Cave Temple (photo stop) yang merupakan kuil India terbesar di Malaysia,, berbelanja Makanan Lokal Produk Malaysia, lalu mengunjungi Istana Negara (photo stop) yang merupakan tempat kediaman yang dipertuan agung, menuju KLCC Petronas Twin Tower (photo Stop), mengunjungi Chocolate Factory, perjalanan dilanjutkan menuju Putrajaya (photo stop), Putrajaya adalah merupakan pusat pemerintahan Malaysia, lanjut Makan malam di lokal restoran, lanjut menuju Johor Bahru, check in hotel di Johor Bahru, Istirahat & Acara Bebas.";
const T_D2_8D7N = "Selesai makan pagi, perjalanan dilanjutkan menuju Genting Highland (photo stop) yang merupakan pusat hiburan keluarga dan arena bermain kasino dengan menggunakan Cable Car (free), makan siang dilokal restoran, mengunjungi Batu Cave Temple (photo stop) yang merupakan kuil India terbesar di Malaysia,, berbelanja Makanan Lokal Produk Malaysia, lalu mengunjungi IstanaNegara (photo stop) yang merupakan tempat kediaman yang dipertuan agung, menuju KLCC Petronas Twin Tower (photo Stop), mengunjungi Chocolate Factory, perjalanan dilanjutkan menuju Putrajaya (photo stop), Putrajaya adalah merupakan pusat pemerintahan Malaysia, lanjut Makan malam di lokal restoran, lanjut menuju Johor Bahru, check in hotel di Johor Bahru, Istirahat & Acara Bebas.";

const T_D3_A = "Setelah makan pagi melanjutkan perjalanan ke Singapore menyebrang ke perbatasan, Tiba Singapore, mengunjugi Jewels Airport Changi (photo stop), Lanjut mengunjungi Merlion Park (photo stop), Makan Siang dilokal restoran, dilanjutkan menuju Sentosa Island, UniversalStudio (photo Stop), lalu berbelanja di Singapore souvenir center, photo stop di Gardens By The Bay, Orchard Road, menuju Imigrasi keluardari singapore dan selanjutnya menuju Melaka, makan malam dilokal restoran, Tiba di Melaka, check in hotel, Istirahat & Acara Bebas.";
const T_D3_4D3N = "Setelah makan pagi melanjutkan perjalanan ke Singapore menyebrang ke perbatasan, Tiba Singapore, langsung menuju Singapore Jewel Changi Airport (photo stop), lalu mengunjungi Merlion Park (photo stop), Makan Siang dilokal restoran, Lanjut Tour menuju Sentosa Island, Universal Studio (photo Stop), lalu berbelanja di Singapore souvenir center ,Photo Stop Gardens By The Bay, lanjut Orchard Road, perjalanan dilanjutkan menuju Border keluar dari singapore dan selanjutnya menuju Melaka, makan malam dilokal restoran, Tiba di Melaka, check in hotel, Istirahat & Acara Bebas.";
const T_D3_5D4N = "Setelah makan pagi melanjutkan perjalanan ke Singapore menyebrang ke perbatasan, Tiba Singapore, langsung menuju Singapore Jewel Changi Airport (photo stop), lalu mengunjungi Merlion Park (photo stop), Makan Siang dilokal restoran, Lanjut Tour menuju Sentosa Island, Universal Studio (photo Stop), lalu berbelanja di Singapore souvenir center , Photo Stop Gardens By The Bay, lanjut Orchard Road, perjalanan dilanjutkan menuju Border keluar dari singapore dan selanjutnya menuju Melaka, makan malam dilokal restoran, Tiba di Melaka, check in hotel, Istirahat & Acara Bebas.";

const T_MELAKA_KL = "Setelah makan pagi , Tour Melaka (photo stop) mengunjungi Gedung Merah Melaka, Benteng Portugis, Jonker Street, dll. Lanjut perjalanan ke Kuala Lumpur, makan siang dilokal restoran, check in hotel, Istirahat & Acara Bebas.";
const T_PATTAYA = "Sarapan di Hotel, Check out from hotel, berkunjung ke Honey Bee farm, Great and Grand Sweet Destination, Bus tour to The Valley of Dinosaurs (Dinosaurs Park), Nongnooch Village (Include Thai Culture and Elephant Show) makan siang prasmanan di Nongnooch Village, Laser Buddha Hill, Erawadee Herb Shop, Pattaya Beach at Hard Rock Cafe, optional cabaret show, makan malam di Local restaurant, Check in hotel di Pattaya.";

const IT_7D6N = [
  [H_D1, T_D1, "Alamis Hotel / setaraf*3 Kuala Lumpur"],
  [H_D2, T_D2_7D6N, "Millesime Hotel / setaraf*3 Johor Bahru"],
  [H_D3, T_D3_A, "Balik Pulau Hotel / setaraf *3 Melaka"],
  ["DAY 4 : MELAKA - DANNOK (THAILAND) (B,L,D)", "Setelah makan pagi , Tour Melaka (photo stop) mengunjungi Gedung Merah Melaka, Benteng Portugis, Jonker Street,dll. lalu perjalanan dilanjutkan menuju Dannok (Thailand), makan siang & makan malam dilokal restoran, Tiba di Dannok, check in hotel, Istirahat & Acara Bebas.", "M Hotel/ setaraf *3 Dannok Thailand"],
  ["DAY 5 : HATYAI CITY TOUR (THAILAND) (B,L)", "Selesai makan pagi, lalu mengunjungi Erawadee Thai Herbal Shop, lanjut belanja oleh” di Toko Kaos Kaysorn, belanja Lokal Produk di Nora Plaza (Barang Kulit khas Thailand), Makan siang dilokal restoran, lanjut menuju Sleeping Buddha (Wat Phranon Laem Pho), mengunjungi Samila Beach, Mermaid Statue, menuju HATYAI FLOATING MARKET (buka khusus weekend) untuk makan malam masing2, lalu Check in hotel,istirahat & acara bebas.", "ATK Garden Hotel/ setaraf *3 Hatyai Thailand"],
  ["DAY 6 : HATYAI - KUALA LUMPUR (B,L,D)", "Setelah makan pagi, perjalanan menuju Kuala Lumpur , makan siang dilokal restoran, lanjut perjalanan menuju Kuala Lumpur, makan malam dilokal restoran, Check in Hotel, Acara bebas.", "Alamis Hotel / setaraf*3 Kuala Lumpur"],
  ["DAY 7 : TRANSFER OUT (B)", "Free time sambil menunggu schedule keberangkatan ke masing-masing kota peserta dan selanjutnya diantarkan menuju KLIA. Acara Tour Selesai.", ""]
];

const IT_4D3N = [
  [H_D1, T_D1, "Alamis Hotel / setaraf *3 Kuala Lumpur"],
  [H_D2, T_D2_SINGLE, "Millesime Hotel / setaraf *3 Johor Bahru"],
  [H_D3, T_D3_4D3N, "Balik Pulau Hotel / setaraf *3 Melaka"],
  ["DAY 4 : MELAKA - TRANSFER OUT (B,L)", "Setelah makan pagi , Tour Melaka (photo stop) mengunjungi Gedung Merah Melaka, Benteng Portugis, Jonker Street, dll. Lanjut perjalanan ke Kuala Lumpur, makan siang dilokal restoran dan selanjutnya diantarkan menuju KLIA. Acara Tour Selesai.", ""]
];

const IT_5D4N = [
  [H_D1, T_D1, "Alamis Hotel / setaraf *3 Kuala Lumpur"],
  [H_D2, T_D2_SINGLE, "Millesime Hotel / setaraf *3 Johor Bahru"],
  [H_D3, T_D3_5D4N, "Balik Pulau Hotel / setaraf *3 Melaka"],
  ["DAY 4 : MELAKA - KUALA LUMPUR (B,L)", T_MELAKA_KL, "Alamis Hotel / setaraf *3 Kuala Lumpur"],
  ["DAY 5 : TRANSFER OUT (B)", "Free time sambil menunggu schedule keberangkatan ke masing-masing kota peserta. Acara Tour Selesai.", ""]
];

const IT_8D7N = [
  [H_D1, T_D1, "Kingston 20 Hotel / setaraf *3 Kuala Lumpur"],
  [H_D2, T_D2_8D7N, "Millesime Hotel / setaraf*3 Johor Bahru"],
  [H_D3, T_D3_A, "Kingston 17 Hotel/ setaraf *3Melaka"],
  ["DAY 4 : MELAKA –KUALA LUMPUR (B,L)", T_MELAKA_KL, "Kingston 05 Hotel / setaraf *3 Kuala Lumpur"],
  ["DAY 5 : KUALA LUMPUR - BANGKOK(THAILAND) (B)", "Selesai makan pagi, lalu sampai waktunya di antarkan ke bandara untuk penerbangan menuju Bangkok, Tiba di Bangkok peserta akan di jemput oleh Guide, lalu Check in hotel,istirahat & acara bebas.", "Thomson Hotel / setaraf *3 Bangkok (Thailand)"],
  ["DAY 6 : BANGKOK - PATTAYA (B,L,D)", T_PATTAYA, "The Season Hotel / setaraf *3 Pattaya (Thailand)"],
  ["DAY 7 : PATTAYA - BANGKOK (B/LUNCH COUPON)", "Setelah sarapan di hotel, check out dari hotel, Kembali ke Bangkok, Gems Gallery Museum of The Stone with Train Ride, back Bangkok, Dried Food local Product Center, Platinum Fashion Mall, Lunch at Platinum Mall by Coupon THB150/pax, Wat Arun (Kuil Fajar), wisata Chaophraya River dengan perahu wisata ke Icon Siam Mall & Sook Siam Floating Market in The Mall, makan malam dengan biaya sendiri di Asia Tique the Riverfront Night Market, lalu check in hotel di Bangkok.", "Thomson Hotel / setaraf *3 Bangkok (Thailand)"],
  ["DAY 8 : DEPARTURES (BREAKFAST)", "Setelah sarapa di Hotel, menunggu penjemputan ke Bandara.", ""]
];

const IT_BP = [
  ["DAY 1 : ARR - BANGKOK (NO MEALS)", "Penjemputan di Bandara, lalu check in hotel, bermalam at Bangkok.", ""],
  ["DAY 2 : BANGKOK - PATTAYA (BREAKFAST/LUNCH/DINNER)", T_PATTAYA, ""],
  ["DAY 3 : PATTAYA - BANGKOK (BREAKFAST/LUNCH COUPON)", "Setelah sarapan di hotel, check out dari hotel, Kembali ke Bangkok, Gems Gallery Museum of The Stone with Train Ride, back Bangkok, Dried Food local Product Center, Platinum Fashion Mall, Lunch at Platinum Mall by Coupon THB150/pax, Wat Arun (Kuil Fajar), wisata Chaophraya River dengan perahu wisata ke Icon Siam Mall & Sook Siam Floating Market in The Mall, an malam dengan biaya sendiri di Asia Tique the Riverfront Night Market, lalu check in hotel di Bangkok.", ""],
  ["DAY 4 : DEPARTURES (BREAKFAST)", "Setelah sarapa di Hotel, menunggu penjemputan ke Bandara.", ""]
];

const IT_DAMNOEN = [
  ["DAY 1 : ARR - BANGKOK (NO MEALS)", "Penjemputan dari airport, Transfer untuk check in hotel, bermalam di Bangkok.", ""],
  ["DAY 2 : BANGKOK - DAMNOEN (BREAKFAST/LUNCH/DINNER CRUISE)", "Makan pagi di Hotel, pengantaran ke Damnoen Saduak Floating Market (include Boat Canal Tour sekitar 45-60 Menit), Meaklong Railway Market, Makan siang di Local Restaurant, Kembali ke Bangkok, Erawadee Herb Shop, Icon Siam & Sook Siam Floating Market di mall, including Chaophraya Dinner Cruise, Kembali ke hotel.", ""],
  ["DAY 3 : BANGKOK CITY TOUR (BREAKFAST/LUNCH COUPON/DINNER)", "Makan Pagi di Hotel, Gems Gallery Museum, Chaophraya River sightseeing with tourist boat, Wat Arun (Istana Kerajaan pertama di Bangkok), Wat Pak Nam (Patung Buddha Terbesar di Bangkok) additional boat activity Untuk pengambilan dokumentasi Foto sebesar THB300/pax, Khlong Bang Luang Baan Silapin (Floating Market Kuno), Lunch at local restaurant, Dried Food, Honey Bee Farm, Platinum Fashion Mall, Makan Malam di Local Restaurant, Free Calypso Cabaret Show di Asiatique the Riverfront Night Market, Kembali ke Hotel.", ""],
  ["DAY 4 : DEPARTURES (BREAKFAST)", "Setelah makan pagi di Hotel, Acara bebas sampai pengantaran ke airport.", ""]
];

/* ============================================================
   FASILITAS, BIAYA, DAN SYARAT
   Sumber: brosur itinerary dan dokumen Syarat dan Ketentuan
   Konsorsium Nasional (update 2 dan 5 November 2026).
   ============================================================ */
const INC_MY = n => ["Tiket pesawat pulang pergi", "Bus pariwisata AC", n + " hotel bintang 3 setaraf, sekamar berdua/bertiga (twin/triple)", "Makan pagi, siang, dan malam sesuai jadwal", "Tiket masuk wisata yang tercantum", "Pemandu wisata yang ramah dan berpengalaman"];
const EXC_MY = (tip, ins) => ["Bagasi pesawat pulang pergi", "Optional tour", "Single supplement (jika ingin 1 kamar sendiri)", "Tipping pemandu wisata dan driver Rp " + tip + "/orang", ins, "Makan dan minum di luar program", "Biaya pengeluaran pribadi selama tour"];
const INS_COVID = "Asuransi perjalanan cover Covid-19 Rp 170.000/orang (opsional)";

// Pembayaran: besaran DP dikonfirmasi lewat WhatsApp. Isi angka DP di sini kalau sudah ditentukan.
const PAY_NTK = [
  "Pelunasan 20 hari (low season) atau 25 hari (peak season) sebelum tanggal keberangkatan"
];

const TERMS_BASE = [
  "Nama yang didaftarkan harus sesuai paspor. Paspor wajib berlaku minimal 7 bulan saat berangkat, dan salinan paspor dikirim saat pendaftaran.",
  "Wajib vaksin booster.",
  "Pesawat AirAsia atau setaraf. Bagasi kabin 7 kg, koper maksimal ukuran 20 inci.",
  "Jadwal keberangkatan ditentukan oleh Konsorsium Nasional. Grup WhatsApp keberangkatan dibuat H-4, dan tersedia tim handling khusus untuk keberangkatan dari Jakarta.",
  "Wajib mengunjungi dan masuk toko program pemerintah.",
  "Peserta harus sehat jasmani dan rohani. Peserta yang sedang hamil wajib membawa surat keterangan dokter.",
  "Petugas imigrasi berhak menolak atau tidak mengizinkan peserta melakukan perjalanan. Seluruh biaya akibat penolakan menjadi tanggung jawab peserta. Jika visa ditolak, tidak ada pengembalian biaya visa, asuransi, DP, dan biaya lain yang sudah dibayarkan ke maskapai, hotel, dan mitra.",
  "Keterlambatan, perubahan jadwal, dan pembatalan oleh maskapai mengikuti kebijakan maskapai. Biaya reschedule akibat force majeure, bandara tutup, atau penyakit menjadi tanggungan peserta.",
  "Konsorsium Nasional tidak bertanggung jawab atas transportasi penghubung dari dan ke bandara. Untuk transportasi penghubung dari atau ke Jakarta, disarankan membeli tiket yang bisa refund penuh atau dipindah tanggal.",
  "Jika peserta batal sebelum 30 hari keberangkatan, DP hangus. Jika sudah masuk 30 hari sebelum keberangkatan, wajib pelunasan.",
  "Seluruh pembayaran, baik DP maupun pelunasan, tidak dapat dikembalikan dengan alasan apa pun, termasuk meninggal dunia dan kecelakaan medis. Pembayaran tidak dapat dipindahtangankan atau dipindah jadwal. Paket harga promo tidak bisa cancel maupun refund.",
  "Pengaturan kamar mempertimbangkan jenis kelamin dan hubungan keluarga. Jika jumlah akhir ganjil, peserta sekamar bertiga (triple room).",
  "Itinerary dapat berubah tanpa pemberitahuan terlebih dahulu mengikuti kondisi lapangan, cuaca, atau force majeure demi keamanan rombongan. Harga dapat berubah sebelum ada transaksi.",
  "Tour leader berhak meminta peserta keluar dari rombongan jika membuat kerusuhan atau dianggap merugikan negara yang dikunjungi, tanpa pengembalian biaya.",
  "Alur pendaftaran: pilih periode keberangkatan, pilih kota berangkat, kirim paspor, terima invoice, bayar DP atau pelunasan, terima tiket pesawat, masuk grup WhatsApp H-4, lalu terima itinerary final.",
  "Dengan membayar DP atau pelunasan, peserta dianggap sudah membaca dan menyetujui seluruh syarat dan ketentuan."
];
const TERMS_MY = [
  "Tour gabungan dengan peserta lain dalam satu kendaraan. Peserta berangkat dan check in mandiri, lalu bertemu tim Konsorsium di Bandara KLIA, Kuala Lumpur.",
  "Pendaftar 1 orang bersedia digabung dengan tamu lain berjenis kelamin sama, sekamar maksimal 3 orang."
].concat(TERMS_BASE);
const TERMS_8D = [
  "Tour gabungan dengan peserta lain dalam satu kendaraan. Peserta berangkat dan check in mandiri, lalu bertemu tim Konsorsium di Bandara KLIA (Kuala Lumpur) dan Bandara BKK (Bangkok).",
  "Makanan sesuai itinerary (tanpa babi dan lard)."
].concat(TERMS_BASE);
const TERMS_TH = [
  "Tour SIC (Seat in Coach), yaitu tour gabungan, minimal 2 orang. Peserta berangkat dan check in mandiri, lalu bertemu tim Konsorsium atau local guide di Bandara Don Mueang atau Suvarnabhumi, Bangkok.",
  "Nama yang didaftarkan harus sesuai paspor. Paspor wajib berlaku minimal 8 bulan saat berangkat, dan peserta wajib mengirim paspor serta sertifikat vaksin booster.",
  "Makanan sesuai program (tanpa babi dan lard). Wajib mengunjungi dan masuk toko program pemerintah.",
  "Tiket pesawat pulang pergi dikirim 20 hari sebelum keberangkatan. Kontak local guide melalui WhatsApp H-2, dan itinerary final dikirim 2 hari sebelum keberangkatan.",
  "Peserta harus sehat jasmani dan rohani.",
  "Petugas imigrasi berhak menolak atau tidak mengizinkan peserta melakukan perjalanan. Seluruh biaya akibat penolakan menjadi tanggung jawab peserta.",
  "Konsorsium tidak bertanggung jawab atas transportasi penghubung dari dan ke bandara. Untuk transportasi dari atau ke Jakarta, disarankan membeli tiket yang bisa refund penuh atau dipindah tanggal.",
  "Pembatalan atau pergantian peserta tidak diperkenankan. Jika peserta batal sebelum 30 hari keberangkatan, DP hangus. Jika sudah masuk 30 hari sebelum keberangkatan, wajib pelunasan.",
  "Seluruh pembayaran, baik DP maupun pelunasan, tidak dapat dikembalikan dengan alasan apa pun, termasuk meninggal dunia dan kecelakaan medis.",
  "Dalam keadaan force majeure (cuaca, bencana alam, kerusuhan, keterlambatan atau pembatalan maskapai, kehilangan koper, dan lainnya), susunan dan jadwal perjalanan dapat berubah tanpa pemberitahuan. Biaya layanan yang tidak terpakai tidak dikembalikan.",
  "Harga tidak berlaku untuk periode high season. Itinerary dapat berubah tanpa pemberitahuan terlebih dahulu.",
  "Alur pendaftaran: pilih periode keberangkatan, pilih bandara kedatangan di Bangkok, kirim paspor dan sertifikat vaksin booster, terima invoice, bayar DP atau pelunasan, terima tiket pesawat, hubungi local guide, lalu terima itinerary final.",
  "Dengan membayar DP atau pelunasan, peserta dianggap sudah membaca dan menyetujui seluruh syarat dan ketentuan."
];
const EXC_TH = ["Bagasi pesawat pulang pergi", "Tips driver dan guide Rp 380.000/orang (dibayar saat pelunasan)", "Asuransi perjalanan", "Biaya pribadi (obat-obatan, laundry, minibar, telepon, layanan kamar, dan lainnya)", "Optional tour"];
const COSTS_TH = ["Besaran DP paket tour (Land Tour + tiket pesawat) dikonfirmasi lewat WhatsApp. Pelunasan 20 hari sebelum tanggal keberangkatan.", "Pembelian Land Tour Only langsung pelunasan.", "Tips driver dan guide Rp 380.000/orang dibayarkan saat pelunasan."];

/* ============================================================
   JADWAL KEBERANGKATAN
   Tanggal yang sudah lewat otomatis disembunyikan di halaman detail.
   Tanda * = periode high season.
   ============================================================ */
const isoOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseISO = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const departureDates = p => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return (p.departures || [])
    .map(s => ({ date: parseISO(s.replace("*", "")), peak: s.endsWith("*") }))
    .filter(x => x.date >= today)
    .sort((a, b) => a.date - b.date);
};
const sched = obj => Object.entries(obj).flatMap(([ym, list]) =>
  list.trim().split(/\s+/).map(t => `${ym}-${t.replace("*", "").padStart(2, "0")}${t.endsWith("*") ? "*" : ""}`));

const SCH_7D6N = {
  "2026-10":"7 14 21 28", "2026-11":"4 11 18 25", "2026-12":"2 9 16* 23* 24* 27* 28* 29* 30*",
  "2027-01":"6 13 20 27", "2027-02":"1", "2027-03":"6* 7* 8* 9* 10* 11* 12* 17* 24 31",
  "2027-04":"7 14 21 28", "2027-05":"5 12 19 26", "2027-06":"2 9 16 23* 24* 25* 30*",
  "2027-07":"1* 2* 3* 7 14 21 28", "2027-08":"4 11 18 25", "2027-09":"1 8 15 22 29",
  "2027-10":"6 13 20 27", "2027-11":"3 10 17 24", "2027-12":"1 8 15 22* 23* 24* 27* 28* 29* 30* 31*"
};
// Dipakai paket 8D7N, 4D3N, dan 5D4N (tanggal berangkatnya sama di flyer)
const SCH_STD = {
  "2026-10":"7 14 21 28", "2026-11":"4 11 18 25", "2026-12":"2 9 16* 23* 24* 27* 31*",
  "2027-01":"6 13 20 27", "2027-03":"6* 7* 8* 9* 10* 11* 12* 17 24 31",
  "2027-04":"7 14 21 28", "2027-05":"5 19 26", "2027-06":"9 16 23* 24* 25* 30*",
  "2027-07":"1* 2* 3* 7 14 21 28", "2027-08":"4 11 18 25", "2027-09":"1 8 15 22 29",
  "2027-10":"6 13 20 27", "2027-11":"3 10 17 24", "2027-12":"1 8 15 22* 23* 24* 27* 28* 29* 30* 31*"
};

/* ============================================================
   DATA PAKET BAWAAN
   (paket tambahan, ubahan, dan yang disembunyikan lewat panel admin
    disimpan di admin-data.js, lihat bagian berikutnya)
   price: angka rupiah tanpa titik, atau null untuk "Hubungi kami"
   TODO: isi price tiap paket kalau harga Natakencana sudah ada.
   slug : nama unik untuk alamat detail (huruf kecil, pakai strip)
   ============================================================ */
const BUILTIN_PACKAGES = [
  { slug:"3-negara-7d6n", origin:"all", name:"Explore 3 Negara Asia 7D6N", dest:"Malaysia Singapore Thailand", type:"3 Negara", days:7, nights:6, flags:["my","sg","th"], color:"#4a0e5c,#a62aa3", price:null, tag:"", image:"",
    items:["Malaysia, Singapore, Thailand (Hatyai)","Jadwal Okt 2026 sampai Des 2027","Bisa berangkat dari seluruh kota di Indonesia"],
    schedule:["Keberangkatan mingguan, umumnya setiap Rabu. Di periode high season ada tambahan tanggal","Periode Okt 2026 sampai Des 2027","Bisa berangkat dari seluruh kota/airport di Indonesia","Meeting point: Bandara KLIA, Kuala Lumpur"],
    departures: sched(SCH_7D6N),
    bonus:["Free cable car Genting Highland","Bisa daftar 1 orang tanpa biaya tambahan"],
    itinerary: IT_7D6N,
    included: INC_MY("6 malam").map((x,i) => i===2 ? "6 malam hotel bintang 3/4 setaraf, sekamar berdua/bertiga (twin/triple)" : x),
    excluded: EXC_MY("650.000", INS_COVID),
    costs: ["Besaran DP dikonfirmasi lewat WhatsApp", "Single supplement: Rp 1.950.000 (low season) / Rp 2.750.000 (peak season)"].concat(PAY_NTK),
    terms: TERMS_MY },

  { slug:"3-negara-bangkok-pattaya-8d7n", origin:"all", name:"Tour 3 Negara Asia 8D7N Bangkok Pattaya", dest:"Malaysia Singapore Thailand", type:"3 Negara", days:8, nights:7, flags:["my","sg","th"], color:"#7a0f78,#f5b21b", price:null, tag:"", image:"",
    items:["Malaysia, Singapore, Bangkok, Pattaya","Jadwal Okt 2026 sampai Des 2027","Itinerari 8 hari lengkap"],
    schedule:["Keberangkatan mingguan, umumnya setiap Rabu. Di periode high season ada tambahan tanggal","Periode Okt 2026 sampai Des 2027","Bisa berangkat dari kota lainnya","Meeting point: Bandara KLIA (Kuala Lumpur) dan Bandara BKK (Bangkok)"],
    departures: sched(SCH_STD),
    bonus:["Free cable car Genting Highland"],
    itinerary: IT_8D7N,
    included: INC_MY("7 malam"),
    excluded: EXC_MY("700.000", "Asuransi perjalanan"),
    costs: ["Single supplement: Rp 3.000.000 (low season) / Rp 4.000.000 (peak season)", "Besaran DP dikonfirmasi lewat WhatsApp"].concat(PAY_NTK),
    terms: TERMS_8D },

  { slug:"2-negara-4d3n", origin:"all", name:"Tour 2 Negara Malaysia Singapore 4D3N", dest:"Malaysia Singapore", type:"2 Negara", days:4, nights:3, flags:["my","sg"], color:"#3d0a4a,#8e2a8c", price:null, tag:"", image:"",
    items:["Malaysia dan Singapore","Jadwal Okt 2026 sampai Des 2027","Cocok untuk liburan singkat"],
    schedule:["Keberangkatan mingguan, umumnya setiap Rabu. Di periode high season ada tambahan tanggal","Periode Okt 2026 sampai Des 2027","Bisa berangkat dari seluruh kota/airport di Indonesia","Meeting point: Bandara KLIA, Kuala Lumpur"],
    departures: sched(SCH_STD),
    bonus:["Free cable car Genting Highland","Bisa daftar 1 orang tanpa biaya tambahan"],
    itinerary: IT_4D3N,
    included: ["Tiket pesawat pulang pergi", "Bagasi kabin 7 kg"].concat(INC_MY("3 malam").slice(1)),
    excluded: EXC_MY("550.000", INS_COVID),
    costs: ["Single supplement: Rp 1.450.000 (low season) / Rp 2.200.000 (peak season)", "Besaran DP dikonfirmasi lewat WhatsApp"].concat(PAY_NTK),
    terms: TERMS_MY },

  { slug:"2-negara-5d4n", origin:"all", name:"Tour 2 Negara Malaysia Singapore 5D4N", dest:"Malaysia Singapore", type:"2 Negara", days:5, nights:4, flags:["my","sg"], color:"#8e2a8c,#d067cc", price:null, tag:"", image:"",
    items:["Malaysia dan Singapore","Waktu lebih longgar di tiap kota","Jadwal Okt 2026 sampai Des 2027"],
    schedule:["Keberangkatan mingguan, umumnya setiap Rabu. Di periode high season ada tambahan tanggal","Periode Okt 2026 sampai Des 2027","Bisa berangkat dari kota lainnya","Meeting point: Bandara KLIA, Kuala Lumpur"],
    departures: sched(SCH_STD),
    bonus:["Free cable car Genting Highland","Bisa daftar 1 orang tanpa biaya tambahan"],
    itinerary: IT_5D4N,
    included: ["Tiket pesawat pulang pergi", "Bagasi kabin 7 kg"].concat(INC_MY("4 malam").slice(1)),
    excluded: EXC_MY("550.000", INS_COVID),
    costs: ["Single supplement: Rp 1.700.000 (low season) / Rp 2.450.000 (peak season)", "Besaran DP dikonfirmasi lewat WhatsApp"].concat(PAY_NTK),
    terms: TERMS_MY },

  { slug:"bangkok-pattaya-4d3n", name:"Tour Bangkok Pattaya 4D3N", dest:"Thailand", type:"Thailand", days:4, nights:3, flags:["th"], color:"#5b0f6e,#f5b21b", price:null, tag:"", image:"",
    items:["Bangkok dan Pattaya","Berangkat setiap hari, minimal 2 orang (SIC)","Periode Nov 2026 sampai Mar 2027"],
    schedule:["Berangkat setiap hari, bebas pilih tanggal","Keberangkatan SIC (tour gabungan), minimal 2 orang","Periode Nov 2026 sampai Mar 2027","Meeting point: Bandara Don Mueang atau Suvarnabhumi, Bangkok"],
    daily:["2026-11-01","2027-03-31"],
    itinerary: IT_BP,
    included: ["Tiket pesawat pulang pergi", "Akomodasi hotel sesuai pilihan", "Transportasi", "Driver/guide berbahasa Indonesia", "Makan dan tour sesuai program", "Air mineral 1 botol (600 ml) per hari", "Tiket masuk objek wisata"],
    excluded: EXC_TH,
    costs: COSTS_TH,
    terms: TERMS_TH },

  { slug:"bangkok-damnoen-dinner-cruise-4d3n", name:"Bangkok Damnoen Dinner Cruise 4D3N", dest:"Thailand", type:"Thailand", days:4, nights:3, flags:["th"], color:"#3d0a4a,#f5b21b", price:null, tag:"", image:"",
    items:["Bangkok dan Damnoen Saduak","Makan malam di kapal pesiar","Berangkat setiap hari, bebas pilih tanggal"],
    schedule:["Berangkat setiap hari, bebas pilih tanggal","Keberangkatan SIC (tour gabungan), minimal 2 orang","Periode Nov 2026 sampai Mar 2027","Meeting point: Bandara Don Mueang atau Suvarnabhumi, Bangkok"],
    bonus:["Free Calypso Cabaret Show di Asiatique the Riverfront Night Market"],
    daily:["2026-11-01","2027-03-31"],
    itinerary: IT_DAMNOEN,
    included: ["Tiket pesawat pulang pergi", "Akomodasi hotel bintang 3 / setaraf", "Transportasi", "Driver/guide berbahasa Indonesia", "Makan dan tour sesuai program", "Makan malam di cruise (hari ke-2)", "Air mineral 1 botol (600 ml) per hari", "Tiket masuk objek wisata"],
    excluded: EXC_TH.concat(["Aktivitas perahu tambahan di Wat Pak Nam untuk foto dokumentasi THB 300/orang (opsional)"]),
    costs: COSTS_TH,
    terms: TERMS_TH }
];

/* ============================================================
   DATA DARI PANEL ADMIN (admin-data.js)
   Panel admin (admin.html) menyimpan perubahan ke admin-data.js.
   Isinya dibersihkan dulu di sini, lalu digabung dengan paket bawaan.
   Bagian ini tidak perlu diubah.
   ============================================================ */
const ADMIN_IMG_RE = /^(?!.*\.\.)(?!.*\/\/)[A-Za-z0-9_-][A-Za-z0-9_\-.\/]{0,150}\.(png|jpe?g|webp|gif)$/i;
const _aTxt = (v, max) => typeof v === "string" ? v.replace(/[<>`]/g, "").replace(/"/g, "”").replace(/'/g, "’").trim().slice(0, max || 600) : "";
const _aIsoOk = x => { if (!/^\d{4}-\d{2}-\d{2}$/.test(x)) return false; const [y, m, d] = x.split("-").map(Number), dt = new Date(y, m - 1, d); return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d; };
const _aImg = v => { const x = String(v || "").trim().replace(/^\//, ""); return ADMIN_IMG_RE.test(x) ? x : ""; };
function cleanAdminPackage(p){
  if (!p || typeof p !== "object" || Array.isArray(p)) return null;
  const slug = typeof p.slug === "string" && /^[a-z0-9-]{1,80}$/.test(p.slug) ? p.slug : "";
  const name = _aTxt(p.name, 150), dest = _aTxt(p.dest, 150), type = _aTxt(p.type, 40);
  const days = parseInt(p.days, 10), nights = parseInt(p.nights, 10);
  if (!slug || !name || !dest || !type || !(days > 0 && days < 100) || !(nights >= 0 && nights < 100)) return null;
  const list = (v, n, len) => Array.isArray(v) ? v.slice(0, n).map(x => _aTxt(x, len)).filter(Boolean) : [];
  const q = { slug, name, dest, type, days, nights };
  q.color = typeof p.color === "string" && /^#[0-9a-f]{3,8}(,#[0-9a-f]{3,8}){0,3}$/i.test(p.color) ? p.color : "#3d0a4a,#7a0f78";
  q.price = typeof p.price === "number" && isFinite(p.price) && p.price >= 0 ? Math.round(p.price) : null;
  q.tag = _aTxt(p.tag, 30);
  q.image = _aImg(p.image);
  q.items = list(p.items, 8, 200);
  const fl = Array.isArray(p.flags) ? p.flags.filter(c => typeof c === "string" && /^[a-z]{2}$/.test(c)).slice(0, 6) : [];
  if (fl.length) q.flags = fl;
  if (p.featured) q.featured = true;
  if (p.origin === "jakarta" || p.origin === "all") q.origin = p.origin;   // kota keberangkatan
  const sc = list(p.schedule, 20, 300); if (sc.length) q.schedule = sc;
  if (Array.isArray(p.departures)) {
    const dep = p.departures.filter(x => typeof x === "string" && /^\d{4}-\d{2}-\d{2}\*?$/.test(x) && _aIsoOk(x.replace("*", ""))).slice(0, 400);
    if (dep.length) q.departures = dep;
  }
  if (Array.isArray(p.daily) && p.daily.length === 2 && _aIsoOk(String(p.daily[0])) && _aIsoOk(String(p.daily[1])) && String(p.daily[0]) <= String(p.daily[1])) q.daily = [String(p.daily[0]), String(p.daily[1])];
  const bonus = list(p.bonus, 20, 300); if (bonus.length) q.bonus = bonus;
  if (Array.isArray(p.itinerary)) {
    const it = p.itinerary.slice(0, 40).map(d => Array.isArray(d) ? [_aTxt(d[0], 200), _aTxt(d[1], 3000), _aTxt(d[2], 200)] : null).filter(d => d && d[0] && d[1]);
    if (it.length) q.itinerary = it;
  }
  q.included = list(p.included, 80, 2000); q.excluded = list(p.excluded, 80, 2000);
  q.costs = list(p.costs, 80, 2000); q.terms = list(p.terms, 150, 2000);
  return q;
}
function cleanAdminDoc(d){ const src = _aImg(d && d.src); return src ? { src, cap: _aTxt(d.cap, 200), cat: _aTxt(d.cat, 40) } : null; }

const ADMIN = (typeof window !== "undefined" && window.ADMIN_DATA && typeof window.ADMIN_DATA === "object") ? window.ADMIN_DATA : {};
const ADMIN_DOCS = Array.isArray(ADMIN.docs) ? ADMIN.docs.map(cleanAdminDoc).filter(Boolean) : [];
const PACKAGES = (() => {
  const hidden = new Set(Array.isArray(ADMIN.hidden) ? ADMIN.hidden.filter(x => typeof x === "string") : []);
  const over = new Map((Array.isArray(ADMIN.packages) ? ADMIN.packages : []).map(cleanAdminPackage).filter(Boolean).map(p => [p.slug, p]));
  const used = new Set(), out = [];
  BUILTIN_PACKAGES.forEach(b => { used.add(b.slug); if (!hidden.has(b.slug)) out.push(over.get(b.slug) || b); });
  over.forEach((p, slug) => { if (!used.has(slug) && !hidden.has(slug)) out.push(p); });
  return out.filter(p => p.featured).concat(out.filter(p => !p.featured));   // paket unggulan tampil paling depan
})();

/* ============================================================
   Bagian di bawah ini tidak perlu diubah
   ============================================================ */
const wa = msg => `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(msg)}`;
const rupiah = n => "Rp " + n.toLocaleString("id-ID");
const findPackage = slug => PACKAGES.find(p => p.slug === slug);

// Kota keberangkatan paket: origin "jakarta" = hanya dari Jakarta, "all" = bisa dari kota lain, kosong = tidak ditampilkan
const originInfo = p => p.origin === "jakarta" ? { cls: "jkt", text: "✈️ Berangkat dari Jakarta saja" }
  : p.origin === "all" ? { cls: "all", text: "✈️ Bisa berangkat dari kota lain" } : null;

const NAV = [
  ["home",        "/",        "Beranda"],
  ["paket",       "/paket",        "Paket Wisata"],
  ["layanan",     "/layanan",      "Layanan"],
  ["dokumentasi", "/dokumentasi",  "Dokumentasi"],
  ["kontak",      "/kontak",       "Kontak"]
];

function packageCard(p){
  const msg = `Halo Natakencana, saya tertarik paket ${p.name} (${p.days} hari ${p.nights} malam). Boleh minta jadwal dan harga terbaru?`;
  const detail = `/detail?p=${p.slug}`;
  const og = originInfo(p);
  const price = p.price
    ? `<small>Mulai dari</small><strong>${rupiah(p.price)}</strong>/orang`
    : `<small>Harga</small><strong>Hubungi kami</strong>`;
  const bg = p.image
    ? `linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.45)),url('${p.image}') center/cover no-repeat`
    : `linear-gradient(135deg,${p.color})`;
  const flags = (p.flags || []).map(c =>
    `<img src="https://flagcdn.com/w80/${c}.png" alt="" width="44" height="30" loading="lazy">`).join("");
  return `
    <article class="card">
      <a href="${detail}" aria-label="Lihat detail ${p.name}" style="display:block;text-decoration:none">
        <div class="card-top${p.image ? " has-img" : ""}" style="background:${bg}">
          <span class="flag" aria-hidden="true">${flags}</span>
          ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
        </div>
      </a>
      <div class="card-body">
        <h3><a href="${detail}" style="color:inherit;text-decoration:none">${p.name}</a></h3>
        <div class="meta"><span>${p.days} hari ${p.nights} malam</span><span>${p.type === "Thailand" ? "1 Negara" : p.type}</span></div>
        ${og ? `<span class="origin ${og.cls}">${og.text}</span>` : ""}
        <ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul>
        <div class="price">${price}</div>
        <a class="btn btn-outline" href="${detail}" style="margin-bottom:10px">Lihat detail paket</a>
        <a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">Pesan lewat WhatsApp</a>
      </div>
    </article>`;
}

function renderHeader(active){
  const links = NAV.map(([k,href,label]) =>
    `<li><a href="${href}"${k===active ? ' class="active" aria-current="page"' : ""}>${label}</a></li>`).join("");
  return `
  <header>
    <div class="wrap nav">
      <a href="/" class="brand" aria-label="${SITE.name}">
        <img src="logo.png" alt="Logo Natakencana Tours &amp; Transport" width="56" height="56">
      </a>
      <nav id="menu" aria-label="Menu utama"><ul>${links}</ul></nav>
      <a class="btn btn-wa nav-cta" data-wa="Halo Natakencana, saya ingin konsultasi paket wisata." href="#">Chat WhatsApp</a>
      <button class="menu-toggle" id="menuToggle" aria-label="Buka menu" aria-expanded="false" aria-controls="menu">☰</button>
    </div>
  </header>`;
}

const SOC_ICONS = {
  instagram: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  threads: '<svg viewBox="0 0 16 16" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802.756-1.081 1.753-1.502 3.132-1.502.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137 0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994 1 2.034 4.482 0 8.044 0 9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79 0 4.143 2.254 6.343 5.63 6.343 2.777 0 4.847-1.443 4.847-3.556 0-1.438-1.208-2.127-1.27-2.127-.236 1.234-.868 3.31-3.644 3.31-1.618 0-3.013-1.118-3.013-2.582 0-2.09 1.984-2.847 3.55-2.847.586 0 1.294.04 1.663.114 0-.637-.54-1.728-1.9-1.728-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416 0 .878 1.043 1.168 1.6 1.168 1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>'
};

// Tombol media sosial mengambang (di atas tombol WhatsApp). Hanya yang sudah diisi di SITE yang tampil.
function socialFloat(){
  const list = [
    ["instagram", "Instagram", SITE.instagram && `https://instagram.com/${SITE.instagram}`],
    ["facebook",  "Facebook",  SITE.facebook  && `https://facebook.com/${SITE.facebook}`],
    ["threads",   "Threads",   SITE.threads   && `https://www.threads.com/@${SITE.threads}`],
    ["tiktok",    "TikTok",    SITE.tiktok    && `https://tiktok.com/@${SITE.tiktok}`]
  ].filter(x => x[2]);
  if (!list.length) return "";
  return `<div class="soc-float" role="group" aria-label="Media sosial">` + list.map(([k, label, href]) =>
    `<a class="soc soc-${k}" href="${href}" target="_blank" rel="noopener" aria-label="${label} ${SITE.name}" title="${label}">${SOC_ICONS[k]}</a>`).join("") + `</div>`;
}

function renderFooter(){
  return `
  <footer>
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <a class="foot-brand" href="/"><img src="logo.png" alt="${SITE.name}" width="64" height="64"></a>
          <p>Paket tour dan layanan transportasi untuk perjalanan yang nyaman dan terencana.</p>
        </div>
        <div>
          <h3>Menu</h3>
          <ul>${NAV.slice(1).map(([k,href,label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h3>Kontak</h3>
          <ul>
            <li>WhatsApp: <a data-wa="Halo Natakencana" href="#">${SITE.waDisplay}</a></li>
            ${SITE.email ? `<li>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></li>` : ""}
            ${SITE.instagram ? `<li>Instagram: <a href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener">@${SITE.instagram}</a></li>` : ""}
            ${SITE.tiktok ? `<li>TikTok: <a href="https://tiktok.com/@${SITE.tiktok}" target="_blank" rel="noopener">@${SITE.tiktok}</a></li>` : ""}
            ${SITE.address ? `<li>Alamat: ${SITE.address}</li>` : ""}
            ${SITE.website ? `<li>Website: <a href="https://${SITE.website}" target="_blank" rel="noopener">${SITE.website}</a></li>` : ""}
            <li>Jam layanan: ${SITE.hours}</li>
          </ul>
        </div>
      </div>
      <p class="copy">© ${new Date().getFullYear()} ${SITE.fullName}. Semua hak dilindungi.</p>
    </div>
  </footer>
  ${socialFloat()}
  <a class="wa-float" data-wa="Halo Natakencana, saya ingin bertanya tentang paket wisata." href="#" aria-label="Chat WhatsApp">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 0 1 2.1 12C2.1 6.5 6.5 2.1 12 2.1S21.9 6.5 21.9 12 17.5 21.9 12 21.9zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>
    <span>Chat WhatsApp</span>
  </a>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const active = document.body.dataset.page;
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.outerHTML = renderHeader(active);
  if (f) f.outerHTML = renderFooter();

  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener";
  });

  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }
});
