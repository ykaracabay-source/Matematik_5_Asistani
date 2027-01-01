/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 1. TEMA PAKET 2 (TEST 10–22 | 109 SORU | s. 38–73)
 * Konular: İki ve Üç Doğrunun Birbirine Göre Durumları, Ters/Komşu/Tümler/Bütünler
 *          Açılar, Çokgenler, Üçgenler ve Sınıflandırılması, İki Çemberin Kesişimiyle
 *          Oluşan Üçgenler, Beceri - Bağlam Temelli Test 1–2
 * Dosya: tema1_paket2.js
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. YARDIMCI FONKSİYONLAR VE 5 YENİ KONU İÇİN SVG İKİZ SORU ÜRETİCİLERİ
   * -------------------------------------------------------------------------- */
  function rastgeleSec(dizi) {
    return dizi[Math.floor(Math.random() * dizi.length)];
  }

  function benzersizDegerUret(deger, kullanilan) {
    const ham = String(deger);
    const sayiEslesme = ham.match(/^([^0-9-]*)(\d[\d\s]*)(.*)$/);
    if (sayiEslesme) {
      const onEk = sayiEslesme[1];
      const temel = Number(sayiEslesme[2].replace(/\s+/g, ''));
      const sonEk = sayiEslesme[3];
      const adim = sonEk.includes('°') ? 6 : 2;
      for (const f of [adim, -adim, adim * 2, -adim * 2, adim * 3, 3, -3, 7]) {
        const yeniSayi = temel + f;
        if (yeniSayi <= 0 || (sonEk.includes('°') && yeniSayi >= 180)) continue;
        const aday = `${onEk}${yeniSayi}${sonEk}`;
        if (!kullanilan.has(aday)) return aday;
      }
    }
    let s = 2;
    while (kullanilan.has(`${ham} (${s})`)) s++;
    return `${ham} (${s})`;
  }

  function siklariKaristir(secenekListesi) {
    const harfler = ['A', 'B', 'C', 'D'];
    const dogruOge = secenekListesi.find((o) => o.dogruMu);
    const kullanilan = new Set(dogruOge ? [String(dogruOge.deger)] : []);
    const temizListe = secenekListesi.map((oge) => {
      if (oge.dogruMu) return oge;
      let d = String(oge.deger);
      if (kullanilan.has(d)) d = benzersizDegerUret(d, kullanilan);
      kullanilan.add(d);
      return { ...oge, deger: d };
    });
    const karisik = temizListe.toSorted(() => Math.random() - 0.5);
    const siklar = {};
    const hataAnalizi = {};
    let dogru = 'A';
    karisik.forEach((oge, idx) => {
      const h = harfler[idx];
      siklar[h] = oge.deger;
      if (oge.dogruMu) dogru = h;
      else hataAnalizi[h] = oge.ipucu;
    });
    return { siklar, dogru, hataAnalizi };
  }

  // İkiz Üretici A: Kesişen Doğrular, Ters, Tümler ve Bütünler Açılar (Test 10–14)
  function ikizDogrularVeAcilar() {
    if (Math.random() < 0.55) {
      const dar = rastgeleSec([34, 42, 48, 55, 62, 74]);
      const pay = rastgeleSec([18, 20, 25, 30]);
      const geniş = 180 - dar;
      const aranan = geniş - pay;

      const svg = `
        <svg viewBox="0 0 400 185" class="soru-svg">
          <line x1="55" y1="135" x2="345" y2="55" stroke="#1e3a8a" stroke-width="3"/>
          <line x1="75" y1="45" x2="325" y2="145" stroke="#1e3a8a" stroke-width="3"/>
          <line x1="200" y1="95" x2="235" y2="22" stroke="#dc2626" stroke-width="2.6"/>
          <circle cx="200" cy="95" r="4.5" fill="#0f172a"/>
          <text x="58" y="42" font-weight="800" font-size="14">A</text>
          <text x="334" y="152" font-weight="800" font-size="14">C</text>
          <text x="42" y="142" font-weight="800" font-size="14">D</text>
          <text x="350" y="56" font-weight="800" font-size="14">B</text>
          <text x="242" y="26" font-weight="800" font-size="14" fill="#dc2626">E</text>
          <text x="196" y="116" font-weight="800" font-size="13">O</text>
          <text x="132" y="98" font-weight="800" font-size="13.5" fill="#1d4ed8">${dar}°</text>
          <text x="228" y="72" font-weight="800" font-size="13" fill="#dc2626">${pay}°</text>
          <text x="176" y="64" font-weight="800" font-size="14" fill="#b45309">?</text>
        </svg>`;

      const { siklar, dogru, hataAnalizi } = siklariKaristir([
        { deger: `${aranan}°`, dogruMu: true },
        { deger: `${geniş}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${geniş}° üstteki AOB geniş açısının tamamıdır! Sağdaki ${pay}°’lik EOB payını çıkarmayı unuttun.` },
        { deger: `${90 - pay}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Üstteki AOB açısı 90° değil, ${dar}°’nin bütünleri olan ${geniş}°’dir!` },
        { deger: `${dar + pay}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Önce 180° - ${dar}° = ${geniş}° komşu bütünler açıyı bulup sonra ${pay}°’yi çıkarmalısın.` }
      ]);

      return {
        id: 'ikiz_t1_kes_' + Date.now(),
        temaNo: 1,
        altKonu: 'İki ve Üç Doğrunun Birbirine Göre Durumları ve Oluşturduğu Açılar',
        sayfaNo: '♾️ İkiz Soru • Test 11–14',
        zorluk: 'İkiz Pekiştirme',
        metin: `Şekilde AC ve DB doğruları O noktasında kesişmektedir. m(AOD) = ${dar}° ve m(EOB) = ${pay}° olduğuna göre m(AOE) (?) kaç derecedir?`,
        svg,
        siklar,
        dogru,
        hataAnalizi,
        cozumAdimlari: [
          `1. AOD açısı ile AOB açısı **komşu bütünler** açılardır (toplamları 180°): **m(AOB) = 180° - ${dar}° = ${geniş}°**.`,
          `2. AOB açısı içinden ${pay}°’lik EOB açısını çıkaralım: **m(AOE) = ${geniş}° - ${pay}° = ${aranan}°** bulunur.`
        ],
        ikizUret: ikizDogrularVeAcilar
      };
    }

    // Tümler - Bütünler Tablo / Kat Sorusu
    const aci = rastgeleSec([24, 32, 38, 46, 54, 63, 71]);
    const tumler = 90 - aci;
    const butunler = 180 - tumler; // Tümlerinin bütünleri = 90 + aci
    const svg = `
      <svg viewBox="0 0 410 115" class="soru-svg">
        <rect x="20" y="22" width="105" height="68" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="72" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Verilen Açı</text>
        <text x="72" y="75" text-anchor="middle" font-size="19" font-weight="900" fill="#1d4ed8">${aci}°</text>
        <text x="148" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#475569">➔</text>
        <rect x="170" y="22" width="95" height="68" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="217" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Tümleri</text>
        <text x="217" y="75" text-anchor="middle" font-size="18" font-weight="900" fill="#b45309">▲</text>
        <text x="285" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#475569">➔</text>
        <rect x="305" y="22" width="90" height="68" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="350" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">Bütünleri</text>
        <text x="350" y="75" text-anchor="middle" font-size="18" font-weight="900" fill="#15803d">?</text>
      </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${butunler}°`, dogruMu: true },
      { deger: `${tumler}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${tumler}° sadece ilk adımdaki tümler açıdır (▲)! Şimdi ${tumler}°’nin bütünlerini (180° - ${tumler}°) bulmalısın.` },
      { deger: `${180 - aci}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Doğrudan ${aci}°’nin bütünlerini buldun; önce tümlerini (90° - ${aci}° = ${tumler}°), sonra onun bütünlerini bulmalısın!` },
      { deger: `${butunler - 10}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çıkarma işleminde 1 onluk kayma var: 180° - ${tumler}° = ${butunler}° olur.` }
    ]);
    return {
      id: 'ikiz_t1_tumb_' + Date.now(),
      temaNo: 1,
      altKonu: 'İki ve Üç Doğrunun Birbirine Göre Durumları ve Oluşturduğu Açılar',
      sayfaNo: '♾️ İkiz Soru • Test 13–14',
      zorluk: 'İkiz Pekiştirme',
      metin: `Ölçüsü ${aci}° olan bir açının tümlerinin (▲) bütünler açısı (?) kaç derecedir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Tümler iki açının toplamı **90°**’dir: **▲ = 90° - ${aci}° = ${tumler}°**.`,
        `2. Bütünler iki açının toplamı **180°**’dir: **180° - ${tumler}° = ${butunler}°** bulunur.`
      ],
      ikizUret: ikizDogrularVeAcilar
    };
  }

  // İkiz Üretici B: Çokgenler (Düzgün Çokgen Çevresi / Bir Köşeden Köşegen Sayısı)
  function ikizCokgenler() {
    const sablon = rastgeleSec([
      { ad: 'Düzgün beşgen', n: 5, icToplam: 540 },
      { ad: 'Düzgün altıgen', n: 6, icToplam: 720 },
      { ad: 'Düzgün sekizgen', n: 8, icToplam: 1080 }
    ]);
    const kenarCm = rastgeleSec([12, 15, 24, 35, 45]);
    const cevre = sablon.n * kenarCm;

    // Düzgün n-gen SVG çizimi
    const cx = 200, cy = 88, r = 64;
    const noktalar = Array.from({ length: sablon.n }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / sablon.n;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');

    const svg = `
      <svg viewBox="0 0 400 180" class="soru-svg">
        <polygon points="${noktalar}" fill="rgba(139,92,246,0.16)" stroke="#6d28d9" stroke-width="3"/>
        <text x="200" y="93" text-anchor="middle" font-weight="900" font-size="14" fill="#4c1d95">${sablon.ad}</text>
        <text x="200" y="168" text-anchor="middle" font-weight="800" font-size="13.5" fill="#dc2626">Bir kenar = ${kenarCm} cm</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${cevre} cm`, dogruMu: true },
      { deger: `${(sablon.n - 1) * kenarCm} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${sablon.ad}in ${sablon.n} eş kenarı vardır; ${sablon.n - 1} ile değil ${sablon.n} ile çarpmalısın!` },
      { deger: `${(sablon.n + 1) * kenarCm} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Kenar sayısını 1 fazla aldın! ${sablon.ad} = ${sablon.n} kenar × ${kenarCm} cm.` },
      { deger: `${cevre + 10} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çarpma işlemini kontrol et: ${sablon.n} × ${kenarCm} = ${cevre} cm.` }
    ]);

    return {
      id: 'ikiz_t1_cok_' + Date.now(),
      temaNo: 1,
      altKonu: 'Çokgenler',
      sayfaNo: '♾️ İkiz Soru • Test 15–16',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıdaki ${sablon.ad.toLowerCase()} biçimindeki levhanın bir kenar uzunluğu ${kenarCm} cm’dir. Buna göre tüm kenar uzunlukları toplamı (çevresi) kaç santimetredir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. **${sablon.ad}**in tüm kenar uzunlukları birbirine eşittir ve **${sablon.n} kenarı** vardır.`,
        `2. Tüm kenarların toplamı: **${sablon.n} × ${kenarCm} = ${cevre} cm** bulunur.`
      ],
      ikizUret: ikizCokgenler
    };
  }

  // İkiz Üretici C: Üçgenler ve Sınıflandırılması (İك Açılar Toplamı 180° & İkizkenar)
  function ikizUcgenler() {
    const tabanAci = rastgeleSec([36, 44, 48, 52, 56, 64, 68]);
    const tepeAci = 180 - 2 * tabanAci;

    const svg = `
      <svg viewBox="0 0 400 185" class="soru-svg">
        <polygon points="200,25 95,155 305,155" fill="rgba(14,165,233,0.14)" stroke="#0284c7" stroke-width="3"/>
        <!-- Eş kenar çentikleri -->
        <line x1="138" y1="86" x2="154" y2="96" stroke="#dc2626" stroke-width="3"/>
        <line x1="262" y1="86" x2="246" y2="96" stroke="#dc2626" stroke-width="3"/>
        <text x="200" y="18" text-anchor="middle" font-weight="900" font-size="15">B</text>
        <text x="80" y="162" font-weight="900" font-size="15">A</text>
        <text x="315" y="162" font-weight="900" font-size="15">C</text>
        <text x="126" y="146" font-weight="800" font-size="13.5" fill="#1d4ed8">${tabanAci}°</text>
        <text x="200" y="62" text-anchor="middle" font-weight="900" font-size="15" fill="#dc2626">?</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${tepeAci}°`, dogruMu: true },
      { deger: `${180 - tabanAci}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 180°’den sadece bir tane ${tabanAci}° çıkardın! |AB| = |BC| olduğu için C açısı da ${tabanAci}°’dir.` },
      { deger: `${(180 - tabanAci) / 2}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Eşit olan açılar A ve C taban açılarıdır (${tabanAci}° ve ${tabanAci}°); B ise tepe açısıdır!` },
      { deger: `${tabanAci}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${tabanAci}° taban açılarından biridir (m(C) = ${tabanAci}°). B açısı için 180° - ${2 * tabanAci}° yapmalısın.` }
    ]);

    return {
      id: 'ikiz_t1_ucg_' + Date.now(),
      temaNo: 1,
      altKonu: 'Üçgenler ve Sınıflandırılması',
      sayfaNo: '♾️ İkiz Soru • Test 17–18',
      zorluk: 'İkiz Pekiştirme',
      metin: `Şekildeki ABC üçgeninde |AB| = |BC| ve m(BAC) = ${tabanAci}° olduğuna göre m(ABC) (?) kaç derecedir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. **|AB| = |BC|** olduğundan ABC ikizkenar üçgendir ve taban açıları eşittir: **m(BAC) = m(BCA) = ${tabanAci}°**.`,
        `2. İki taban açısının toplamı: **${tabanAci}° + ${tabanAci}° = ${2 * tabanAci}°**.`,
        `3. Üçgenin iç açıları toplamı 180° olduğundan: **m(ABC) = 180° - ${2 * tabanAci}° = ${tepeAci}°** bulunur.`
      ],
      ikizUret: ikizUcgenler
    };
  }

  // İkiz Üretici D: İki Çemberin Kesişmesiyle Oluşan Üçgenler (Test 19–20)
  function ikizCemberUcgen() {
    const r1 = rastgeleSec([8, 9, 11, 12]);
    const r2 = rastgeleSec([6, 7, 10, 13]);
    const om = rastgeleSec([11, 12, 14, 15]);
    const cevre = r1 + r2 + om;

    const svg = `
      <svg viewBox="0 0 400 185" class="soru-svg">
        <circle cx="150" cy="100" r="64" fill="none" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="245" cy="100" r="54" fill="none" stroke="#059669" stroke-width="2.5"/>
        <polygon points="150,100 205,67 245,100" fill="rgba(245,158,11,0.22)" stroke="#b45309" stroke-width="2.6"/>
        <circle cx="150" cy="100" r="4" fill="#0f172a"/>
        <circle cx="245" cy="100" r="4" fill="#0f172a"/>
        <circle cx="205" cy="67" r="4" fill="#dc2626"/>
        <text x="135" y="106" font-weight="900" font-size="14">O</text>
        <text x="253" y="106" font-weight="900" font-size="14">M</text>
        <text x="205" y="57" text-anchor="middle" font-weight="900" font-size="14" fill="#dc2626">K</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${om} cm`, dogruMu: true },
      { deger: `${r1 + r2} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çemberler birbirinin dışından teğet değil, kesişiyorlar! Çevre (${cevre} cm) içinden ${r1} + ${r2} = ${r1 + r2} cm’yi çıkarmalısın.` },
      { deger: `${cevre - r1} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çevreden sadece ${r1} cm’yi çıkardın; diğer yarıçap olan ${r2} cm’yi de çıkarmalısın!` },
      { deger: `${om + 2} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çıkarma işlemini kontrol et: ${cevre} - ${r1 + r2} = ${om} cm.` }
    ]);

    return {
      id: 'ikiz_t1_cmbu_' + Date.now(),
      temaNo: 1,
      altKonu: 'İki Çemberin Kesişmesiyle Oluşan Üçgenler',
      sayfaNo: '♾️ İkiz Soru • Test 19–20',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yarıçap uzunluğu ${r1} cm olan O merkezli çember ile yarıçap uzunluğu ${r2} cm olan M merkezli çember K noktasında kesişmektedir. OKM üçgeninin çevre uzunluğu ${cevre} cm olduğuna göre |OM| kaç santimetredir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. K noktası her iki çemberin üzerinde olduğundan **|OK| = ${r1} cm** ve **|MK| = ${r2} cm** (yarıçaplar) olur.`,
        `2. Bilinen iki kenarın toplamı: **${r1} + ${r2} = ${r1 + r2} cm**.`,
        `3. Üçgenin çevresinden çıkaralım: **|OM| = ${cevre} - ${r1 + r2} = ${om} cm** bulunur.`
      ],
      ikizUret: ikizCemberUcgen
    };
  }

  // İkiz Üretici E: Beceri - Bağlam Temelli Sorular (Test 21–22)
  function ikizBeceriBaglam() {
    const altAci = rastgeleSec([32, 35, 40, 45, 48]);
    const ustAci = rastgeleSec([30, 35, 42, 50]);
    const x = 180 - (altAci + ustAci);

    const svg = `
      <svg viewBox="0 0 400 190" class="soru-svg">
        <!-- Masa ve Lamba Gövdesi -->
        <rect x="110" y="162" width="180" height="12" rx="5" fill="#94a3b8"/>
        <line x1="185" y1="162" x2="185" y2="95" stroke="#334155" stroke-width="6"/>
        <line x1="185" y1="95" x2="185" y2="20" stroke="#64748b" stroke-width="2.2" stroke-dasharray="5,4"/>
        <!-- İlk Konum ve İkinci Konum -->
        <line x1="185" y1="95" x2="255" y2="152" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
        <line x1="185" y1="95" x2="255" y2="38" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
        <circle cx="185" cy="95" r="6" fill="#0f172a"/>
        <text x="168" y="28" font-weight="800" font-size="13">D</text>
        <text x="165" y="99" font-weight="800" font-size="13">B</text>
        <text x="168" y="156" font-weight="800" font-size="13">C</text>
        <text x="263" y="42" font-weight="800" font-size="13" fill="#b45309">E</text>
        <text x="263" y="156" font-weight="800" font-size="13" fill="#64748b">A</text>
        <text x="195" y="58" font-weight="800" font-size="12.5" fill="#1d4ed8">${ustAci}°</text>
        <text x="195" y="142" font-weight="800" font-size="12.5" fill="#1d4ed8">${altAci}°</text>
        <text x="228" y="99" font-weight="900" font-size="14" fill="#dc2626">x°</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${x}°`, dogruMu: true },
      { deger: `${180 - altAci}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Üstteki ${ustAci}°’lik DBE açısını da çıkarmalısın! D, B, C doğrusal olduğu için üç açının toplamı 180°’dir.` },
      { deger: `${altAci + ustAci}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${altAci}° + ${ustAci}° = ${altAci + ustAci}° bilinen iki açının toplamıdır; bunu 180°’den çıkarmalısın!` },
      { deger: `${x + 10}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 180° - ${altAci + ustAci}° çıkarma işleminde 10° fark oluştu; basamakları kontrol et!` }
    ]);

    return {
      id: 'ikiz_t1_bec_' + Date.now(),
      temaNo: 1,
      altKonu: 'Beceri - Bağlam Temelli Test 1–2',
      sayfaNo: '♾️ İkiz Soru • Test 21–22',
      zorluk: 'İkiz Pekiştirme',
      metin: `Masa lambasının hareketli kolu [BA] konumundan (m(CBA) = ${altAci}°), x° döndürülerek [BE] konumuna (m(DBE) = ${ustAci}°) getiriliyor. D, B ve C noktaları doğrusal olduğuna göre x kaç derecedir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. D, B ve C noktaları doğrusal olduğu için **m(DBC) = 180°** (doğru açı) olur.`,
        `2. Üst ve alt açıların toplamı: **${ustAci}° + ${altAci}° = ${ustAci + altAci}°**.`,
        `3. Aradaki dönüş açısı: **x = 180° - ${ustAci + altAci}° = ${x}°** bulunur.`
      ],
      ikizUret: ikizBeceriBaglam
    };
  }

  const IKIZ_HARITASI_P2 = {
    'İki ve Üç Doğrunun Birbirine Göre Durumları ve Oluşturduğu Açılar': ikizDogrularVeAcilar,
    'Çokgenler': ikizCokgenler,
    'Üçgenler ve Sınıflandırılması': ikizUcgenler,
    'İki Çemberin Kesişmesiyle Oluşan Üçgenler': ikizCemberUcgen,
    'Beceri - Bağlam Temelli Test 1–2': ikizBeceriBaglam
  };

  /* --------------------------------------------------------------------------
   * 2. TEST 10–22 TÜM 109 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozum, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_7 = 'İki ve Üç Doğrunun Birbirine Göre Durumları ve Oluşturduğu Açılar';
  const KONU_8 = 'Çokgenler';
  const KONU_9 = 'Üçgenler ve Sınıflandırılması';
  const KONU_10 = 'İki Çemberin Kesişmesiyle Oluşan Üçgenler';
  const KONU_11 = 'Beceri - Bağlam Temelli Test 1–2';

  const GENIS_GORSEL_SORULAR = new Set([
    '12_3', '12_6', '14_9', '20_3', '20_4', '20_5', '21_3', '21_4', '21_5', '21_6', '22_1', '22_7'
  ]);

  const HAM_SORULAR_P2 = [
    // ==================== TEST 10 (9 SORU | s. 38–39) ====================
    [10, 1, 38, KONU_7, 'B', ['A (4 cm - 3 cm)', 'B (5 cm - 5 cm)', 'C (4 cm - 7 cm)', 'D (4 cm - 3 cm)'],
      'Paralel iki doğru arasındaki dik uzaklık **her noktada birbirine eşit** olmalıdır. Her iki uçta da uzaklığın **5 cm** olduğu **B şıkkındaki** doğrular paraleldir.',
      'Paralel doğrular birbirine yaklaşmaz veya uzaklaşmaz; aralarındaki dik mesafe her yerde aynı kalır!'],
    [10, 2, 38, KONU_7, 'C', ['A) [AB] // [BC]', 'B) [DC] // [AD]', 'C) [CB] ⊥ [CD]', 'D) [AB] ⊥ [DC]'],
      'Dikdörtgen biçimindeki televizyon ekranında komşu kenarlar birbirine diktir (90°). Sağ kenar **[CB]** ile alt kenar **[CD]** birbirine dik olduğu için **[CB] ⊥ [CD] (C)** doğrudur.',
      'Dikdörtgende karşılıklı kenarlar paralel (//), komşu kenarlar ise birbirine diktir (⊥)!'],
    [10, 3, 38, KONU_7, 'D', ['A) a // b', 'B) a ve d çakışıktır', 'C) c ⊥ e', 'D) d ve e çakışıktır'],
      '**d** doğrusu defterin üst kenarında, **e** doğrusu ise alt kenarındadır; birbirini kesmeyen ayrı yatay doğrular oldukları için **paraleldirler**, çakışık değildirler (**D yanlış**).',
      'Çakışık doğrular tam üst üste aynı çizgi üzerinde uzanır (a ile d gibi); d ile e ise altlı üstlü paraleldir!'],
    [10, 4, 38, KONU_7, 'C', ['Kesişen', 'Paralel', 'Çakışık', 'Dik kesişen'],
      'Saat **12.00**’yi gösterdiğinde akrep ve yelkovan tam üst üste aynı doğrultuda durduğu için **çakışık** durumdadır (**C**).',
      'Üst üste binerek tüm noktaları ortak hale gelen modellere çakışık doğrular denir!'],
    [10, 5, 39, KONU_7, 'A', ['Zeynep → AB, CA, DE', 'Öykü → EC, DE, AB', 'Hasan → EB, AD, EA', 'Sibel → AC, DE, BA'],
      'k doğrusu sol-üstten sağ-alta bire bir kare köşegenlerinden geçer: 1) Ters köşegen üzerindeki **AB** dik kesişir, 2) Aynı eğimdeki **CA** (3 sağ, 3 aşağı) paraleldir, 3) k üzerindeki E ve D’den geçen **DE** çakışıktır (**Zeynep - A**).',
      'Sıralamaya dikkat: 1. Dik kesişen (AB), 2. Paralel (CA), 3. Çakışık yani k doğrusunun tam üstünde olan (DE)!'],
    [10, 6, 39, KONU_7, 'B', ['A) Paralel parçalar eşittir', 'B) Dik doğrular arası 90°’dir', 'C) Paralel doğrular kesişir', 'D) İki doğru iki noktada kesişir'],
      'Dik kesişen iki doğru arasındaki açı **daima 90°’dir (B)**. Paralel doğru parçalarının boyları farklı olabilir ve paralel doğrular asla kesişmez.',
      'Paralel doğru parçalarının uzunlukları eşit olmak zorunda değildir; ama dik doğrular her zaman 90° açı yapar!'],
    [10, 7, 39, KONU_7, 'C', ['A (Merdiven)', 'B (Demir yolu)', 'C (Makas)', 'D (Pencere)'],
      'Merdiven basamakları, tren rayları ve pencere kenarlarında paralel doğru parçaları vardır; **makasın (C)** kolları bir vida noktasında **kesişir**, paralel değildir.',
      'Makasın iki ağzı ortadaki bağlantı noktasında birbirini kesmektedir!'],
    [10, 8, 39, KONU_7, 'C', ['4', '3', '2', '1'],
      'Kareli zeminde: **[GH** (1 sol, 2 yukarı) ile **[AB** (3 sol, 6 yukarı = 1’e 2 oran) **paraleldir (2. doğru)**; **[EF** (1 sağ, 1 yukarı) ile **[CD** (1 sol, 1 yukarı) tam ters kare köşegenleri olduğundan **dik kesişir (3. doğru)**. 1 ve 4 yanlıştır; toplam **2 tanesi (C)** doğrudur.',
      'Kare köşegenlerinden giden [EF ve [CD birbirine 90° diktir; [AB ise (1,2) eğiminde olduğu için sadece [GH’ye paraleldir!'],
    [10, 9, 39, KONU_7, 'B', ['A) AB ⊥ CD', 'B) AB ⊥ [CD]', 'C) AB // CD', 'D) AB // [CD]'],
      '**AB doğrusu** parantezsiz `AB`, **CD doğru parçası** iki ucu kapalı `[CD]` ve **diklik** `⊥` sembolüyle gösterilir: **AB ⊥ [CD] (B)**.',
      'Doğru parçası olduğu için CD’nin her iki yanında kapalı köşeli parantez "[CD]" ve diklik sembolü "⊥" olmalıdır!'],

    // ==================== TEST 11 (10 SORU | s. 42–43) ====================
    [11, 1, 42, KONU_7, 'C', ['BOC ile DOC', 'COD ile AOC', 'AOC ile BOC', 'BOD ile AOB'],
      'Komşu açıların iç bölgeleri birbirine karışmamalıdır. **BOC** açısı **AOC** açısının kendi iç bölgesinde yer aldığı için komşu açı değildirler (**C**).',
      'Biri diğerinin içinde kalan açılar ortak kol taşısalar bile komşu açı olmazlar!'],
    [11, 2, 42, KONU_7, 'D', ['132', '90', '54', '48'],
      'Kesişen iki doğruda zıt yönlere bakan **COB (48°)** ile **AOD** açıları **ters açılardır** ve ölçüleri birbirine eşittir: **m(AOD) = 48° (D)**.',
      'Kesişen iki doğrunun oluşturduğu karşılıklı (ters) açıların ölçüleri her zaman birbirine eşittir!'],
    [11, 3, 42, KONU_7, 'C', ['115', '125', '135', '145'],
      'AOD ile BOC ters açılar olduğundan **▲ - 10° = 125°** eşitliği kurulur. Buradan **▲ = 125° + 10° = 135° (C)** bulunur.',
      'Ters açılar eşit olduğu için ▲ - 10 = 125 olur; 10’u çıkarmak yerine 125’in üzerine eklemelisin!'],
    [11, 4, 42, KONU_7, 'B', ['A) AOB ile COD komşu', 'B) FOA ile DOC ters', 'C) BOF ile EOC ters', 'D) DOE ile AOB komşu'],
      'A-O-D ve F-O-C iki kesişen doğru olduğundan bu iki doğrunun zıt yönlerinde oluşan **FOA** ile **DOC** açıları **ters açılardır (B doğru)**.',
      'Ters açı oluşması için her iki kolun da doğrusal uzantı yapması gerekir: F-O-C ve A-O-D tam iki kesişen doğrudur!'],
    [11, 5, 42, KONU_7, 'B', ['100', '140', '180', '220'],
      'Makas modelinde **DOA (70°)** ile **BOC** ters açılardır; yani **m(BOC) = 70°** olur. İkisinin toplamı **70° + 70° = 140° (B)** bulunur.',
      'DOA = 70° ve ters açısı BOC = 70° olduğundan ikisinin toplamı 70 + 70 = 140° eder!'],
    [11, 6, 43, KONU_7, 'A', ['36', '48', '54', '82'],
      '**■** açısı 108°’nin ters açısı olduğu için **■ = 108°**’dir. **▲** açısı ise 108°’nin komşu bütünleri olduğundan **▲ = 180° - 108° = 72°**’dir. Farkları: **108° - 72° = 36° (A)**.',
      'Üstteki ■ = 108° (ters açı), soldaki ▲ = 180° - 108° = 72° (komşu bütünler). Sonra 108’den 72’yi çıkar!'],
    [11, 7, 43, KONU_7, 'C', ['30', '40', '50', '60'],
      'Pusulada güney (S) **180°** yönünü, sağ alttaki ibre ise 120 ile 140’ın tam ortası olan **130°** yönünü göstermektedir. Aradaki açı **x = 180° - 130° = 50° (C)** bulunur.',
      'Güney (S) çizgisi 180°, ibre ise 130° üzerindedir: 180 - 130 = 50°!'],
    [11, 8, 43, KONU_7, 'B', ['50', '62', '68', '76'],
      'Ters açılardan üçgenin alt köşelerindeki iki iç açı **50°** ve **68°** olur. Üçgenin tepe iç açısı (ve onun ters açısı olan **▲**) **180° - (50° + 68°) = 180° - 118° = 62° (B)** bulunur.',
      'Alt köşelerdeki ters açıları üçgenin içine taşı: 50° + 68° = 118°, 180° - 118° = 62°!'],
    [11, 9, 43, KONU_7, 'D', ['56', '38', '24', '18'],
      '★ açısı 142°’nin komşu bütünleridir: **★ = 180° - 142° = 38°**. Üstteki AOD açısı 142°’nin ters açısı olduğu için **▲ + 86° = 142° ➔ ▲ = 56°**. Farkları: **56° - 38° = 18° (D)**.',
      'Önce ▲ = 142 - 86 = 56° ve ★ = 180 - 142 = 38° değerlerini ayrı ayrı bulup birbirinden çıkar!'],
    [11, 10, 43, KONU_7, 'C', ['A) e ile f ters açıdır', 'B) b ile a komşu açılardır', 'C) d ile c komşu açılardır', 'D) b ile d ters açılardır'],
      '📌 **Kitap Cevap Anahtarı Notu:** Yayınevi cevap anahtarında **C** şıkkı işaretlenmiştir (baskıda sağ kavşaktaki **b ile a** ters açı, sol kavşaktaki **f ile c** komşu bütünler, **d ile f** ters açıdır; dizgide C şıkkında f yerine d harfi basılmıştır).',
      'Sağ kavşakta b ile a ters açılardır; yayınevi anahtarına göre bu soruda C şıkkı tanımlıdır!'],

    // ==================== TEST 12 (6 SORU | s. 44–45) ====================
    [12, 1, 44, KONU_7, 'D', ['A) ABD ile DBC komşu', 'B) ABG ile DBC ters', 'C) ABD ile GBC ters', 'D) FDE ile EBC komşu'],
      'Komşu açıların **köşe noktaları ortak** olmalıdır. **FDE** açısının köşesi **D**, **EBC** açısının köşesi ise **B** olduğu için komşu açı olamazlar (**D yanlış**).',
      'Köşeleri farklı noktalarda (biri D, biri B) olan iki açı komşu açı olamaz!'],
    [12, 2, 44, KONU_7, 'B', ['30', '40', '50', '60'],
      'İletkide **m(DBC) = 50°** okunur; ters açısı olan **m(ABF) = 50°**’dir. [BE ⊥ AC olduğundan alt sol kısım **m(ABE) = 90°**’dir. Buradan **m(EBF) = 90° - 50° = 40° (B)** bulunur.',
      'Sağ üstteki 50°’nin ters açısı sol altta 50°’dir; 90° dik açıdan 50°’yi çıkarırsan EBF = 40° kalır!'],
    [12, 3, 44, KONU_7, 'B', ['A) ABC ile KCG komşu', 'B) m(KCG) = 60°', 'C) m(ECF) = 60°', 'D) BCD ile GCF komşu'],
      'Mavi hat (K-C-E) ile bordo hat (D-C-G) C istasyonunda doğrusal kesişmektedir. **DCE (60°)** ile **KCG** ters açılar olduğundan **m(KCG) = 60° (B)** doğrudur (m(ECF) ise 30°’nin ters açısı olup 30°’dir).',
      'Mavi ve bordo tren hatlarının kesişimine bak: Sağ üstteki 60° ile sol alttaki KCG ters açılardır!'],
    [12, 4, 45, KONU_7, 'C', ['20', '25', '30', '35'],
      'A-C-E ve D-C-B doğrusal yolları C’de kesiştiği için **m(BCE) = m(ACD) = 85°** (ters açı) olur. Buradan **m(BCF) = 85° - 55° = 30° (C)** bulunur.',
      'Soldaki 85°’nin tam karşısındaki BCE açısı da 85°’dir: 85° - 55° = 30°!'],
    [12, 5, 45, KONU_7, 'B', ['0', '5', '10', '15'],
      'Doğrusal uçurtma iplerinin kesişiminde **■** açısı **70°**’nin ters açısı (**■ = 70°**), **▲** açısı ise **65°**’nin ters açısıdır (**▲ = 65°**). Farkları: **70° - 65° = 5° (B)**.',
      'Her ipi dümdüz takip et: 70°’nin tam karşısında ■ = 70°, 65°’nin tam karşısında ▲ = 65° var!'],
    [12, 6, 45, KONU_7, 'D', ['A (Ütü masası ayakları)', 'B (Rüzgâr gülü kanatları)', 'C (Makas)', 'D (Kitap kapağı)'],
      'Ütü masası, yel değirmeni kanatları ve makasta iki doğru kesişerek **ters açılar** oluşturur; **kitap sayfaları (D)** tek bir sırt kenarından çıkan **komşu açılar** oluşturur, ters açı yoktur.',
      'Ters açı oluşması için çizgilerin X şeklinde kesişip karşı tarafa geçmesi gerekir!'],

    // ==================== TEST 13 (10 SORU | s. 48–49) ====================
    [13, 1, 48, KONU_7, 'D', ['A) AOB ile COB tümler', 'B) COD ile AOC komşu bütünler', 'C) BOA ile DOE ters', 'D) EOA ile AOC komşu tümler'],
      '[OC ⊥ AD olduğundan **m(AOC) = 90°**’dir. **EOA** geniş açısı ile 90°’lik **AOC** açısının toplamı 90°’den çok büyüktür; komşu tümler olamazlar (**D yanlış**).',
      'Komşu tümler iki açının toplamı 90° olmalıdır; oysa AOC tek başına zaten 90°!'],
    [13, 2, 48, KONU_7, 'C', ['A) 20° - 44° - 155°', 'B) 44° - 155° - 20°', 'C) 44° - 20° - 155°', 'D) 20° - 70° - 155°'],
      '1. satır: **▲ = 90° - 46° = 44°**. 2. satır: Tümleri 70° olan açı **■ = 90° - 70° = 20°**. 3. satır: Tümleri 65° olan açı **90° - 65° = 25°**, bütünleri ise **● = 180° - 25° = 155°** -> **C**.',
      '3. satırda önce açının kendisini bul (90 - 65 = 25°), sonra 180°’den çıkararak bütünlerini hesapla (155°)!'],
    [13, 3, 48, KONU_7, 'B', ['40', '50', '60', '70'],
      'COD ile DOA (140°) komşu bütünler olduğundan **m(COD) = 180° - 140° = 40°**’dir. DOC (40°) ile BOC komşu tümler (toplamı 90°) olduğundan **m(BOC) = 90° - 40° = 50° (B)** bulunur.',
      'Adım 1: Bütünlerden 180 - 140 = 40° (COD). Adım 2: Tümlerden 90 - 40 = 50° (BOC)!'],
    [13, 4, 48, KONU_7, 'D', ['15', '18', '72', '75'],
      'Küçük açıya **1 kat**, büyük açıya **5 kat** dersek toplam **6 kat = 90°** (tümler) olur. Küçük açı **90° ÷ 6 = 15°**, büyük açı ise **15° × 5 = 75° (D)** bulunur.',
      '1 kat kendisi + 5 kat büyüğü = 6 kat! 90’ı 5’e değil 6’ya bölmelisin (15°), sonra büyük açı için 5 ile çarp (75°)!'],
    [13, 5, 48, KONU_7, 'A', ['45', '60', '120', '135'],
      'Küçük açı **1 kat**, büyük açı **3 kat** olmak üzere toplam **4 kat = 180°** (bütünler) olur. Küçük açı **180° ÷ 4 = 45° (A)** bulunur.',
      '1 kat + 3 kat = 4 kat = 180°! 180 ÷ 4 = 45° küçük açıyı verir.'],
    [13, 6, 49, KONU_7, 'C', ['A) e ile d ters', 'B) c ile b komşu bütünler', 'C) a ile e komşu tümler', 'D) a ile b eş açılar'],
      '**a** açısı alt kavşakta, **e** açısı üst kavşaktadır; köşeleri farklı olduğu için komşu değildirler ve paralel sokaklardan dolayı birbirine **eş (yöndeş)** açılardır, tümler olmak zorunda değildir (**C yanlış**).',
      'Farklı kavşaklardaki a ve e açılarının ortak köşesi yoktur; bu yüzden komşu açı olamazlar!'],
    [13, 7, 49, KONU_7, 'B', ['A) Yeşil - Sarı', 'B) Sarı - Yeşil', 'C) Mavi - Mor', 'D) Sarı - Mor'],
      'Tümler açıları bulalım: Mavi **90-48=42°**, Yeşil **90-53=37° (en küçük ➔ en aşağıda)**, Mor **90-41=49°**, Sarı **90-39=51° (en büyük ➔ en yukarıda)**. Doğru eşleşme **Yukarıda: Sarı, Aşağıda: Yeşil (B)**.',
      'Açının kendisi küçüldükçe 90°’ye tamamlayan TÜMLERİ büyür! En küçük açı 39° (Sarı) en büyük tümlere (51°) sahiptir.'],
    [13, 8, 49, KONU_7, 'A', ['195°', '188°', '176°', '162°'],
      '**▲** = 20°’nin tümleri = **90° - 20° = 70°**. **■** = 78°’nin bütünleri = **180° - 78° = 102°**. **●** = 157°’nin bütünleri = **180° - 157° = 23°**. Toplamları: **70° + 102° + 23° = 195° (A)**.',
      'Okların üzerindeki kelimelere dikkat: Birincisi TÜMLER (90-20=70), diğer ikisi BÜTÜNLER (180-78=102 ve 180-157=23)!'],
    [13, 9, 49, KONU_7, 'C', ['A) + + + +', 'B) - + + +', 'C) - + + -', 'D) + - + -'],
      '1) 55°’nin ters açısı 55°’dir, 35° değil (**-**). 2) 23° + 67° = 90° tümler (**+**). 3) 60°’nin eş açısı 60° (**+**). 4) 180° - 147° = **33°** eder, 43° değil (**-**). Sonuç: **- , + , + , - (C)**.',
      'Son satırdaki çıkarma tuzağına dikkat: 147 + 43 = 190° yapıyor! 180 - 147 = 33° olmalıydı.'],
    [13, 10, 49, KONU_7, 'D', ['75', '105', '125', '155'],
      'İletkide [LK kolu **115°**, [LM kolu **50°** üzerindedir: **m(KLM) = 115° - 50° = 65°**. 65°’nin tümleri **90° - 65° = 25°**, 25°’nin bütünleri ise **180° - 25° = 155° (D)** bulunur.',
      'Önce iki kol arasındaki farktan açıyı bul: 115° - 50° = 65°. Sonra tümleri (25°) ve onun bütünleri (155°)!'],

    // ==================== TEST 14 (9 SORU | s. 50–51) ====================
    [14, 1, 50, KONU_7, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '**30° ↔ 60°** (en alttaki), **50° ↔ 40°** (ortadaki) ve **75° ↔ 15°** (en üstteki) ile eşleştiğinde üç çizgi ortada simetrik kesişir ve **B şıkkındaki** desen oluşur.',
      'Toplamları 90° olacak şekilde eşleştir: 30→60, 50→40, 75→15!'],
    [14, 2, 50, KONU_7, 'C', ['45°', '60°', '90°', '100°'],
      'Bütünler iki eşit açının toplamı 180° olacağından **180° ÷ 2 = 90° (C)** bütünleri kendisine eşit olan açıdır (45° tümleri kendisine eşit olan açıdır!).',
      'Tümleri ile karıştırma: Tümleri kendisine eşit olan 45°, BÜTÜNLERİ kendisine eşit olan 90°’dir!'],
    [14, 3, 50, KONU_7, 'B', ['63', '73', '83', '93'],
      'Komşu tümler açıların toplamı **90°**’dir: **m(DBA) = 90° - 17° = 73° (B)**.',
      '90’dan 17 çıkarırken onluk bozmaya dikkat: 90 - 17 = 73°!'],
    [14, 4, 50, KONU_7, 'D', ['55', '125', '135', '145'],
      'Komşu bütünler açıların toplamı **180°**’dir: **m(KLN) = 180° - 35° = 145° (D)**.',
      'Komşu bütünler 180°’ye tamamlar: 180 - 35 = 145°!'],
    [14, 5, 50, KONU_7, 'C', ['75', '65', '55', '45'],
      'Komşu bütünler açıların toplamı **180°**’dir: **m(DBA) = 180° - 125° = 55° (C)**.',
      '180° - 125° = 55° bulunur!'],
    [14, 6, 50, KONU_7, 'D', ['a ile b', 'b ile c', 'c ile d', 'e ile d'],
      'Dikdörtgenin düz kenarı üzerinde yan yana komşu doğru açı (180°) oluşturan **e ile d** açıları birbirinin **bütünleridir (D)**.',
      'Düz bir kenar çizgisi üzerinde yan yana tam 180° oluşturan çifti seçmelisin: e ile d!'],
    [14, 7, 51, KONU_7, 'B', ['42', '48', '132', '148'],
      'Üst kavşaktaki **48°**’nin ters açısı sol altta 48°’dir; Matematik Sokak ile Full Sokak paralel olduğu için alt kavşaktaki aynı yönlü **a = 48° (B)** olur.',
      'Paralel iki yolu kesen doğruda aynı yöne bakan dar açılar birbirine eşittir: a = 48°!'],
    [14, 8, 51, KONU_7, 'A', ['45', '75', '115', '135'],
      'Dikdörtgen kâğıdın üst ve alt kenarları paraleldir. Üstteki 135°’nin komşu bütünleri olan dar açı **180° - 135° = 45°** olup alttaki **b = 45° (A)** açısına eşittir.',
      'b açısı dar açıdır! 135° geniş açının bütünleri olan 180° - 135° = 45°’ye eşittir.'],
    [14, 9, 51, KONU_7, 'A', ['70', '90', '110', '130'],
      'İletkide ip soldaki 0°’dan itibaren **70°** çizgisinden geçmektedir (üst sol dar açı 70°). Çubuklar paralel olduğu için iç ters konumundaki dar açı **m(ABC) = 70° (A)** bulunur.',
      'ABC açısı dar açıdır (Z kuralı / paralel çubukların eş dar açıları): İletkideki 70° ölçüsüne eşittir!'],

    // ==================== TEST 15 (11 SORU | s. 54–55) ====================
    [15, 1, 54, KONU_8, 'C', ['5', '4', '3', '2'],
      'Kapalı bir çokgen oluşturmak için doğrusal olmayan en az **3** noktaya (üçgen) ihtiyaç vardır (**C**).',
      '2 nokta sadece bir doğru parçası oluşturur; kapalı bölge (çokgen) en az 3 noktayla başlar!'],
    [15, 2, 54, KONU_8, 'B', ['İki', 'Köşegen', 'Köşe', 'Kenar'],
      '1. boşluk **köşe** (veya kenar), 2. boşluk **iki** (dörtgende 2 köşegen vardır), 3. boşluk **kenar** (veya köşe) olur. **Köşegen (B)** kelimesi açıkta kalır.',
      'Bir dörtgende 2 tane köşegen vardır; kenar, köşe ve iç açı sayıları ise birbirine eşittir!'],
    [15, 3, 54, KONU_8, 'A', ['Üçgen', 'Dörtgen', 'Beşgen', 'Yedigen'],
      '**Üçgenin** tüm köşeleri birbirine komşu (ardışık) olduğu için birleştirilebilecek komşu olmayan köşesi, yani **köşegeni yoktur (A)**.',
      'Köşegen komşu olmayan iki köşeyi birleştirir; üçgende komşu olmayan köşe bulunmaz!'],
    [15, 4, 54, KONU_8, 'C', ['4', '3', '2', '1'],
      'Köşegen, çokgenin **komşu olmayan iki köşesini** birleştirmelidir (kenar ortasına giden çizgiler köşegen değildir). Şekiller incelendiğinde yalnızca **2 tanesinde (C)** köşegen iki köşe arasına doğru çizilmiştir.',
      'Çizginin her iki ucunun da kenar ortasına değil, tam KÖŞE noktalarına değip değmediğine bak!'],
    [15, 5, 54, KONU_8, 'B', ['8', '7', '6', '5'],
      '4 kenarlı bir karenin 3 ayrı köşesinden küçük üçgenler kesilip atıldığında, kesilen her köşede 1 yeni kenar oluşur: **4 + 3 = 7 kenarlı (B)** bir çokgen elde edilir.',
      'Karenin bir köşesini düz kesersen o köşe yerine 1 yeni kenar gelir; 3 köşe kesilince 4 + 3 = 7 kenar olur!'],
    [15, 6, 54, KONU_8, 'C', ['ABD üçgeni', 'ADEF dörtgeni', 'ABDE dörtgeni', 'ABEF dörtgeni'],
      '[AD]’nin köşegen olması için A ve D harfleri çokgen isminde yan yana (komşu) olmamalıdır. **ABDE dörtgeninde (C)** kenarlar [AB], [BD], [DE], [EA] olup **[AD] köşegendir**.',
      'Çokgen harflerini sırayla okuduğunda A ile D yan yana geliyorsa kenar, arada başka harf varsa köşegendir!'],
    [15, 7, 55, KONU_8, 'D', ['ABCDE beşgeni', 'ABCD dörtgeni', 'BCA üçgeni', 'AEDC dörtgeni'],
      'A, B ve C noktaları aynı yatay doğru üzerindedir (doğrusaldır); bu yüzden üçü birden ayrı çokgen köşesi olamaz. B noktası [AC] kenarı üzerinde kalacak şekilde **AEDC dörtgeni (D)** oluşturulabilir.',
      'Aynı düz çizgi üzerindeki A, B, C noktalarından B köşe olamaz; köşeler A, E, D ve C seçilmelidir!'],
    [15, 8, 55, KONU_8, 'B', ['K ile P', 'L ile R', 'M ile S', 'L ile S'],
      'Dikdörtgenin yatay kenarı **8 birimdir**. Soldan 4. birimdeki tam orta noktalar olan **L ile R (B)** birleştirilip kesilirse birbirinin tıpatıp aynısı iki dikdörtgen elde edilir.',
      'Kareleri saydığında [AD] kenarı 8 birimdir; tam ortası olan 4. birimdeki L ve R noktalarından kesmelisin!'],
    [15, 9, 55, KONU_8, 'C', ['6', '5', '4', '3'],
      'Kırılan cam parçalarının her birinin düz kenar sayıları sayıldığında **4 kenarlı (dörtgen)** olan parça sayısı **4 tanedir (C)**.',
      'Üçgen (3 kenarlı) ve beşgen (5 kenarlı) parçaları ayırıp yalnızca 4 kenarı olan bölgeleri say!'],
    [15, 10, 55, KONU_8, 'A', ['6', '7', '8', '9'],
      'İkiye katlanmış A4 kâğıdı Şekil II’deki kesikli çizgilerden kesilip çıkan üçgenler atıldığında ve kat tekrar açıldığında simetrik **6 kenarlı bir çokgen (altıgen - A)** oluşur.',
      'Kat çizgisinin simetri ekseni olduğunu düşün: Sağda oluşan eğik kenarların simetriği solda da açılır ve altıgen oluşur!'],
    [15, 11, 55, KONU_8, 'D', ['108', '96', '84', '72'],
      'Düzgün beşgenin 5 iç açısı birbirine eşittir: **540° ÷ 5 = 108°** (bir iç açı). Doğrusal kenar uzantısındaki **a** açısı 108°’nin komşu bütünleri olduğundan **a = 180° - 108° = 72° (D)** bulunur.',
      '108° beşgenin İÇ açısıdır; soruda dışarıdaki bütünler açı (a = 180° - 108° = 72°) soruluyor!'],

    // ==================== TEST 16 (10 SORU | s. 56–57) ====================
    [16, 1, 56, KONU_8, 'C', ['A (5-5-3 üçgen)', 'B (6-7-8 üçgen)', 'C (4-4-4-4 kare)', 'D (6-2-6-2 dikdörtgen)'],
      'Hem tüm kenar uzunlukları (4 cm) hem de tüm iç açıları (90°) birbirine eşit olan **kare (C)** bir **düzgün çokgendir**.',
      'Dikdörtgenin açıları eşit ama kısa ve uzun kenarları farklıdır; düzgün dörtgen KAREDİR!'],
    [16, 2, 56, KONU_8, 'D', ['10', '8', '7', '5'],
      'Bir beşgenin tüm köşegenleri çizildiğinde içeride 5 uçlu yıldız oluşur; toplam **5 tane (D)** köşegeni vardır.',
      'Beşgende her köşeden 2 köşegen çıkar, karşılıklı sayıldığı için (5 × 2) ÷ 2 = 5 köşegen vardır!'],
    [16, 3, 56, KONU_8, 'A', ['16', '21', '27', '36'],
      'Her çokgende **Kenar = Köşe = İç açı sayısı** (A = B = C) birbirine eşittir; bu yüzden **A + B + C** toplamı mutlaka **3’ün katı** olmalıdır. **16** sayısı 3’e tam bölünmediği için olamaz (**A**).',
      '21 (yedigen: 7+7+7), 27 (dokuzgen: 9+9+9) ve 36 (onikigen: 12+12+12) olur ama 16 üç eşit tam sayının toplamı olamaz!'],
    [16, 4, 56, KONU_8, 'B', ['1', '2', '3', '4'],
      'H noktası [CD] kenarının üzerindedir, köşe değildir! **Berat** (6 köşesi var: A,B,C,D,E,F ➔ **Doğru**) ve **Eren** ([AD] köşegendir ➔ **Doğru**). Atlas (altıgende bir köşeden 4 değil 3 köşegen çizilir ➔ Yanlış), İlke (H köşe olmadığı için [AH] köşegen değildir ➔ Yanlış). **2 tanesi (B)** doğrudur.',
      'Çok güzel bir tuzak: H noktası kırılma yapmayan düz [CD] kenarı üzerinde olduğu için köşe sayılmaz!'],
    [16, 5, 56, KONU_8, 'B', ['[AB] ile [AC]', '[BC] ile [AD]', '[AD] ile [DC]', '[BC] ile [AC]'],
      'Noktalar birleştirildiğinde dış çerçevede A-C-D-B dörtgeni, içeride ise karşılıklı köşeleri birleştiren **[BC] ile [AD] köşegenleri (B)** oluşur.',
      'Üstteki A ile alttaki D, soldaki B ile sağdaki C karşılıklı köşelerdir; bunları birleştiren çizgiler köşegendir!'],
    [16, 6, 57, KONU_8, 'D', ['Dörtgen', 'Beşgen', 'Altıgen', 'Yedigen'],
      'İki eşkenar üçgenin toplam **3 + 3 = 6 kenarı** vardır. Kesişim bölgesinin her kenarı bu 6 kenardan birinin parçası olacağı için en fazla **altıgen (6 kenar)** oluşabilir; **yedigen (D)** elde edilemez.',
      'Toplam 6 kenarı olan iki üçgen kesiştiğinde 7 kenarlı bir şekil (yedigen) çıkması imkânsızdır!'],
    [16, 7, 57, KONU_8, 'D', ['üçgen - üçgen', 'üçgen - beşgen', 'dörtgen - dörtgen', 'dörtgen - beşgen'],
      'Bir kare tek bir düz çizgiyle kesildiğinde; köşegenden kesilirse **üçgen-üçgen**, bir köşesi kesilirse **üçgen-beşgen**, karşılıklı kenarlardan kesilirse **dörtgen-dörtgen** oluşur. Ancak **dörtgen - beşgen (D)** oluşamaz.',
      'Kareden beşgen çıkarmak için kesimin komşu iki kenardan geçmesi gerekir; o zaman diğer parça dörtgen değil üçgen olur!'],
    [16, 8, 57, KONU_8, 'C', ['4', '5', '6', '7'],
      'Şekilde bir köşeden **3 tane köşegen** çizilmiş ve çokgen **4 üçgene** ayrılmıştır. Bir köşeden (n - 3) köşegen çizildiğine göre **n = 3 + 3 = 6 kenarlıdır (C)**.',
      'Pratik kural: Bir köşeden çizilen tüm köşegenler çokgeni kaç üçgene ayırdıysa 2 fazlası kenar sayısını verir (4 + 2 = 6)!'],
    [16, 9, 57, KONU_8, 'D', ['200', '240', '280', '320'],
      'Düzgün sekizgenin **8 eş kenarı** vardır: **8 × 40 cm = 320 cm (D)**.',
      'DUR levhası sekizgendir (8 kenar): 8 × 40 = 320 cm!'],
    [16, 10, 57, KONU_8, 'B', ['30', '60', '90', '100'],
      'Düzgün altıgenin bir iç açısı **120°**’dir (veya simetriden üst parça ikizkenar yamuktur ve 60° ile a eş/bütünler simetrisindedir): [FC] simetri köşegeni 120°’lik iç açıyı iki eş parçaya böldüğü için **a = 120° ÷ 2 = 60° (B)** bulunur.',
      'Düzgün altıgende karşılıklı köşeleri birleştiren [FC] tam simetri eksenidir; sol taraf 60° ise sağdaki a açısı da 60°’dir!'],

    // ==================== TEST 17 (9 SORU | s. 60–61) ====================
    [17, 1, 60, KONU_9, 'D', ['A (ABC)', 'B (DEF)', 'C (KLM)', 'D (PRS)'],
      'A şıkkı B köşesinde **dik açılı**, B ve C şıkları alt köşelerinde **geniş açılıdır**. Tüm iç açıları 90°’den küçük olan **D şıkkındaki PRS üçgeni dar açılıdır**.',
      'Dar açılı üçgende üç açının ÜÇÜ DE 90°’den küçük olmalıdır!'],
    [17, 2, 60, KONU_9, 'B', ['A (ABC)', 'B (DEF)', 'C (KLM)', 'D (PRS)'],
      '**B şıkkındaki DEF üçgeninde** [DE] yatay, [EF] dikey kare çizgileri üzerinde olduğu için E köşesi tam **90° dik açıdır**.',
      'Kareli kâğıtta biri tam yatay, diğeri tam dikey olan iki kenar 90° dik açı oluşturur (DEF üçgeni)!'],
    [17, 3, 60, KONU_9, 'B', ['A (30°-80°-70°)', 'B (70°-20°-90°)', 'C (10°-85°-85°)', 'D (60°-60°-60°)'],
      'A, C ve D üçgenlerinin tüm açıları 90°’den küçük (**dar açılı üçgen**); **B şıkkında** verilmeyen F açısı **180° - (70° + 20°) = 90°** olduğundan **dik açılı üçgendir (B)**.',
      'B şıkkında verilmeyen üçüncü açıyı mutlaka hesapla: 70° + 20° = 90°, 180° - 90° = 90° (dik açılı üçgen)!'],
    [17, 4, 60, KONU_9, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '**A şıkkında** verilmeyen C açısı **180° - (70° + 40°) = 70°** bulunur. İki açısı birbirine eşit (**70° ve 70°**) olduğu için **ikizkenar üçgendir (A)**.',
      'Üçüncü açıları bulduğumuzda: A(70,40,70 -> İkizkenar!), B(60,70,50), C(90,40,50), D(55,65,60).'],
    [17, 5, 61, KONU_9, 'C', ['[DC', '[BD]', '[CA]', 'DE'],
      'Üçgenin kenarları ışın veya doğru değil **doğru parçası** olmalıdır. Açık kalan A ve C uçlarını birleştiren **[CA] doğru parçası (C)** çizilirse ABC üçgeni tamamlanır.',
      'Işın ([DC) ve doğru (DE) sonsuza uzar; kapalı ABC üçgeni için [CA] doğru parçası gerekir!'],
    [17, 6, 61, KONU_9, 'A', ['6', '5', '4', '3'],
      'Tepe noktası A olan üçgenler: Tekli (**ABC, ACD, ADE** ➔ 3 adet), ikili birleşik (**ABD, ACE** ➔ 2 adet) ve en büyük üçgen (**ABE** ➔ 1 adet) olmak üzere toplam **3 + 2 + 1 = 6 farklı üçgen (A)** vardır.',
      'Sadece yan yana 3 küçük üçgeni sayma; ikili birleşenleri (2) ve en dıştaki büyük üçgeni (1) de ekle: 3 + 2 + 1 = 6!'],
    [17, 7, 61, KONU_9, 'D', ['A) Dar açılı ikizkenar olur', 'B) Dik açılı çeşitkenar olur', 'C) Geniş açılı ikizkenar olur', 'D) Dik açılı eşkenar olur'],
      'Eşkenar üçgenin üç açısı da **60° (dar açı)** olmak zorundadır; içinde 90° dik açı bulunamayacağı için **"Dik açılı bir üçgen eşkenar olabilir" (D)** yanlıştır.',
      'Eşkenar üçgenin açıları her zaman 60°-60°-60°’dir; asla 90° dik açı içeremez!'],
    [17, 8, 61, KONU_9, 'D', ['D ve B', 'C ve E', 'D ile F', 'C ile B'],
      'A’dan D’ye inen çizgi tabana diktir (90°). A noktası D’nin solundaki **C ile B (D)** noktalarıyla birleştirilirse oluşan **ACB açısı 90°’den büyük (geniş açı)** olur.',
      'D noktası 90° dik hizadır! Her iki noktayı da D’nin aynı tarafından (C ile B) seçersen içerdeki C köşesi geniş açı olur.'],
    [17, 9, 61, KONU_9, 'D', ['Eşkenar üçgen', 'Dik açılı üçgen', 'Dar açılı üçgen', 'Geniş açılı üçgen'],
      'Saat **12.25**’te akrep 12’yi biraz geçmiş, yelkovan 5 üzerindedir; merkezdeki açı 90°’den büyük (yaklaşık 137,5°) olduğu için oluşan üçgen **geniş açılı üçgendir (D)**.',
      'Saatte 12 ile 3 arası 90°’dir; yelkovan 5’e indiği için aradaki açı 90°’yi geçer ve geniş açılı üçgen oluşur!'],

    // ==================== TEST 18 (10 SORU | s. 62–63) ====================
    [18, 1, 62, KONU_9, 'D', ['42° - 80° - 56°', '18° - 112° - 40°', '10° - 50° - 110°', '37° - 59° - 84°'],
      'Bir üçgenin iç açıları toplamı tam **180°** olmalıdır: **37° + 59° + 84° = 180° (D)** (A=178°, B=170°, C=170°).',
      'Üç açıyı topladığında tam 180° veren seçeneği bulmalısın: 37 + 59 = 96, 96 + 84 = 180°!'],
    [18, 2, 62, KONU_9, 'C', ['85° - 80° - 15°', '100° - 40° - 40°', '75° - 80° - 35°', '1° - 20° - 159°'],
      'C şıkkındaki açıların toplamı **75° + 80° + 35° = 190°** yaptığı için (180°’yi geçtiği için) bir üçgenin iç açıları **olamaz (C)**.',
      '75 + 80 + 35 = 190° ediyor; üçgenin iç açıları toplamı 180°’den farklı olamaz!'],
    [18, 3, 62, KONU_9, 'B', ['140° ve 22°', '113° ve 39°', '82° ve 70°', '67° ve 85°'],
      'Verilmeyen iki açının toplamı **180° - 28° = 152°** olmalı ve üçgen **geniş açılı** olduğu için açılardan biri 90°’den büyük olmalıdır: **113° + 39° = 152°** ve 113° > 90° (**B**).',
      'Hem toplamları 152° olmalı (A şıkkı 162° olduğu için elenir) hem de geniş açılı dediği için biri 90°’den büyük olmalı!'],
    [18, 4, 62, KONU_9, 'C', ['A) Dik - Geniş - Dar', 'B) Geniş - Dar - Dik', 'C) Dar - Geniş - Dik', 'D) Geniş - Dik - Dar'],
      'Şekilde **A üçgeni Dik Açılı** (sağ köşede kare köşegenleri dik kesişir), **B üçgeni Geniş Açılı**, **C üçgeni Dar Açılıdır**. Tablodaki sütun sırası **C - B - A** olduğundan doğru şık **Dar Açılı - Geniş Açılı - Dik Açılı (C)** olur!',
      'Tablo başlık sırasına çok dikkat et: A-B-C değil, C - B - A sırasıyla sorulmuş!'],
    [18, 5, 62, KONU_9, 'B', ['Çeşitkenar üçgen', 'İkizkenar üçgen', 'Eşkenar üçgen', 'Dik açılı üçgen'],
      '**|AB| = 5 cm** ve **|AC| = 5 cm** olmak üzere iki kenar uzunluğu birbirine eşit olduğu için **İkizkenar üçgendir (B)**.',
      'Üç kenardan ikisi eşit (5 cm ve 5 cm) olduğunda üçgen ikizkenar üçgen adını alır!'],
    [18, 6, 63, KONU_9, 'A', ['55', '65', '75', '85'],
      'ABC **eşkenar üçgen** olduğundan her bir iç açısı **60°**’dir (**m(ACB) = 60°**). B, C, D doğrusal (**180°**) ve sağdaki açı dik/komşu ilişkisiyle (60° + 65° = 125°) verildiğinden **m(ECA) = 180° - 125° = 55°** (veya diklikten **90° - 60° + 25° = 55° -> A**) bulunur.',
      'Eşkenar üçgenin köşesine hemen 60° yazmayı unutma! Doğrusal B-C-D çizgisi üzerinde toplam 180°’ye tamamla.'],
    [18, 7, 63, KONU_9, 'C', ['55°', '45°', '35°', '25°'],
      'Askı tahtasının alt kenarı doğrusaldır (180°): İpin tepe açısı **180° - (30° + 45°) = 105°** olur. Oluşan üçgende iç açılar toplamı 180° olduğundan **a = 180° - (105° + 40°) = 35° (C)** bulunur.',
      '1. Adım: Askıdaki doğru açıdan üçgenin tepe açısını bul (180 - 75 = 105°). 2. Adım: Üçgenden 180 - (105 + 40) = 35°!'],
    [18, 8, 63, KONU_9, 'A', ['96', '84', '72', '42'],
      '**|AB| = |BC|** verildiğine göre tepe noktası **B**’dir ve A ile C taban açıları birbirine eşittir: **m(BAC) = m(BCA) = 42°**. Tepe açısı **m(ABC) = 180° - (42° + 42°) = 96° (A)** bulunur.',
      'Hangi iki kenar eşitse (AB ve BC), ortak harf olan B tepe açısıdır! Eşit olanlar A=42° ve C=42° taban açılarıdır.'],
    [18, 9, 63, KONU_9, 'D', ['38', '37', '36', '35'],
      'A ve B açılarının toplamı **180° - 108° = 72°**’dir. Eşit olsalardı 36° ve 36° olurlardı; ancak **m(A) > m(B)** şartı olduğundan A en az 37°, **B ise en fazla 35° (D)** alabilir.',
      '36° verirsen A da 36° olur ve A > B şartı sağlanmaz! Bu yüzden B en fazla 35° (A = 37°) olabilir.'],
    [18, 10, 63, KONU_9, 'C', ['Mavi', 'Pembe', 'Yeşil', 'Siyah'],
      'Kareli zeminde **Mavi** (2’ye 4), **Pembe** (4’e 2) ve **Siyah** (2’ye 4) parçalarının üçü birbirine eşittir ve eşkenar üçgen oluşturur. **1 birime 4 birim** olan **Yeşil (C)** doğru parçası farklı uzunlukta olduğu için açıkta kalır.',
      'Parçaların yatay-dikey kare farklarını say: Mavi, Pembe ve Siyah (2,4) iken Yeşil (1,4) birimdir!'],

    // ==================== TEST 19 (7 SORU | s. 66–67) ====================
    [19, 1, 66, KONU_10, 'B', ['Eşkenar üçgendir', 'İkizkenar üçgendir', 'm(B) = m(C)', 'Çeşitkenar üçgendir'],
      'A ve B merkezli çemberlerin yarıçapları eşit olduğundan **|AC| = |BC| = r** olur (ancak çemberler birbirinin merkezinden geçmediği için |AB| farklıdır). Dolayısıyla ABC **İkizkenar üçgendir (B)**.',
      'Çemberler birbirinin merkezinden geçmiyorsa eşkenar değil, |AC|=|BC| olan İKİZKENAR üçgen oluşur!'],
    [19, 2, 66, KONU_10, 'C', ['40', '95', '100', '105'],
      'E ve F merkezli eş çemberlerde **|EB| = |FB| = r** olduğu için EBF ikizkenar üçgendir (tepe köşesi B!). Taban açıları eşittir: **m(BEF) = m(BFE) = 40°**. Buradan **m(EBF) = 180° - (40° + 40°) = 100° (C)** bulunur.',
      '|BE| ve |BF| eş yarıçaplar olduğu için taban açıları E=40° ve F=40°’dir; B tepe açısı 180 - 80 = 100° olur!'],
    [19, 3, 66, KONU_10, 'D', ['A) Eşkenar üçgendir', 'B) |KM| = |ML| = |KL|', 'C) m(M)=m(K)=m(L)=60°', 'D) KLM dik üçgendir'],
      'Eş yarıçaplı K ve L merkezli çemberler birbirinin merkezinden geçtiği için üç kenar da yarıçapa eşittir (**eşkenar üçgen**, açıları 60°). **"KLM dik üçgendir" (D)** yanlıştır.',
      'Birbirinin merkezinden geçen eş iki çember her zaman 60°-60°-60° EŞKENAR üçgen oluşturur!'],
    [19, 4, 66, KONU_10, 'C', ['8', '10', '12', '16'],
      'O ve A merkezli 4 cm yarıçaplı çemberler birbirinin merkezinden geçtiği için **|OA| = |OB| = |AB| = 4 cm** eşkenar üçgeni oluşur. Çevresi **4 + 4 + 4 = 12 cm (C)**’dir.',
      'Üç kenarın üçü de yarıçap olan 4 cm’ye eşittir: 3 × 4 = 12 cm!'],
    [19, 5, 67, KONU_10, 'A', ['Çeşitkenar üçgendir', 'İkizkenar üçgendir', 'Eşkenar üçgendir', '|AC| = |CB|'],
      'Yarıçapları birbirinden farklı iki çember birbirinin merkezinden geçmeden kesiştiğinde üç kenar uzunluğu da farklı olur; ABC **Çeşitkenar üçgendir (A)**.',
      'Yarıçaplar farklı ve merkezden geçme yoksa üç kenarın üçü de farklı uzunluktadır!'],
    [19, 6, 67, KONU_10, 'D', ['İkizkenar üçgendir', 'Çevresi 16 cm’dir', '|KN| = |KL|', 'Çeşitkenar üçgendir'],
      '**(|KN| = 6 cm** ve **|LN| = 4 cm** olup çemberler birbirinin merkezinden geçmediği için |KL| uzunluğu da farklıdır (6 cm’den büyük). Dolayısıyla KLN **Çeşitkenar üçgendir (D)**.',
      '|KL| mesafesi 6 cm’den bile uzundur; kenarlar (6 cm, 4 cm ve |KL|) farklı olduğundan çeşitkenar üçgendir!'],
    [19, 7, 67, KONU_10, 'B', ['2', '3', '4', '5'],
      '1. şekilde B noktası A merkezli çemberin üzerindedir (**|AB| = |AC| ➔ ABC ikizkenar**, **Defne Doğru**; eşit açılar B ve C’dir, Ali Yanlış). 2. şekilde eş çemberler merkezlerden geçer (**NKL eşkenar**, **Mehmet Doğru**; açıları 60° olduğu için **m(L)=m(K) Öykü Doğru**). Toplam **3 tanesi (B)** doğrudur.',
      'Defne, Mehmet ve Öykü’nün ifadeleri doğru (3 adet); Ali yanlış açıları eşitlemiş, Bilge ise eşkenar üçgene ikizkenar demiştir!'],

    // ==================== TEST 20 (5 SORU | s. 68–69) ====================
    [20, 1, 68, KONU_10, 'C', ['80', '90', '100', '110'],
      'O ve M merkezli çemberlerin yarıçapları eşit olduğundan **|KO| = |KM| = r** (OKM ikizkenar üçgen, tepe K). Taban açıları **m(KOM) = m(KMO) = 40°** olduğundan **m(OKM) = 180° - 80° = 100° (C)** bulunur.',
      '|KO| = |KM| olduğu için M açısı da 40°’dir: 180° - (40° + 40°) = 100°!'],
    [20, 2, 68, KONU_10, 'C', ['13', '14', '15', '16'],
      '**|OK| = 10 cm** ve **|MK| = 14 cm** yarıçaplardır. Çevre 39 cm verildiğine göre **|OM| = 39 - (10 + 14) = 39 - 24 = 15 cm (C)** bulunur.',
      'Üçgenin iki kenarı çemberlerin yarıçaplarıdır (10 cm ve 14 cm): 39 - 24 = 15 cm!'],
    [20, 3, 68, KONU_10, 'A', ['36', '48', '60', '72'],
      'Çemberlerin **çapı 12 cm** ise **yarıçapı 12 ÷ 2 = 6 cm**’dir. Yaşam çiçeğinin ortasındaki düzgün altıgenin her bir kenarı çemberin yarıçapına (6 cm) eşittir: Çevre = **6 × 6 = 36 cm (A)**.',
      'Çap (12 cm) ile yarıçapı (6 cm) karıştırma! Altıgenin her bir kenarı 1 yarıçap (6 cm) uzunluğundadır: 6 × 6 = 36 cm.'],
    [20, 4, 69, KONU_10, 'B', ['34', '36', '38', '40'],
      'A merkezli büyük çemberin **yarıçapı 16 cm**’dir ve B merkezinden geçtiği için **|AB| = |AC| = 16 cm** olur. B merkezli küçük çemberin **çapı 8 cm** verildiğinden **yarıçapı |BC| = 8 ÷ 2 = 4 cm**’dir. Çevre = **16 + 16 + 4 = 36 cm (B)**.',
      'Küçük çemberin yarıçapı değil ÇAPI 8 cm verilmiş! Yarıçapı 8 ÷ 2 = 4 cm olur: 16 + 16 + 4 = 36 cm.'],
    [20, 5, 69, KONU_10, 'C', ['A (60 cm)', 'B (30 cm)', 'C (44 cm)', 'D (40 cm)'],
      'Birbirine dıştan değen dairelerin merkezleri arasındaki her kenar, değen iki dairenin **yarıçapları toplamına** eşittir (her dairenin yarıçapı üçgen çevresine 2 kez katılır). **C şıkkındaki** daire kombinasyonunda çevre **44 cm olarak yanlış** hesaplanmıştır (**C**).',
      'Her köşedeki dairenin yarıçapı o köşeden çıkan iki kenara da katıldığı için Çevre = 2 × (üç yarıçapın toplamı) olur!'],

    // ==================== TEST 21: BECERİ TEMELLİ 1 (6 SORU | s. 70–71) ====================
    [21, 1, 70, KONU_11, 'B', ['Dik açı', 'Ters açı', 'Komşu açı', 'Komşu bütünler açı'],
      'Krokide Market köşesi **dik açı (90°)**, Okul köşesindeki iki dar açı **komşu açı**, Park noktasındaki yan yana iki açı ise **komşu bütünler açıdır**. Doğrular kesişip karşıya devam etmediği için **Ters açı (B)** yoktur.',
      'Ters açı oluşması için iki yolun kavşakta X şeklinde birbirini kesip karşıya geçmesi gerekir!'],
    [21, 2, 70, KONU_11, 'D', ['A) [CB] // [FE]', 'B) [AF] ⊥ [AD]', 'C) [DE] ⊥ [EF]', 'D) [CB] // [AB]'],
      'Ev modelinde **[CB]** yatay çatı üstü, **[AB]** ise sağ eğik çatı kenarıdır ve **B köşesinde kesişirler**. Kesişen iki doğru parçası paralel olamaz (**D yanlış**).',
      'İki doğru parçasında ortak bir köşe harfi (B) varsa o parçalar kesişiyordur, paralel olamaz!'],
    [21, 3, 70, KONU_11, 'C', ['2', '3', '4', '5'],
      '**Dar açılar** (0°–90° arası): `70°, 89°, 47°, 1°, 18°, 7°, 68°` (**7 kart**). **Geniş açılar** (90°–180° arası): `99°, 154°, 137°` (**3 kart**). (`90°` dik açı, `180°` doğru açı olduğu için kutulara atılmaz!). Fark: **7 - 3 = 4 (C)**.',
      'Çok dikkat: 90° dik açıdır (dar değil!), 180° ise doğru açıdır (geniş değil!). 7 dar kart - 3 geniş kart = 4 fark!'],
    [21, 4, 71, KONU_11, 'B', ['I', 'II', 'III', 'IV'],
      'Bir noktadan bir doğruya olan en kısa mesafe **dikmedir** (90°). Dikey doğruya A noktasından tam yatay kare çizgisiyle dik giden **II numaralı yol (B)** en kısadır.',
      'Noktadan doğruya çizilen en kısa yol her zaman 90° dik giden çizgidir (II numara)!'],
    [21, 5, 71, KONU_11, 'B', ['80', '100', '120', '140'],
      'Şekil 1’de kolun alt gövdeyle açısı **40°**, Şekil 2’de üst uzantıyla açısı **40°**’dir. D, B, C doğrusal (**180°**) olduğundan aradaki dönüş açısı **x = 180° - (40° + 40°) = 100° (B)** bulunur.',
      'D-B-C dikey doğru çizgisi toplam 180°’dir: Alttaki 40° ile üstteki 40°’yi toplayıp (80°) 180°’den çıkar!'],
    [21, 6, 71, KONU_11, 'C', ['Eşkenar', 'İkizkenar', 'Çeşitkenar', 'Geniş açılı üçgen'],
      'Umut’un cetvelle yaptığı üç ölçümde üç kenarın uzunlukları da birbirinden farklı çıktığı için çizdiği ABC üçgeni **Çeşitkenar üçgendir (C)**.',
      'Cetvelde başlangıç ve bitiş sayıları arasındaki farklara bak: Üç kenarın boyu da farklı olduğu için çeşitkenardır!'],

    // ==================== TEST 22: BECERİ TEMELLİ 2 (7 SORU | s. 72–73) ====================
    [22, 1, 72, KONU_11, 'C', ['e ve d', 'c ve d', 'a ve b', 'c ve e'],
      'Dikdörtgen biçimindeki kâğıdın köşe açısı **90° (dik açı)** olduğundan köşeden katlanıp açıldığında o dik köşeyi oluşturan **a ve b** açılarının toplamı 90°’dir; yani **tümler açılardır (C)**.',
      'Dikdörtgenin köşesi 90° olduğu için köşeyi paylaşan a ve b açıları birbirini 90°’ye tamamlar (tümler)!'],
    [22, 2, 72, KONU_11, 'D', ['A) ▲ + ■ = 150°', 'B) ■ - ● = 55°', 'C) ★ - ● = 50°', 'D) ▲ + ★ = 135°'],
      '60° için tümler **▲ = 30°**, bütünler **■ = 120°**. Tümleri 25° olan açı **● = 65°**, bunun bütünleri **★ = 180° - 65° = 115°**. D şıkkında **▲ + ★ = 30° + 115° = 145°** eder, 135° yazıldığı için **yanlıştır (D)**.',
      'Sembolleri tek tek bul: ▲=30°, ■=120°, ●=65°, ★=115°. Topladığında 30 + 115 = 145° yapar!'],
    [22, 3, 72, KONU_11, 'D', ['A) Komşu bütünler iki açı', 'B) Komşu tümler iki açı', 'C) 45°’lik açının bütünleri', 'D) 50°’lik açının tümleri'],
      'Yalnızca kareli defter ve cetvelle (iletki olmadan) düz çizgiyle **180°**, kare kenarlarıyla **90°** ve kare köşegeniyle **45° / 135°** tam çizilebilir; ancak **50°’lik açının tümleri olan 40° (D)** iletkisiz tam ölçülerek çizilemez.',
      'Kareli kâğıtta köşegenler 45° ve 135° verir; 40° veya 50° çizmek için açıölçer (iletki) şarttır!'],
    [22, 4, 72, KONU_11, 'A', ['A) Zümra:8, Bahar:4, Miraç:2', 'B) Zümra:8, Bahar:2, Miraç:2', 'C) Zümra:4, Bahar:8, Miraç:4', 'D) Zümra:6, Bahar:2, Miraç:4'],
      'Doğru anahtar: **1-D, 2-D, 3-Y** (ışının tek ucu sonsuzdur), **4-Y** ([AB ışın gösterimidir). **Zümra** (D,D,Y,Y ➔ 4×2 = **8 puan**), **Bahar** (1. ve 3. doğru ➔ 2×2 = **4 puan**), **Miraç** (yalnız 3. doğru ➔ 1×2 = **2 puan**) -> **A**.',
      '4. maddeye dikkat: "[AB" doğru değil ışın sembolüdür (Y)! Doğru cevap anahtarı D-D-Y-Y olur.'],
    [22, 5, 73, KONU_11, 'B', ['150', '120', '90', '60'],
      '4 eş parçadan 3 tanesiyle kurulan ABC üçgeninin üç kenarı da eşittir (**eşkenar üçgen ➔ m(ACB) = 60°**). A, C ve D doğrusal (**180°**) olduğundan dış komşu açı **m(BCD) = 180° - 60° = 120° (B)** bulunur.',
      'Eş parçalardan oluşan ABC üçgeni eşkenardır (iç açısı 60°). Doğrusal A-C-D uzantısında 180° - 60° = 120° kalır!'],
    [22, 6, 73, KONU_11, 'D', ['62', '78', '86', '94'],
      'Evlerin okula (A noktasına) uzaklıkları eşit (**|AI| = |AH|**) olduğundan AIH ikizkenar üçgendir. Taban açıları eşittir: **m(AHI) = m(AIH) = 43°**. Tepe açısı **m(HAI) = 180° - (43° + 43°) = 180° - 86° = 94° (D)** bulunur.',
      'Okula uzaklıklar eşit olduğu için tepe noktası A’dır; İ ve H köşelerinin ikisi de 43° olur: 180 - 86 = 94°!'],
    [22, 7, 73, KONU_11, 'C', ['14', '13', '12', '11'],
      'Dikdörtgen kâğıt katlanıp açıldıktan sonra oluşan kat izleri boyunca kesildiğinde elde edilen çokgen parçalarının (üçgen/dörtgenlerin) kenar sayıları toplamı **12 (C)** olur.',
      'Kat çizgilerini kâğıt açılmış haldeyken çizip ayrılan her bir parçanın kendi kenar sayısını ayrı ayrı topla!']
  ];

  /* --------------------------------------------------------------------------
   * 3. SORU NESNELERİNİ OLUŞTURMA VE MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR_P2.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema1/test${testNo}_s${sNoPad}.png`;
    const genisMi = GENIS_GORSEL_SORULAR.has(`${testNo}_${soruNo}`);
    const testEtiketi = testNo >= 21 ? `Beceri Testi ${testNo - 20} (Test ${testNo})` : `Test ${testNo}`;

    const siklar = {
      A: sikDizi[0],
      B: sikDizi[1],
      C: sikDizi[2],
      D: sikDizi[3]
    };

    const hataAnalizi = {};
    ['A', 'B', 'C', 'D'].forEach((h) => {
      if (h !== dogru) {
        hataAnalizi[h] = `🕵️ Hata Dedektifi: ${ozelIpucu}`;
      }
    });

    return {
      id: `t1_test${testNo}_s${soruNo}`,
      temaNo: 1,
      testNo,
      soruNo,
      altKonu,
      sayfaNo: `${testEtiketi} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: testEtiketi,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="1. Tema ${testEtiketi} Soru ${soruNo} (Sayfa ${sayfa})"
            onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            style="width:100%;max-width:${genisMi ? '770px' : '535px'};max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);"
          />
          <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
            📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
            <span style="font-weight:600;font-size:12.5px;"><code>sorular_tema1_paket2.zip</code> içindeki görselleri <code>sorular/tema1/</code> klasörüne eklediğinde orijinal kitap sorusu burada görünecek.</span>
          </div>
        </div>`,
      metin: `<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele (istersen <b>✏️ Soru Üstü Kalem</b> veya <b>📐 İletki</b> kullan) ve doğru seçeneği işaretle:</div>`,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**${testEtiketi} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI_P2[altKonu] || ikizDogrularVeAcilar
    };
  });

  const paket = {
    paketId: 'tema1_paket2_test10_22',
    paketAdi: '1. Tema Paket 2 (Test 10–22 | s. 38–73)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* --------------------------------------------------------------------------
   * 4. BİRLEŞİK HIZLI TEST BARI (TEST 1–22 TEK ÇUBUKTA OTOMATİK BİRLEŞİR)
   * -------------------------------------------------------------------------- */
  function tema1TumSorulariTopla() {
    const liste = [];
    const gorulen = new Set();
    (window.SORU_PAKETLERI || []).forEach((pk) => {
      (pk.sorular || []).forEach((s) => {
        if (s.temaNo === 1 && s.testNo && !gorulen.has(s.id)) {
          gorulen.add(s.id);
          liste.push(s);
        }
      });
    });
    return liste.sort((a, b) => (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
  }

  function birlesikTema1BariBagla() {
    const app = window.Mat5Uygulama;
    if (!app || app._tema1Paket2BarBaglandi) return;
    app._tema1Paket2BarBaglandi = true;

    const oncekiSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      oncekiSoruYukle(soruNesnesi);
      if (!soruNesnesi || soruNesnesi.temaNo !== 1) return;

      const ic = document.getElementById('m5-soru-ic');
      if (!ic) return;

      // Paket 1'in oluşturduğu 1..9 barı varsa kaldırıp 1..22 tam barı koy
      Array.from(ic.children).forEach((ch) => {
        if (ch.querySelector && ch.querySelector('[data-hizli-test]')) {
          ch.remove();
        }
      });

      const tumT1 = tema1TumSorulariTopla();
      if (!tumT1.length) return;

      const mevcutTestNolar = Array.from(new Set(tumT1.map((s) => s.testNo))).sort((a, b) => a - b);
      const aktifTest = soruNesnesi.testNo || soruNesnesi._kaynakTestNo || mevcutTestNolar[0];
      const testSorulari = tumT1.filter((s) => s.testNo === aktifTest);

      let kayitliCozulen = {};
      try {
        const ham = localStorage.getItem('mat5_maarif_kesif_ussu_v1');
        if (ham) kayitliCozulen = (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
      } catch (_) {}

      const bar = document.createElement('div');
      bar.style.cssText = 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;margin-bottom:12px;position:relative;z-index:6;';
      bar.innerHTML = `
        <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
          <span style="font-size:12px;font-weight:800;color:#1e3a8a;margin-right:3px;">🎯 1. Tema (Test 1–22):</span>
          ${mevcutTestNolar.map((tNo) => {
            const etiket = tNo >= 21 ? `Beceri ${tNo - 20}` : `T${tNo}`;
            const aktifMi = tNo === aktifTest;
            return `<button type="button" data-hizli-test="${tNo}" title="Test ${tNo}" style="border:none;border-radius:7px;padding:4px 7px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo >= 21 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo >= 21 ? '#92400e' : '#334155')};">${etiket}</button>`;
          }).join('')}
        </div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
          <span style="font-size:11.5px;font-weight:700;color:#64748b;margin-right:4px;">Soru:</span>
          ${testSorulari.map((ts) => {
            const aktifMi = ts.id === soruNesnesi.id;
            const cozulduMu = Boolean(kayitliCozulen[ts.id]);
            const arka = aktifMi ? '#f59e0b' : (cozulduMu ? '#dcfce7' : '#ffffff');
            const yazi = aktifMi ? '#ffffff' : (cozulduMu ? '#15803d' : '#0f172a');
            return `<button type="button" data-hizli-soru="${ts.id}" style="min-width:28px;height:26px;border:1.5px solid ${cozulduMu ? '#22c55e' : '#cbd5e1'};border-radius:6px;font-size:12px;font-weight:800;cursor:pointer;background:${arka};color:${yazi};">${ts.soruNo}${cozulduMu ? '✓' : ''}</button>`;
          }).join('')}
        </div>`;

      ic.insertBefore(bar, ic.firstChild);

      bar.querySelectorAll('[data-hizli-test]').forEach((btn) => {
        btn.onclick = () => {
          const hedefT = Number(btn.dataset.hizliTest);
          const ilk = tumT1.find((x) => x.testNo === hedefT);
          if (ilk) app.soruYukle(ilk);
        };
      });
      bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
        btn.onclick = () => {
          const hedefS = tumT1.find((x) => x.id === btn.dataset.hizliSoru);
          if (hedefS) app.soruYukle(hedefS);
        };
      });
    };

    // Mevcut açık soru 1. Tema ise birleşik barı hemen yenile
    if (app.aktifSoru && app.aktifSoru.temaNo === 1) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', birlesikTema1BariBagla);
  } else {
    setTimeout(birlesikTema1BariBagla, 0);
  }
})();