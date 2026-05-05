import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - SolarForge',
  description:
    'Wawasan industri tentang PLTS untuk industri, transisi energi, dan praktik keberlanjutan.',
};

export default function BlogPage() {
  return (
    <div className="bg-white">
      <div className="bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Blog
          </h1>
          <p className="mt-3 text-lg text-gray-300">
            Artikel dan wawasan seputar solusi energi surya untuk industri.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <article className="prose prose-slate max-w-none prose-headings:tracking-tight prose-a:text-yellow-600">
          <h2>
            Powering Industry, Delivering Sustainability: PLTS untuk Industri sebagai Solusi
            Transisi Energi Masa Depan
          </h2>

          <p>
            Di era industri 4.0, sektor manufaktur dan produksi di Indonesia menghadapi
            tantangan ganda: meningkatkan daya saing global sambil menjaga kelestarian
            lingkungan. Pembangkit Listrik Tenaga Surya (PLTS) untuk industri muncul sebagai
            jawaban solutif yang menjanjikan, mengintegrasikan panel surya industri dengan
            strategi transisi energi berkelanjutan. Sebagai mahasiswa teknik yang tengah
            mengembangkan prototipe aerator ramah lingkungan berbasis tenaga surya,
            pengalaman saya melihat langsung potensi PLTS ini dalam mengubah operasional
            pabrik menjadi lebih efisien dan hijau.
          </p>

          <h3>Potensi PLTS di Sektor Industri Indonesia</h3>
          <p>
            Indonesia memiliki radiasi matahari rata-rata 4,8 kWh/m²/hari, potensi yang luar
            biasa untuk PLTS skala industri. Saat ini, kapasitas PLTS terpasang nasional baru
            mencapai sekitar 717 MW pada 2024, jauh dari target 17,1 GW pada 2034 menurut
            RUPTL PLN 2025-2034. Bagi industri, PLTS bukan sekadar tambahan, melainkan
            penghemat biaya operasional hingga 30-50% dalam jangka panjang, karena listrik
            surya bisa mencapai Levelized Cost of Energy (LCOE) di bawah Rp 1.000/kWh setelah
            payback period 4-6 tahun.
          </p>

          <p>
            Panel surya industri dirancang tahan kondisi ekstrem seperti debu pabrik dan suhu
            tinggi, dengan efisiensi konversi hingga 22% pada modul monokristalin PERC atau
            TOPCon. Contoh nyata adalah PT Trina Mas Agra Indonesia di Kendal, Jawa Tengah,
            yang meresmikan pabrik terintegrasi solar sel dan modul dengan kapasitas 1
            GW/tahun, investasi Rp 1,5 triliun. Fasilitas ini menurunkan ketergantungan impor
            hingga 45%, membuat harga PLTS lokal lebih kompetitif. Opini saya, inisiatif
            seperti ini krusial untuk membangun ekosistem rantai pasok domestik, mirip proyek
            sensor fusion saya yang mengintegrasikan energi surya ke embedded system.
          </p>

          <h3>Manfaat Ekonomi dan Lingkungan bagi Industri</h3>
          <p>
            Transisi ke PLTS industri memberikan ROI tinggi melalui pengurangan tagihan listrik
            PLN yang melonjak. Sebuah pabrik tekstil dengan konsumsi 5 MW/hari bisa hemat Rp
            5-7 miliar per tahun, sambil memenuhi regulasi ESGS (Environmental, Social,
            Governance) untuk akses pinjaman hijau. PT Pabrik Kertas Tjiwi Kimia Tbk, misalnya,
            memasang PLTS atap 9,8 MWp yang mengurangi emisi CO2 hingga 12.400 ton/tahun,
            setara penanaman 500.000 pohon.
          </p>

          <p>
            Secara lingkungan, PLTS mengurangi jejak karbon industri yang menyumbang 40%
            emisi nasional. Pengalaman saya prototyping solar-powered aerator untuk akuakultur
            menunjukkan bagaimana PLTS stabilkan suplai daya di lokasi terpencil, hindari
            blackout, dan dukung operasi 24/7 dengan hybrid battery storage. Solutifnya,
            industri bisa terapkan model Power Purchase Agreement (PPA) dengan pengembang
            seperti SUN Energy, yang telah bangun 385 MW PLTS sejak 2016, tanpa capex awal
            besar.
          </p>

          <h3>Tantangan dan Solusi Implementasi Kreatif</h3>
          <p>
            Meski potensial, hambatan utama adalah biaya awal tinggi (Rp 10-15 juta/kWp) dan
            lahan terbatas di zona industri. Solusi kreatif: PLTS terapung di waduk pabrik atau
            atap gedung, seperti yang dilakukan SUN Energy untuk gedung komersial. Integrasi
            AI untuk predictive maintenance, memprediksi degradasi panel hingga 0,5%/tahun,
            bisa perpanjang umur panel 25-30 tahun.
          </p>

          <p>
            Pemerintah dorong via insentif PPN-DTP untuk PLTS dan target bauran EBT 23% pada
            2025. Gagasan saya: kolaborasi universitas-industri untuk R&amp;D panel bifacial yang
            hasilkan 20% energi lebih di permukaan reflektif pabrik. Di proyek saya, Flask
            backend dengan React UI visualisasikan data surya real-time—konsep serupa bisa
            jadi dashboard PLTS industri untuk monitoring efisiensi.
          </p>

          <h3>Studi Kasus Sukses dan Visi Masa Depan</h3>
          <p>
            PT Chandra Asri Petrochemical terapkan PLTS hybrid, gabungkan surya dengan gas
            untuk stabilitas 99,9%. Hasilnya: penghematan 15% energi dan sertifikasi green
            industry. Secara nasional, pabrik Trina Mas target naik ke 3 GW/tahun, dukung 52,8
            GW EBT secara keseluruhan.
          </p>

          <p>
            Visi saya: Indonesia jadi hub PLTS ASEAN dengan industrial park surya di Jawa
            Tengah. Mulai dari skala kecil seperti proyek mahasiswa saya, skalakan ke
            mega-project. Dengan kebijakan tepat dan inovasi lokal, PLTS industri bukan
            mimpi—ia powering industry sambil delivering sustainability nyata.
          </p>
        </article>
      </div>
    </div>
  );
}
