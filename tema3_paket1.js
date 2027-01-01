/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 3. TEMA TAM PAKET (TEST 1–8 | 70 SORU | s. 146–167)
 * Konular: Dikdörtgenin Çevre Uzunluğu, Çevresi Aynı Olan Dikdörtgenler,
 *          Dikdörtgenin Alanı, Alanları Aynı Olan Dikdörtgenler,
 *          Çevre ve Alan Problemleri, Beceri - Bağlam Temelli Test 1–2
 * Dosya: tema3_paket1.js
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. YARDIMCI FONKSİYONLAR VE 5 ADET VEKTÖREL SVG İKİZ SORU ÜRETİCİSİ
   * -------------------------------------------------------------------------- */
  function rastgeleSec(dizi) {
    return dizi[Math.floor(Math.random() * dizi.length)];
  }

  function siklariKaristir(secenekListesi) {
    const harfler = ['A', 'B', 'C', 'D'];
    const dogruOge = secenekListesi.find((o) => o.dogruMu);
    const kullanilan = new Set(dogruOge ? [String(dogruOge.deger)] : []);
    const temizListe = secenekListesi.map((oge) => {
      if (oge.dogruMu) return oge;
      let d = String(oge.deger);
      if (kullanilan.has(d)) {
        const m = d.match(/^([^0-9-]*)(\d+)(.*)$/);
        if (m) {
          const temel = Number(m[2]);
          const adim = temel >= 500 ? 200 : 8;
          for (const f of [adim, -adim, adim * 2, adim * 3, 4, 12]) {
            if (temel + f > 0 && !kullanilan.has(`${m[1]}${temel + f}${m[3]}`)) {
              d = `${m[1]}${temel + f}${m[3]}`;
              break;
            }
          }
        }
      }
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

  // İkiz Üretici 1: Dikdörtgenin Çevre Uzunluğu ve Tel Maliyeti (Test 1)
  function ikizDikdortgenCevre() {
    const kisa = rastgeleSec([25, 30, 35, 40]);
    const uzun = rastgeleSec([50, 60, 70, 80]);
    const sira = rastgeleSec([3, 4]);
    const birimFiyat = rastgeleSec([15, 20, 25]);
    const cevre = 2 * (kisa + uzun);
    const toplamTel = cevre * sira;
    const tutar = toplamTel * birimFiyat;

    const svg = `
      <svg viewBox="0 0 400 170" class="soru-svg">
        <rect x="80" y="30" width="240" height="105" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>
        <rect x="86" y="36" width="228" height="93" rx="4" fill="none" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="6,4"/>
        <text x="200" y="22" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">${uzun} m</text>
        <text x="330" y="88" font-size="14.5" font-weight="900" fill="#dc2626">${kisa} m</text>
        <text x="200" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">${sira} Sıra Tel • Metre Fiyatı: ${birimFiyat} TL</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${tutar} TL`, dogruMu: true },
      { deger: `${cevre * birimFiyat} TL`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Bu tutar sadece 1 sıra tel içindir! Bahçenin etrafına ${sira} SIRA tel çekileceği için sonucu ${sira} ile çarpmalısın.` },
      { deger: `${(kisa + uzun) * sira * birimFiyat} TL`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çevreyi bulurken sadece 1 kısa ve 1 uzun kenarı topladın (${kisa}+${uzun}); dikdörtgenin 4 kenarı olduğu için 2 ile çarpmalısın!` },
      { deger: `${tutar + 400} TL`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çevre = ${cevre} m, ${sira} sıra tel = ${toplamTel} m. ${toplamTel} × ${birimFiyat} çarpımını kontrol et!` }
    ]);

    return {
      id: 'ikiz_t3_cevre_' + Date.now(),
      temaNo: 3,
      altKonu: 'Dikdörtgenin Çevre Uzunluğu',
      sayfaNo: '♾️ İkiz Soru • Test 1',
      zorluk: 'İkiz Pekiştirme',
      metin: `Kenar uzunlukları ${kisa} m ve ${uzun} m olan dikdörtgen şeklindeki bahçenin çevresine ${sira} sıra tel çekilecektir. Telin metre fiyatı ${birimFiyat} TL olduğuna göre bu iş için kaç TL gerekir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Bahçenin çevresi (1 sıra tel): **2 × (${kisa} + ${uzun}) = 2 × ${kisa + uzun} = ${cevre} m**.`,
        `2. ${sira} sıra tel uzunluğu: **${cevre} × ${sira} = ${toplamTel} m**.`,
        `3. Toplam maliyet: **${toplamTel} × ${birimFiyat} = ${tutar} TL** bulunur.`
      ],
      ikizUret: ikizDikdortgenCevre
    };
  }

  // İkiz Üretici 2: Çevresi Aynı Olan Dikdörtgenler / Kare-Dikdörtgen Eşit Çevre (Test 2)
  function ikizAyniCevre() {
    const kareKenar = rastgeleSec([10, 12, 14, 15, 18]);
    const cevre = 4 * kareKenar;
    const dikUzun = kareKenar + rastgeleSec([3, 4, 5, 6]);
    const dikKisa = (cevre / 2) - dikUzun;

    const svg = `
      <svg viewBox="0 0 410 155" class="soru-svg">
        <rect x="38" y="30" width="95" height="95" fill="rgba(59,130,246,0.15)" stroke="#2563eb" stroke-width="3"/>
        <text x="85" y="83" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">Kare</text>
        <text x="85" y="143" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">${kareKenar} cm</text>
        <text x="168" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#64748b">=</text>
        <rect x="200" y="42" width="165" height="72" fill="rgba(245,158,11,0.16)" stroke="#d97706" stroke-width="3"/>
        <text x="282" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#b45309">${dikUzun} cm</text>
        <text x="374" y="83" font-size="14" font-weight="900" fill="#dc2626">? cm</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${dikKisa} cm`, dogruMu: true },
      { deger: `${2 * dikKisa} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${cevre} − ${2 * dikUzun} = ${2 * dikKisa} cm İKİ kısa kenarın toplamıdır! Bir kısa kenarı bulmak için 2’ye bölmelisin.` },
      { deger: `${cevre - dikUzun} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çevreden sadece bir tane ${dikUzun} cm çıkardın; dikdörtgende karşılıklı iki uzun ve iki kısa kenar vardır!` },
      { deger: `${dikKisa + 2} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çevrenin yarısı (Kısa + Uzun) = ${cevre / 2} cm’dir; ${cevre / 2} − ${dikUzun} = ${dikKisa} cm olur.` }
    ]);

    return {
      id: 'ikiz_t3_aynicevre_' + Date.now(),
      temaNo: 3,
      altKonu: 'Çevresi Aynı Olan Dikdörtgenler',
      sayfaNo: '♾️ İkiz Soru • Test 2',
      zorluk: 'İkiz Pekiştirme',
      metin: `Bir kenar uzunluğu ${kareKenar} cm olan kare ile uzun kenarı ${dikUzun} cm olan dikdörtgenin çevre uzunlukları birbirine eşittir. Buna göre dikdörtgenin kısa kenar uzunluğu (?) kaç santimetredir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Karenin (ve dolayısıyla dikdörtgenin) çevresi: **4 × ${kareKenar} = ${cevre} cm**.`,
        `2. Dikdörtgende 1 kısa + 1 uzun kenar (yarı çevre): **${cevre} ÷ 2 = ${cevre / 2} cm**.`,
        `3. Kısa kenar uzunluğu: **${cevre / 2} − ${dikUzun} = ${dikKisa} cm** bulunur.`
      ],
      ikizUret: ikizAyniCevre
    };
  }

  // İkiz Üretici 3: Dikdörtgenin Alanı ve İçinden Kare Çıkarma (Test 3–4)
  function ikizDikdortgenAlan() {
    const disUzun = rastgeleSec([12, 14, 15, 16]);
    const disKisa = rastgeleSec([8, 9, 10]);
    const icKare = rastgeleSec([3, 5, 6]);
    const disAlan = disUzun * disKisa;
    const icAlan = icKare * icKare;
    const boyaliAlan = disAlan - icAlan;

    const svg = `
      <svg viewBox="0 0 390 175" class="soru-svg">
        <rect x="65" y="25" width="250" height="125" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
        <rect x="150" y="52" width="72" height="72" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
        <text x="190" y="18" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${disUzun} m</text>
        <text x="54" y="92" text-anchor="end" font-size="14" font-weight="900" fill="#0f172a">${disKisa} m</text>
        <text x="186" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">${icKare} m</text>
        <text x="230" y="92" font-size="13" font-weight="800" fill="#dc2626">${icKare} m</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${boyaliAlan} m²`, dogruMu: true },
      { deger: `${disAlan} m²`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${disAlan} m² büyük dikdörtgenin tüm alanıdır! Ortadaki beyaz karenin alanını (${icKare}×${icKare}=${icAlan} m²) çıkarmayı unuttun.` },
      { deger: `${disAlan - 4 * icKare} m²`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Ortadaki karenin alanını (${icKare}×${icKare}=${icAlan}) çıkarmak yerine çevresini (4×${icKare}=${4 * icKare}) çıkardın!` },
      { deger: `${disAlan + icAlan} m²`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Beyaz kare boyalı olmadığı için alanları toplamak yerine büyük alandan küçük alanı ÇIKARMALISIN!` }
    ]);

    return {
      id: 'ikiz_t3_alan_' + Date.now(),
      temaNo: 3,
      altKonu: 'Dikdörtgenin Alanı',
      sayfaNo: '♾️ İkiz Soru • Test 3–4',
      zorluk: 'İkiz Pekiştirme',
      metin: `Kenar uzunlukları ${disKisa} m ve ${disUzun} m olan dikdörtgenin içinden bir kenarı ${icKare} m olan karesel bölge çıkarılmıştır. Buna göre sarı boyalı bölgenin alanı kaç metrekaredir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Büyük dikdörtgenin alanı: **${disUzun} × ${disKisa} = ${disAlan} m²**.`,
        `2. İçteki beyaz karenin alanı: **${icKare} × ${icKare} = ${icAlan} m²**.`,
        `3. Boyalı bölgenin alanı: **${disAlan} − ${icAlan} = ${boyaliAlan} m²** bulunur.`
      ],
      ikizUret: ikizDikdortgenAlan
    };
  }

  // İkiz Üretici 4: Alanları Aynı Olan Dikdörtgenlerde En Büyük / En Küçük Çevre (Test 5)
  function ikizAyniAlan() {
    const secenek = rastgeleSec([
      { alan: 36, minK: 6, minU: 6, maxK: 1, maxU: 36 },
      { alan: 40, minK: 5, minU: 8, maxK: 1, maxU: 40 },
      { alan: 48, minK: 6, minU: 8, maxK: 1, maxU: 48 },
      { alan: 30, minK: 5, minU: 6, maxK: 1, maxU: 30 },
      { alan: 28, minK: 4, minU: 7, maxK: 1, maxU: 28 }
    ]);
    const enKucukMu = Math.random() < 0.5;
    const dogruCevre = enKucukMu
      ? 2 * (secenek.minK + secenek.minU)
      : 2 * (secenek.maxK + secenek.maxU);
    const tersCevre = enKucukMu
      ? 2 * (secenek.maxK + secenek.maxU)
      : 2 * (secenek.minK + secenek.minU);
    const yariCevre = dogruCevre / 2;

    const svg = `
      <svg viewBox="0 0 380 140" class="soru-svg">
        <rect x="65" y="22" width="250" height="96" rx="10" fill="rgba(139,92,246,0.15)" stroke="#7c3aed" stroke-width="3"/>
        <text x="190" y="66" text-anchor="middle" font-size="19" font-weight="900" fill="#4c1d95">Alan = ${secenek.alan} cm²</text>
        <text x="190" y="94" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">(Kenar uzunlukları doğal sayı)</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${dogruCevre} cm`, dogruMu: true },
      { deger: `${yariCevre} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${yariCevre} cm sadece Kısa + Uzun kenar toplamıdır! Çevreyi bulmak için 2 ile çarpmalısın.` },
      { deger: `${tersCevre} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çevrenin ${enKucukMu ? 'EN BÜYÜK' : 'EN KÜÇÜK'} değerini buldun! ${enKucukMu ? 'En küçük çevre için birbirine EN YAKIN çarpanları seçmelisin.' : 'En büyük çevre için 1 ile sayının kendisini seçmelisin.'}` },
      { deger: `${dogruCevre + 4} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çarpımları ${secenek.alan} olan doğal sayı çarpan çiftlerini yazıp 2 × (Kısa + Uzun) formülünü uygula!` }
    ]);

    return {
      id: 'ikiz_t3_aynialan_' + Date.now(),
      temaNo: 3,
      altKonu: 'Alanları Aynı Olan Dikdörtgenler',
      sayfaNo: '♾️ İkiz Soru • Test 5',
      zorluk: 'İkiz Pekiştirme',
      metin: `Alanı ${secenek.alan} cm² ve kenar uzunlukları santimetre cinsinden doğal sayı olan bir dikdörtgenin çevre uzunluğu ${enKucukMu ? 'en az' : 'en fazla'} kaç santimetre olabilir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: enKucukMu
        ? [
            `1. Alanı sabit olan dikdörtgenlerde çevrenin **en küçük** olması için kenar uzunlukları birbirine **en yakın** seçilir.`,
            `2. Çarpımları ${secenek.alan} olan en yakın doğal sayılar **${secenek.minK} cm ve ${secenek.minU} cm**’dir.`,
            `3. En küçük çevre: **2 × (${secenek.minK} + ${secenek.minU}) = ${dogruCevre} cm** bulunur.`
          ]
        : [
            `1. Alanı sabit olan dikdörtgenlerde çevrenin **en büyük** olması için kenar uzunlukları birbirine **en uzak** seçilir.`,
            `2. Çarpımları ${secenek.alan} olan en uzak doğal sayılar **${secenek.maxK} cm ve ${secenek.maxU} cm**’dir.`,
            `3. En büyük çevre: **2 × (${secenek.maxK} + ${secenek.maxU}) = ${dogruCevre} cm** bulunur.`
          ],
      ikizUret: ikizAyniAlan
    };
  }

  // İkiz Üretici 5: Birleşik L-Şekli Çevre ve Alan Problemleri & Beceri Testleri (Test 6–8)
  function ikizCevreAlanProblem() {
    const ustW = rastgeleSec([10, 12, 14]);
    const ustH = rastgeleSec([3, 4]);
    const solW = rastgeleSec([4, 5]);
    const toplamH = rastgeleSec([8, 9, 10]);
    const altH = toplamH - ustH;
    const alan = (ustW * ustH) + (solW * altH);
    const cevre = 2 * (ustW + toplamH);

    const svg = `
      <svg viewBox="0 0 380 185" class="soru-svg">
        <path d="M 85 30 L 295 30 L 295 78 L 165 78 L 165 155 L 85 155 Z" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="3"/>
        <text x="190" y="22" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${ustW} cm</text>
        <text x="304" y="58" font-size="14" font-weight="900" fill="#dc2626">${ustH} cm</text>
        <text x="76" y="96" text-anchor="end" font-size="14" font-weight="900" fill="#0f172a">${toplamH} cm</text>
        <text x="125" y="173" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">${solW} cm</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${alan} cm²`, dogruMu: true },
      { deger: `${ustW * toplamH} cm²`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${ustW} × ${toplamH} = ${ustW * toplamH} cm² sağ alttaki boşluğu da içeren tam dikdörtgenin alanıdır! L şeklini iki dikdörtgene bölerek hesaplamalısın.` },
      { deger: `${cevre} cm²`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${cevre} şeklin çevre uzunluğudur; soruda şeklin ALANI soruluyor!` },
      { deger: `${(ustW * ustH) + (solW * toplamH)} cm²`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sol üst köşedeki (${solW}×${ustH}) karesini hem üst hem sol parçada iki kere topladın! Alt dikey parçanın boyu ${toplamH} − ${ustH} = ${altH} cm’dir.` }
    ]);

    return {
      id: 'ikiz_t3_problem_' + Date.now(),
      temaNo: 3,
      altKonu: 'Çevre ve Alan Problemleri',
      sayfaNo: '♾️ İkiz Soru • Test 6–8',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Tüm köşeleri dik açılı olan yukarıdaki L biçimindeki şeklin alanı kaç santimetrekaredir? (İstersen Soru Üstü Kalem ile şekli iki dikdörtgene ayırabilirsin!)',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Şekli yatay bir çizgiyle üst ve alt olmak üzere **iki dikdörtgene** ayıralım.`,
        `2. Üst dikdörtgenin alanı: **${ustW} × ${ustH} = ${ustW * ustH} cm²**.`,
        `3. Alt dikdörtgenin dikey kenarı **${toplamH} − ${ustH} = ${altH} cm** ve alanı: **${solW} × ${altH} = ${solW * altH} cm²**.`,
        `4. Toplam alan: **${ustW * ustH} + ${solW * altH} = ${alan} cm²** bulunur.`
      ],
      ikizUret: ikizCevreAlanProblem
    };
  }

  const IKIZ_HARITASI_T3 = {
    'Dikdörtgenin Çevre Uzunluğu': ikizDikdortgenCevre,
    'Çevresi Aynı Olan Dikdörtgenler': ikizAyniCevre,
    'Dikdörtgenin Alanı': ikizDikdortgenAlan,
    'Alanları Aynı Olan Dikdörtgenler': ikizAyniAlan,
    'Çevre ve Alan Problemleri': ikizCevreAlanProblem,
    'Beceri - Bağlam Temelli Test 1–2': ikizCevreAlanProblem
  };

  /* --------------------------------------------------------------------------
   * 2. TEST 1–8 TÜM 70 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozum, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_CEVRE = 'Dikdörtgenin Çevre Uzunluğu';
  const KONU_AYNI_CEVRE = 'Çevresi Aynı Olan Dikdörtgenler';
  const KONU_ALAN = 'Dikdörtgenin Alanı';
  const KONU_AYNI_ALAN = 'Alanları Aynı Olan Dikdörtgenler';
  const KONU_PROBLEM = 'Çevre ve Alan Problemleri';
  const KONU_BECERI = 'Beceri - Bağlam Temelli Test 1–2';

  const GENIS_GORSEL_T3 = new Set([
    '2_3', '4_7', '5_8', '7_3', '7_6', '8_3', '8_4', '8_5'
  ]);

  const HAM_SORULAR_T3 = [
    // ==================== TEST 1 (12 SORU | s. 146–147) ====================
    [1, 1, 146, KONU_CEVRE, 'D', ['21', '27', '36', '42'],
      'Dikdörtgenin çevresi = **2 × (15 + 6) = 2 × 21 = 42 cm (D)**.',
      '15 + 6 = 21 cm sadece iki kenarın toplamıdır; karşılıklı dört kenar için 2 ile çarpmalısın (42 cm)!'],
    [1, 2, 146, KONU_CEVRE, 'B', ['72', '64', '48', '32'],
      'Çevre = **2 × (12 + 20) = 2 × 32 = 64 cm (B)**.',
      'Kısa ve uzun kenar toplamını (12 + 20 = 32) ikiyle çarptığında çevre 64 cm bulunur!'],
    [1, 3, 146, KONU_CEVRE, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Çevreleri hesaplayalım: A) `2×(4+7) = 22 cm`, B) `2×(9+3) = 24 cm`, **C) `4×7 = 28 cm`**, D) `2×(5+8) = 26 cm`. En büyük çevre **28 cm ile C** şıkkındadır.',
      'C şıkkındaki 7 cm × 7 cm karesi de özel bir dikdörtgendir ve çevresi 4 × 7 = 28 cm ile en büyüktür!'],
    [1, 4, 146, KONU_CEVRE, 'A', ['70', '64', '60', '58'],
      'Kısa kenar = **13 cm**. Uzun kenar = `(13 × 2) − 4 = 26 − 4 =` **22 cm**. Çevre = **2 × (13 + 22) = 2 × 35 = 70 cm (A)**.',
      'Önce uzun kenarı bul (13×2 − 4 = 22 cm), ardından kısa kenarla toplayıp 2 ile çarp: 2 × (13 + 22) = 70 cm!'],
    [1, 5, 146, KONU_CEVRE, 'B', ['16', '20', '24', '30'],
      '`|AE| = 16 cm` ve `|AB| = |CD| = 13 cm` olduğundan `|BE| = 16 − 13 =` **3 cm**’dir (`|BC| = |EF| = 5 cm`). `Çevre(ABCD) = 2×(13+5) =` **36 cm**, `Çevre(BEFC) = 2×(3+5) =` **16 cm**. Farkları: **36 − 16 = 20 cm (B)**.',
      '|AE| = 16 cm tüm üst kenardır! |AB| = 13 cm’yi çıkardığında küçük dikdörtgenin kısa kenarı |BE| = 3 cm kalır.'],
    [1, 6, 146, KONU_CEVRE, 'C', ['42', '56', '68', '70'],
      'Dikdörtgenin ardışık iki kenarı **1 kısa kenar + 1 uzun kenar** demektir (`34 cm`). Çevre bunun 2 katıdır: **2 × 34 = 68 cm (C)**.',
      'Ardışık (yan yana) iki kenarın toplamı çevrenin tam yarısıdır: 34 × 2 = 68 cm!'],
    [1, 7, 147, KONU_AYNI_CEVRE, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Çevreler: A) `2×(10+2) = 24 cm`, B) `2×(7+5) = 24 cm`, C) `4×6 = 24 cm`, **D) `2×(8+3) = 22 cm`**. Diğerlerinden farklı olan **D** şıkkıdır.',
      'A, B ve C şıklarında ardışık iki kenar toplamı 12 cm (çevre 24 cm), D şıkkında ise 8 + 3 = 11 cm (çevre 22 cm)!'],
    [1, 8, 147, KONU_AYNI_CEVRE, 'B', ['3', '4', '5', '6'],
      'Çevresi 18 cm ise **Kısa + Uzun = `18 ÷ 2 =` 9 cm** olmalıdır. Doğal sayı çiftleri: **(1, 8), (2, 7), (3, 6), (4, 5)** olmak üzere **4 farklı dikdörtgen (B)** çizilebilir.',
      'Önce çevreyi 2’ye böl (18 ÷ 2 = 9), sonra toplamı 9 yapan doğal sayı çiftlerini say: (1,8), (2,7), (3,6), (4,5) ➔ 4 tane!'],
    [1, 9, 147, KONU_AYNI_CEVRE, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Çevrenin 28 cm olması için **Kısa + Uzun = 14 cm** olmalıdır. A (`6+8=14`), B (`5+9=14`) ve C (`4+10=14`) sağlar; **D şıkkında `5 + 10 = 15` (çevre 30 cm)** olduğu için 28 cm değildir (**D**).',
      'D şıkkındaki kenarlar 5 cm ve 10 cm olduğu için çevresi 2 × 15 = 30 cm çıkar!'],
    [1, 10, 147, KONU_CEVRE, 'A', ['9600', '9200', '8800', '8000'],
      'Bahçenin çevresi: `2 × (75 + 45) = 2 × 120 =` **240 m**. **2 sıra tel** çekileceği için `240 × 2 =` **480 m** tel gerekir. Bütçe: **480 × 20 TL = 9600 TL (A)**.',
      '1 sıra tel 240 m tutar; "2 sıra tel" dendiği için 2 ile çarpmayı (480 m) ve metre fiyatı 20 TL ile çarpmayı unutma!'],
    [1, 11, 147, KONU_CEVRE, 'C', ['4', '7', '17', '20'],
      '`Kısa + Uzun = 42 ÷ 2 =` **21 cm**’dir. Kısa kenara **1 kat**, uzun kenara **3 kat + 5 cm** dersek `4 kat + 5 = 21 ➔ 4 kat = 16 ➔` kısa kenar = **4 cm**. Soruda **uzun kenar** sorulduğu için: **(3 × 4) + 5 = 17 cm (C)**.',
      '4 cm kısa kenardır! Soru UZUN KENARI istediği için 3 × 4 + 5 = 17 cm hesaplamalısın.'],
    [1, 12, 147, KONU_CEVRE, 'D', ['145', '180', '200', '290'],
      'Çerçevenin uzunluğu resmin çevresidir: **2 × (100 + 45) = 2 × 145 = 290 cm (D)**.',
      '100 + 45 = 145 cm sadece iki kenardır; dört kenarın tamamı 2 × 145 = 290 cm eder!'],

    // ==================== TEST 2 (9 SORU | s. 148–149) ====================
    [2, 1, 148, KONU_AYNI_CEVRE, 'B', ['40', '45', '50', '55'],
      'Çevrenin yarısı (`Kısa + Uzun`): `154 ÷ 2 =` **77 cm**’dir. Kısa kenar 32 cm olduğuna göre uzun kenar: **77 − 32 = 45 cm (B)**.',
      'İki kısa kenarı çıkarıp (154 − 64 = 90) ikiye bölerek de aynı sonucu bulabilirsin: 90 ÷ 2 = 45 cm!'],
    [2, 2, 148, KONU_AYNI_CEVRE, 'D', ['128', '256', '324', '384'],
      'Sahanın 1 tur çevresi: `2 × (40 + 24) = 2 × 64 =` **128 m**. **3 tur** yürüyen kişi toplam **3 × 128 = 384 m (D)** yürür.',
      '128 m sadece 1 turdur; 3 tur yürüdüğü için 128 × 3 = 384 m!'],
    [2, 3, 148, KONU_AYNI_CEVRE, 'D', ['84', '96', '148', '168'],
      'Yarıçap `r = 6 cm` ise bir çemberin **çapı `2 × 6 =` 12 cm**’dir. Yatayda **5 çember** yan yana (`5 × 12 =` **60 cm** uzun kenar), dikeyde **2 çember** üst üste (`2 × 12 =` **24 cm** kısa kenar) dizilmiştir. Çevre = **2 × (60 + 24) = 168 cm (D)**.',
      'Yarıçap (6 cm) değil, ÇAP (12 cm) üzerinden kenarları bulmalısın: Uzun kenar 5×12=60 cm, kısa kenar 2×12=24 cm!'],
    [2, 4, 149, KONU_AYNI_CEVRE, 'C', ['30', '40', '50', '60'],
      'Sağdaki dikey dikdörtgenin **uzun kenarı 20 cm**’dir. Sol tarafta üst üste dizilen **4 kısa kenar** da aynı yüksekliğe (20 cm) eşit olduğundan **1 kısa kenar = `20 ÷ 4 =` 5 cm** olur. Bir dikdörtgenin çevresi: **2 × (20 + 5) = 50 cm (C)**.',
      'Solda üst üste duran 4 eş kısa kenar sağdaki 20 cm uzun kenara eşittir: Kısa kenar 20 ÷ 4 = 5 cm, çevre 2×(20+5) = 50 cm!'],
    [2, 5, 149, KONU_AYNI_CEVRE, 'C', ['6', '7', '8', '9'],
      'Karenin çevresi = `4 × 10 =` **40 cm**’dir. Eşit çevreli dikdörtgende `Kısa + Uzun = 40 ÷ 2 =` **20 cm** olacağından kısa kenar: **20 − 12 = 8 cm (C)**.',
      'Karenin çevresi 40 cm ise dikdörtgenin yarı çevresi 20 cm’dir: 20 − 12 = 8 cm!'],
    [2, 6, 149, KONU_AYNI_CEVRE, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'C şıkkında iki uzun kenar toplamından (`50`) iki kısa kenar toplamı (`14`) toplanmak yerine **çıkarılmış (`50 − 14 = 36`)** olduğu için çevre bu işlemle **hesaplanamaz (C)**.',
      'Çevre tüm kenarların toplamıdır; C şıkkındaki son satırda toplama yerine çıkarma yapılmış!'],
    [2, 7, 149, KONU_AYNI_CEVRE, 'D', ['32', '38', '40', '42'],
      'Tablodaki çevreler: **A)** `2×(6+10) =` **32 cm**, **B)** `2×(15+20) =` **70 cm**, **C)** `2×(8+12) =` **40 cm**, **D)** `2×(4+15) =` **38 cm**. Şıklardaki **42 (D)** hiçbirinin çevresi değildir.',
      'Her satırdaki kısa ve uzun kenarı toplayıp 2 ile çarp: 32, 70, 40 ve 38 çıkıyor; 42 yok!'],
    [2, 8, 149, KONU_AYNI_CEVRE, 'C', ['18', '20', '22', '24'],
      'Karelerin birer kenar uzunluğu (çevre ÷ 4): Sarı `12 ÷ 4 =` **3 cm**, Mavi `48 ÷ 4 =` **12 cm**, Kırmızı `28 ÷ 4 =` **7 cm**. Yan yana tabandaki toplam **|AB| = 3 + 12 + 7 = 22 cm (C)**.',
      'Verilen sayılar karelerin ÇEVRELERİDİR; her birini 4’e bölerek birer kenarını bulup (3 + 12 + 7) toplamalısın!'],
    [2, 9, 149, KONU_AYNI_CEVRE, 'A', ['48', '56', '60', '68'],
      'Kare parçanın çevresi 40 cm ise bir kenarı `40 ÷ 4 =` **10 cm**’dir. Kesim çizgisi ortak kenar olduğu için sağdaki dikdörtgenin uzun kenarı da **10 cm**, kısa kenarı `(28 ÷ 2) − 10 =` **4 cm** olur. Şekil 1’in kenarları `10 cm` ve `10 + 4 = 14 cm` olduğundan çevresi: **2 × (10 + 14) = 48 cm (A)**.',
      'İki parçanın çevrelerini doğrudan toplarsan (40 + 28 = 68) kesilen 10 cm’lik iç çizgiyi iki kere fazladan saymış olursun: 68 − 20 = 48 cm!'],

    // ==================== TEST 3 (12 SORU | s. 152–153) ====================
    [3, 1, 152, KONU_ALAN, 'C', ['14', '28', '40', '50'],
      'Dikdörtgenin alanı = Kısa kenar × Uzun kenar = **4 × 10 = 40 cm² (C)**.',
      '28 cm dikdörtgenin çevresidir; ALAN için kısa kenarla uzun kenarı çarpmalısın (4 × 10 = 40 cm²)!'],
    [3, 2, 152, KONU_ALAN, 'D', ['18', '36', '60', '72'],
      'Dikdörtgenin alanı = **6 × 12 = 72 cm² (D)**.',
      '36 cm dikdörtgenin çevresidir; alanı 6 × 12 = 72 cm² bulunur!'],
    [3, 3, 152, KONU_ALAN, 'A', ['45', '54', '70', '84'],
      'Pembe boyalı dikdörtgende yatayda **9 birim**, dikeyde **5 birim** kare vardır. Alan = **9 × 5 = 45 birimkare (A)**.',
      'Dıştaki beyaz çerçeveyi değil, yalnızca pembe boyalı bölgenin satır (5) ve sütun (9) karelerini sayıp çarp!'],
    [3, 4, 152, KONU_ALAN, 'D', ['18', '36', '72', '81'],
      'Karenin alanı iki kenarının çarpımıdır: **9 × 9 = 81 cm² (D)**.',
      '36 cm karenin çevresidir (4 × 9); karenin alanı 9 × 9 = 81 cm²’dir!'],
    [3, 5, 152, KONU_ALAN, 'C', ['16', '25', '36', '49'],
      'Çevresi 24 cm olan karenin bir kenarı `24 ÷ 4 =` **6 cm**’dir. Alanı: **6 × 6 = 36 cm² (C)**.',
      'Önce çevreyi 4’e bölerek bir kenarı bul (24 ÷ 4 = 6 cm), sonra alanı için kendisiyle çarp (6 × 6 = 36 cm²)!'],
    [3, 6, 152, KONU_ALAN, 'D', ['A (16×5)', 'B (12×7)', 'C (11×8)', 'D (10×9)'],
      'Alanları çarpalım: A) `16×5 = 80 cm²`, B) `12×7 = 84 cm²`, C) `11×8 = 88 cm²`, **D) `10×9 = 90 cm²`**. Alanı en büyük olan **D** şıkkıdır.',
      'Dört şıkkın da çevresi yakın görünse de kenarları birbirine en yakın olan 10 × 9 = 90 cm² en büyük alanı verir!'],
    [3, 7, 153, KONU_ALAN, 'B', ['2', '4', '8', '16'],
      'KLMN karesinin alanı = `8 × 8 =` **64 cm²**’dir. ABCD dikdörtgeninin alanı da 64 cm² olduğuna göre **|AD| = 64 ÷ 16 = 4 cm (B)** bulunur.',
      'Karenin alanı 8 × 8 = 64 cm²’dir; dikdörtgende 16 ile kaçı çarparsak 64 eder? 64 ÷ 16 = 4 cm!'],
    [3, 8, 153, KONU_ALAN, 'D', ['12 cm² azalır', '12 cm² artar', '24 cm² artar', 'Değişmez'],
      'İlk alan: `15 × 8 =` **120 cm²**. Yeni kenarlar: Uzun kenar `15 − 3 = 12 cm`, kısa kenar `8 + 2 = 10 cm` ➔ Yeni alan: `12 × 10 =` **120 cm²**. İkisi de 120 cm² olduğu için alan **Değişmez (D)**!',
      'Tahmin etmek yerine iki durumu da çarp: İlk alan 15×8 = 120 cm², yeni alan 12×10 = 120 cm² (hiç değişmedi)!'],
    [3, 9, 153, KONU_ALAN, 'D', ['25', '64', '73', '83'],
      'Büyük dikdörtgenin alanı `12 × 9 =` **108**, içteki beyaz karenin alanı `5 × 5 =` **25**’tir. Boyalı alan: **108 − 25 = 83 (D)**.',
      'Büyük dikdörtgenin alanından (12×9 = 108) ortadaki boş karenin alanını (5×5 = 25) çıkar!'],
    [3, 10, 153, KONU_ALAN, 'B', ['41', '56', '65', '81'],
      'Büyük ABCD karesinin bir kenarı `5 + 4 =` **9** olduğundan alanı `9 × 9 =` **81**’dir. Köşedeki beyaz KLMB karesinin alanı `5 × 5 =` **25**’tir. Boyalı alan: **81 − 25 = 56 (B)**.',
      'Sağ kenardaki 5 ve 4’ü toplayarak büyük karenin bir kenarının 9 olduğunu bul (9×9 = 81), sonra 5×5 = 25’i çıkar!'],
    [3, 11, 153, KONU_ALAN, 'B', ['48', '64', '79', '82'],
      'Karenin bir kenarı sağ kenardaki `3 + 7 =` **10 cm**’dir (tüm alan `10 × 10 =` **100 cm²**). Alt kenardan boyalı dikdörtgenin uzun kenarı `10 − 4 =` **6 cm** bulunur (1 boyalı dikdörtgen = `6 × 3 = 18 cm²`, **2 tanesi = 36 cm²**). Kalan alan: **100 − 36 = 64 cm² (B)**.',
      'Karenin bir kenarı 3+7 = 10 cm olduğundan yeşil dikdörtgenin uzun kenarı 10 − 4 = 6 cm’dir! İki yeşil parça 2 × 18 = 36 cm² çıkarılır.'],
    [3, 12, 153, KONU_ALAN, 'C', ['36', '54', '64', '72'],
      'Sol kısım **kare oda** olduğu için alanı `6 × 6 =` **36 m²** ve sol yüksekliği 6 m’dir. Sağdaki mutfağın dikey kenarı `6 − 2 =` **4 m**, alanı `7 × 4 =` **28 m²** olur. Toplam alan: **36 + 28 = 64 m² (C)**.',
      'Oda kare olduğu için yüksekliği 6 m’dir; 2 m çıkıntıyı düşersen mutfağın kısa kenarı 6 − 2 = 4 m olur (36 + 28 = 64 m²)!'],

    // ==================== TEST 4 (7 SORU | s. 154–155) ====================
    [4, 1, 154, KONU_ALAN, 'C', ['4', '5', '6', '7'],
      'Alanı uzun kenara bölerek kısa kenarı buluruz: **72 ÷ 12 = 6 cm (C)**.',
      '12 ile kaçı çarparsak 72 cm² eder? 72 ÷ 12 = 6 cm!'],
    [4, 2, 154, KONU_ALAN, 'D', ['2', '3', '4', '5'],
      'Mavi L-bölgesinin üstteki ince şeridi `6 × 1 =` **6 cm²**’dir. Geriye sağdaki mavi dikdörtgene `21 − 6 =` **15 cm²** kalır. Sağ kısmın yüksekliği `1 + 2 =` **3 cm** olduğundan **|BC| = 15 ÷ 3 = 5 cm (D)** bulunur.',
      'Mavi bölgeyi ikiye ayır: Solda sarı kartın üstünde kalan şerit 6×1 = 6 cm², sağdaki dikey parça ise 21 − 6 = 15 cm² (yüksekliği 1+2=3 cm ➔ 15÷3 = 5 cm)!'],
    [4, 3, 154, KONU_ALAN, 'D', ['50', '75', '100', '150'],
      'Sağdan kesilen kare parçanın bir kenarı **10 cm** olduğuna göre başlangıçtaki büyük kâğıdın kısa kenarı da **10 cm**’dir. Çevresi 70 cm ise uzun kenarı `(70 ÷ 2) − 10 =` **25 cm** olur. Karenin 10 cm’si ayrılınca soldaki dikdörtgene `25 − 10 =` **15 cm** kalır. Alanı: **15 × 10 = 150 cm² (D)**.',
      'Büyük kâğıdın kısa kenarı karenin kenarına (10 cm) eşittir! Yarı çevre 35 cm olduğundan büyük uzun kenar 25 cm, kalan parça 15 cm × 10 cm = 150 cm² olur.'],
    [4, 4, 154, KONU_ALAN, 'B', ['90', '105', '120', '135'],
      'Duvar yatayda **4 sütun** (`20 ÷ 4 =` **5 cm**), dikeyde **7 satır** (`21 ÷ 7 =` **3 cm**) eş dikdörtgene ayrılmıştır. Bir küçük dikdörtgenin alanı `5 × 3 =` **15 cm²**’dir. Yeşil **F** harfi içinde toplam **7 eş dikdörtgen** boyalı olduğundan alanı: **7 × 15 = 105 cm² (B)**.',
      'Önce bir küçük kutunun kenarlarını bul (20÷4 = 5 cm ve 21÷7 = 3 cm ➔ alanı 15 cm²), sonra F harfindeki 7 kutuyla çarp!'],
    [4, 5, 155, KONU_ALAN, 'C', ['600', '900', '1200', '1500'],
      '30 cm orta çizgiye kadar olan **yarı saha** uzunluğudur! Tam sahanın uzun kenarı `30 × 2 =` **60 cm**, kısa kenarı **20 cm** olduğundan alanı: **60 × 20 = 1200 cm² (C)**.',
      'Görseldeki 30 cm sahanın sadece YARISINI gösteriyor! Tam boy 60 cm olduğu için 60 × 20 = 1200 cm².'],
    [4, 6, 155, KONU_ALAN, 'D', ['168', '180', '196', '216'],
      'Bir karenin çevresi 36 cm ise bir kenarı `36 ÷ 4 =` **9 cm**’dir (alanı `9×9 = 81 cm²`). Küçük dikdörtgenin bir kenarı karenin kenarıyla çakıştığı için **9 cm**, diğer kenarı `(24 ÷ 2) − 9 =` **3 cm**’dir (alanı `9×3 = 27 cm²`). Toplam alan (2 kare + 2 dikdörtgen): **(2 × 81) + (2 × 27) = 162 + 54 = 216 cm² (D)**.',
      'Karenin kenarı 36÷4 = 9 cm, dikdörtgenin kısa kenarı 12−9 = 3 cm! Büyük şekil (9+9=18 cm) × (9+3=12 cm) = 216 cm² olur.'],
    [4, 7, 155, KONU_ALAN, 'C', ['2700', '3000', '3300', '3600'],
      'Bir parkenin boyu **60 cm**, eni **10 cm**’dir. Dikeyde 3 sıra parke olduğu için zeminin kısa kenarı `3 × 10 =` **30 cm**’dir. Yatayda alt parke (**60 cm**) ile orta parke (**60 cm**) ortada **10 cm** üst üste hizalandığından zeminin uzun kenarı `60 + 60 − 10 =` **110 cm** olur. Zeminin alanı: **110 × 30 = 3300 cm² (C)**.',
      'Zeminin genişliğine dikkat: Sol alttaki 60 cm parke ile sağ ortadaki 60 cm parke 10 cm ortak örtüştüğü için zemin boyu 60 + 60 − 10 = 110 cm’dir!'],

    // ==================== TEST 5 (8 SORU | s. 158–159) ====================
    [5, 1, 158, KONU_AYNI_ALAN, 'C', ['A (6×12)', 'B (4×18)', 'C (2×38)', 'D (9×8)'],
      'Alanları çarpalım: A) `6 × 12 = 72 cm²`, B) `4 × 18 = 72 cm²`, **C) `2 × 38 = 76 cm²`**, D) `9 × 8 = 72 cm²`. Farklı olan **C** şıkkıdır.',
      '2 × 36 = 72 yapar; C şıkkında 2 × 38 = 76 cm² verildiği için diğerlerinden farklıdır!'],
    [5, 2, 158, KONU_AYNI_ALAN, 'D', ['A (8×15)', 'B (12×10)', 'C (4×30)', 'D (9×14)'],
      'A (`8×15 = 120`), B (`12×10 = 120`) ve C (`4×30 = 120`) dikdörtgenlerinin alanı 120 cm²’dir; **D şıkkında `9 × 14 = 126 cm²`** olduğu için 120 cm² değildir (**D**).',
      '9 × 14 çarpımının birler basamağı 9 × 4 = 36’dan 6 ile biter (126 cm²); 120 olamaz!'],
    [5, 3, 158, KONU_AYNI_ALAN, 'B', ['52', '50', '48', '46'],
      'Alanı 24 cm² olan dikdörtgenin çevresinin **en büyük** olması için kenarlar birbirine en uzak doğal sayılar yani **1 cm ve 24 cm** seçilir: Çevre = **2 × (1 + 24) = 50 cm (B)**.',
      '24 + 1 = 25 cm yarı çevredir; 2 ile çarptığında en büyük çevre 50 cm olur!'],
    [5, 4, 158, KONU_AYNI_ALAN, 'C', ['11', '22', '44', '88'],
      'Alanı 28 m² olan bahçede telin **en az** olması için birbirine en yakın çarpanlar (**4 m ve 7 m**) seçilir. Bahçenin çevresi `2 × (4 + 7) =` **22 m**’dir. **2 sıra tel** çekildiği için **2 × 22 = 44 m (C)** tel kullanılır.',
      '22 metre sadece 1 sıra tel (çevre) uzunluğudur; "2 sıra tel" çekildiği için 22 × 2 = 44 metre!'],
    [5, 5, 158, KONU_AYNI_ALAN, 'C', ['9', '11', '18', '24'],
      'Alanı 20 cm² olan dikdörtgenin çevresinin **en küçük** olması için birbirine en yakın çarpanlar (**4 cm ve 5 cm**) seçilir: Çevre = **2 × (4 + 5) = 18 cm (C)**.',
      '4 + 5 = 9 cm sadece iki kenarın toplamıdır; çevre 2 × 9 = 18 cm olur!'],
    [5, 6, 159, KONU_AYNI_ALAN, 'C', ['52', '48', '40', '38'],
      'Şekil **4 eş kareden** oluştuğu için 1 karenin alanı `64 ÷ 4 =` **16 cm²**, bir kenar uzunluğu ise **4 cm**’dir (`4×4=16`). Şeklin dış sınırında **10 kare kenarı** bulunduğundan çevresi: **10 × 4 = 40 cm (C)**.',
      'İçeride kalan ortak çizgiler çevreye katılmaz! Dış etrafındaki 10 kenarı sayıp 4 cm ile çarp (40 cm).'],
    [5, 7, 159, KONU_AYNI_ALAN, 'D', ['36', '45', '48', '54'],
      'Ters T biçimindeki şekil **6 eş kareden** oluşmaktadır ve dış çevresinde **14 kare kenarı** vardır. Çevre 42 cm olduğundan bir kenar `42 ÷ 14 =` **3 cm**, 1 karenin alanı `3 × 3 =` **9 cm²** olur. Tüm alan: **6 × 9 = 54 cm² (D)**.',
      'Dış kenarları tek tek saydığında 14 birim kenar = 42 cm (1 kenar = 3 cm) çıkar; 6 eş karenin alanı 6 × 9 = 54 cm²!'],
    [5, 8, 159, KONU_AYNI_ALAN, 'D', ['Mistik Mor', 'Deniz Esintisi', 'Bahar Çiçekleri', 'Orman Güzelliği'],
      'Dördünün de alanı 36 m² olsa bile odanın kısa kenarı **5 m**’dir! **Orman Güzelliği (D)** halısının kenarları **6 m × 6 m** olduğu için 6 m’lik kenar 5 m genişliğindeki odaya **sığmaz**.',
      'Alanı (36 m²) odanın alanından (75 m²) küçük olsa bile 6 metrelik halı eni, 5 metrelik oda genişliğinden taşar!'],

    // ==================== TEST 6 (11 SORU | s. 162–163) ====================
    [6, 1, 162, KONU_PROBLEM, 'C', ['28', '32', '36', '40'],
      'Şekli yatay bölersek: Üstteki yatay dikdörtgen `10 × 2 =` **20 cm²**; alttaki dikey parça (`6 − 2 = 4 cm` yükseklik ve `4 cm` taban) `4 × 4 =` **16 cm²** olur. Toplam alan: **20 + 16 = 36 cm² (C)**.',
      'Sol kenarın tamamı 6 cm olduğu için alt parçaya 6 − 2 = 4 cm yükseklik kalır: (10×2) + (4×4) = 36 cm²!'],
    [6, 2, 162, KONU_PROBLEM, 'C', ['34', '37', '40', '43'],
      'Dışarıya doğru çıkıntısız L şeklinin çevresi, en dıştaki tam dikdörtgen çerçevesinin çevresine eşittir (veya verilmeyen iç kenarlar `9−3=6 cm` ve `11−3=8 cm` bulunur): **3 + 11 + 9 + 3 + 6 + 8 = 40 cm (C)**.',
      'Pratik kural: L şeklinin çevresi 2 × (En geniş taban + En yüksek boy) = 2 × (9 + 11) = 40 cm’dir!'],
    [6, 3, 162, KONU_PROBLEM, 'D', ['42', '60', '72', '96'],
      'Sol dikey dikdörtgenin yüksekliği `6 + 6 =` **12 cm**, genişliği **5 cm** olduğundan alanı `5 × 12 =` **60 cm²**’dir. Sağ alttaki kare parçanın alanı `6 × 6 =` **36 cm²**’dir. Toplam alan: **60 + 36 = 96 cm² (D)**.',
      'Şekli dikey olarak iki parçaya ayır: Solda 5 × 12 = 60 cm², sağ altta 6 × 6 = 36 cm² ➔ 60 + 36 = 96 cm²!'],
    [6, 4, 162, KONU_PROBLEM, 'C', ['120', '140', '160', '180'],
      'Şekilde `4 + 1 + 2 + 3 =` **10 eş kare** vardır ve dış sınırında toplam **20 birim kenar** bulunur. Çevresi 80 cm olduğundan bir karenin kenarı `80 ÷ 20 =` **4 cm**, 1 karenin alanı `4 × 4 =` **16 cm²**’dir. Toplam alan: **10 × 16 = 160 cm² (C)**.',
      'Dış kenarları saydığında 20 kenar = 80 cm (1 kenar = 4 cm, 1 kare alanı = 16 cm²) çıkar; 10 kare × 16 = 160 cm²!'],
    [6, 5, 162, KONU_PROBLEM, 'D', ['35', '40', '50', '60'],
      'Alt yatay kenar **15 cm** (üstteki yatay parçaların toplamı da **15 cm**’dir). Sağ dikey kenar **10 cm**, sol dikey kenar **10 cm**, ek olarak ortadaki girintide **2 adet 5 cm** dikey duvar daha vardır: **15 + 15 + 10 + 10 + 5 + 5 = 60 cm (D)**.',
      'İçe doğru girinti (U çukuru) olduğunda 2 × (15 + 10) = 50 cm’ye çukurun iki yanındaki 5 + 5 = 10 cm duvarlar da eklenir (60 cm)!'],
    [6, 6, 162, KONU_PROBLEM, 'C', ['12', '25', '39', '42'],
      'Büyük karenin alanı `8 × 8 =` **64 cm²**, içteki küçük karenin alanı `5 × 5 =` **25 cm²**’dir. Arada kalan bölgenin alanı: **64 − 25 = 39 cm² (C)**.',
      'İki karenin alanlarını ayrı ayrı bulup birbirinden çıkar: 64 − 25 = 39 cm²!'],
    [6, 7, 163, KONU_PROBLEM, 'C', ['32', '34', '36', '38'],
      'Şekil **8 eş kareden** (ortada 5, üstte 2, altta 1) oluşmaktadır. 1 karenin alanı `32 ÷ 8 =` **4 cm²** olduğundan bir kenarı **2 cm**’dir. Şeklin dış çevresinde **18 birim kenar** bulunduğundan çevre: **18 × 2 = 36 cm (C)**.',
      '32 ÷ 8 = 4 cm² bir karenin alanıdır (kenarı 2 cm!). Dış sınırda 18 kenar olduğu için 18 × 2 = 36 cm.'],
    [6, 8, 163, KONU_PROBLEM, 'B', ['34', '29', '16', '12'],
      'Alanı 49 cm² olan karenin bir kenarı **7 cm**’dir (`7 × 7 = 49`). Kesilen dikdörtgenin kenarları `7 − 2 =` **5 cm** ve `7 − 3 =` **4 cm** olduğundan kesilen alan `5 × 4 =` **20 cm²**’dir. Kalan alan: **49 − 20 = 29 cm² (B)**.',
      'Karenin kenarı 7 cm’dir! Kesilen parçanın kenarları 2 ve 3 değil, 7−2 = 5 cm ve 7−3 = 4 cm’dir (49 − 20 = 29 cm²)!'],
    [6, 9, 163, KONU_PROBLEM, 'D', ['104', '140', '176', '212'],
      '`|KB| = 13 cm` ve alttaki dikdörtgenin kısa kenarı `9 cm` olduğundan üstteki karelerin bir kenarı `13 − 9 =` **4 cm**’dir. Alttaki dikdörtgenin alanı `20 × 9 =` **180 cm²**, üstteki **2 eş karenin** alanı `2 × (4 × 4) =` **32 cm²**’dir. Toplam alan: **180 + 32 = 212 cm² (D)**.',
      'Sağ kenarın tamamı 13 cm, alt kısım 9 cm olduğuna göre üstteki karelerin bir kenarı 4 cm’dir: 180 + 16 + 16 = 212 cm²!'],
    [6, 10, 163, KONU_PROBLEM, 'B', ['500', '1000', '1500', '2000'],
      'Üst üste yatay dizilen **4 eş kitabın** kalınlığı (`4 × 5 =` **20 cm**), dikey duran 1 kitabın boyuna (ve raf yüksekliğine) eşittir! Rafın yatay genişliği: `5 cm (Matematik) + 20 cm (4 yatay) + 5 cm (Fen) + 20 cm (4 yatay) =` **50 cm**. Raf alanı: **20 × 50 = 1000 cm² (B)**.',
      'Harika bir mantık ipucu: Yatay üst üste 4 kitap tam raf boyunu doldurduğu için bir kitabın uzunluğu 4 × 5 = 20 cm’dir!'],
    [6, 11, 163, KONU_PROBLEM, 'C', ['280', '308', '336', '364'],
      'Duvarın tüm alanı `6 × 5 =` **30 m²**, pencerenin alanı `2 × 1 =` **2 m²** olduğundan boyanacak alan `30 − 2 =` **28 m²**’dir. 1 m² 12 dakikada boyandığına göre: **28 × 12 = 336 dakika (C)**.',
      '30 m² duvardan 2 m² pencereyi çıkarıp kalan 28 m²’yi 12 dakika ile çarpmalısın (336 dk)!'],

    // ==================== TEST 7: BECERİ TEMELLİ 1 (6 SORU | s. 164–165) ====================
    [7, 1, 164, KONU_BECERI, 'A', ['40', '49', '58', '67'],
      'Sol kenarda `3 + 5 =` **8 cm** olduğundan kâğıt **8 × 8 = 64 cm²**’lik bir karedir. Kesilip çıkarılan parçalar: `3 × 5 = 15 cm²` ve `3 × 3 = 9 cm²` (toplam **24 cm²**). Kalan alan: **64 − 24 = 40 cm² (A)**.',
      'Sol kenardaki 3 cm ve 5 cm’yi toplayarak büyük karenin bir kenarının 8 cm (alanının 64 cm²) olduğunu bul!'],
    [7, 2, 164, KONU_BECERI, 'C', ['35', '40', '45', '50'],
      'Kullanılan toplam tel uzunluğu: `3000 TL ÷ 10 TL =` **300 m**. **2 sıra tel** çekildiği için tarlanın **çevresi** `300 ÷ 2 =` **150 m**’dir. Yarı çevre `150 ÷ 2 = 75 m`, uzun kenar ise **75 − 30 = 45 m (C)** bulunur.',
      '300 metre 2 sıra telin uzunluğudur! Önce 2’ye bölüp 1 sıra çevreyi (150 m), sonra yarı çevreden (75 − 30) uzun kenarı (45 m) bul.'],
    [7, 3, 164, KONU_BECERI, 'A', ['86', '91', '96', '101'],
      'Bir dikdörtgenin **köşelerinden** kareler kesilip çıkarıldığında eksilen iki dış kenarın yerine eşit uzunlukta iki yeni iç kenar gelir; yani **çevre uzunluğu hiç değişmez!** İlk çevre = **2 × (25 + 18) = 2 × 43 = 86 cm (A)**.',
      'Çok pratik geometri kuralı: Köşeden kare kesmek alanı azaltır ama ÇEVREYİ DEĞİŞTİRMEZ! 2 × (25 + 18) = 86 cm.'],
    [7, 4, 165, KONU_BECERI, 'B', ['42', '52', '56', '60'],
      'Dış dikdörtgenin alanı `10 × 8 =` **80 cm²**. İçteki boşluklar: 2 kare (`3×3 = 9` ve `3×3 = 9`) + 1 ağız dikdörtgeni (`5×2 = 10`) = **9 + 9 + 10 = 28 cm²**. Mavi boyalı alan: **80 − 28 = 52 cm² (B)**.',
      '80 cm²’den içerideki üç beyaz parçanın alanları toplamını (9 + 9 + 10 = 28 cm²) çıkar!'],
    [7, 5, 165, KONU_BECERI, 'C', ['12', '16', '18', '20'],
      'Kare salonun alanı 36 m² ise bir kenarı **6 m**’dir (`6×6=36`). Mutfağın yatay kenarı salonla aynı (**6 m**) ve alanı 18 m² olduğundan dikey kenarı `18 ÷ 6 =` **3 m** olur. Böylece evin sağ dikey boyu `6 + 3 =` **9 m**’dir. Sol yarı (Banyo+Oda+Hol) `5 × 9 =` **45 m²**’dir. Banyo (`3×4 = 12 m²`) ve Oda (`5×3 = 15 m²`) çıkarılırsa **Hol = 45 − (12 + 15) = 18 m² (C)**.',
      'Salon (6×6) ve Mutfaktan (6×3) evin toplam dikey boyunun 9 m olduğunu bul! Sol blok 5×9 = 45 m²’den Banyo (12) ve Odayı (15) çıkar.'],
    [7, 6, 165, KONU_BECERI, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Sol kenarda 5 kısa kenar `5 × 12 =` **60 cm** olduğu için KLMN karesinin bir kenarı 60 cm, küçük dikdörtgenlerin uzun kenarı `60 ÷ 2 =` **30 cm**’dir (`12 cm × 30 cm`). Şıklarda kullanılan parça sayıları ve açıkta kalan uzun kenarlar hesaplandığında çevre uzunluğu en fazla olan **B şıkkıdır**.',
      'Her bir dikdörtgen 12 cm × 30 cm ölçüsündedir; parçalar uç uca ve ince temasla dizildiğinde dışta kalan 30 cm’lik uzun kenar sayısı en çok B’dedir!'],

    // ==================== TEST 8: BECERİ TEMELLİ 2 (5 SORU | s. 166–167) ====================
    [8, 1, 166, KONU_BECERI, 'C', ['42', '48', '63', '78'],
      'Her küçük karenin kenarı **3 cm**’dir. **12 eş kareyle** oluşturulabilecek dikdörtgenler: 1) `1×12` kare ➔ `3 cm × 36 cm` (Çevre = **78 cm**), 2) `2×6` kare ➔ `6 cm × 18 cm` (Çevre = **48 cm**), 3) `3×4` kare ➔ `9 cm × 12 cm` (Çevre = **42 cm**). **63 cm (C)** olamaz (üstelik çift sayı bile değildir!).',
      'Tam sayılardan oluşan bir dikdörtgenin çevresi 2 × (Kısa + Uzun) olduğu için her zaman ÇİFT sayıdır; tek sayı olan 63 kesinlikle olamaz!'],
    [8, 2, 166, KONU_BECERI, 'A', ['54', '60', '90', '105'],
      'Kâğıdın kısa kenarı **6 cm** olduğundan mavi eş karelerin birer kenarı da **6 cm**’dir. İki mavi kare yatayda `6 + 6 = 12 cm` yer kaplar; beyaz dikdörtgenin diğer kenarına `21 − 12 =` **9 cm** kalır. Beyaz bölgenin alanı: **6 × 9 = 54 cm² (A)**.',
      'Mavi bölgeler KARE olduğu için yatay kenarları da 6’şar cm’dir: 21 − (6 + 6) = 9 cm beyaz kenar ➔ 9 × 6 = 54 cm²!'],
    [8, 3, 166, KONU_BECERI, 'D', ['120', '144', '180', '192'],
      'Kareli zeminde dış çerçeve **ABCD** yatayda **8 birim**, dikeyde **4 birim**dir; çevresi `2 × (8 + 4) =` **24 birim = 96 cm** olduğundan **1 birim kare kenarı = `96 ÷ 24 =` 4 cm**’dir! İçteki yeşil **KLMN** dikdörtgeni `6 birim × 2 birim` yani **`24 cm × 8 cm`**’dir. Alanı: **24 × 8 = 192 cm² (D)**.',
      '1 birim kareyi 1 cm sanma! Önce ABCD’nin 24 birimlik çevresini 96 cm’ye bölerek 1 birimin 4 cm olduğunu bul: KLMN = (6×4) × (2×4) = 192 cm²!'],
    [8, 4, 167, KONU_BECERI, 'C', ['760', '786', '792', '808'],
      'Kartonun tüm alanı: `45 × 20 =` **900 cm²**. Albümde toplam `4 + 2 + 3 =` **9 adet** fotoğraf vardır ve bir fotoğrafın alanı `3 × 4 =` **12 cm²**’dir (`9 × 12 =` **108 cm²**). Fotoğraflar dışında kalan alan: **900 − 108 = 792 cm² (C)**.',
      'Aile ağacındaki tüm fotoğrafları say (üstte 4, ortada 2, altta 3 = 9 fotoğraf): 900 − (9 × 12) = 900 − 108 = 792 cm²!'],
    [8, 5, 167, KONU_BECERI, 'C', ['11', '22', '33', '44'],
      'Büyük mavi karenin bir kenarı `44 ÷ 4 =` **11 cm**, küçük mavi karenin bir kenarı `12 ÷ 4 =` **3 cm**’dir. Şeklin tamamı büyük bir kare olduğundan sarı dikdörtgenlerin her birinin kenarları komşu oldukları bu iki mavi karenin kenarlarına (**11 cm ve 3 cm**) eşittir! Bir sarı dikdörtgenin alanı: **11 × 3 = 33 cm² (C)**.',
      'Sarı dikdörtgenin uzun kenarı büyük mavi karenin kenarına (44÷4 = 11 cm), kısa kenarı küçük mavi karenin kenarına (12÷4 = 3 cm) eşittir: 11 × 3 = 33 cm²!']
  ];

  /* --------------------------------------------------------------------------
   * 3. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR_T3.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema3/test${testNo}_s${sNoPad}.png`;
    const genisMi = GENIS_GORSEL_T3.has(`${testNo}_${soruNo}`);
    const testEtiketi = testNo >= 7 ? `Beceri Testi ${testNo - 6} (Test ${testNo})` : `Test ${testNo}`;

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
      id: `t3_test${testNo}_s${soruNo}`,
      temaNo: 3,
      testNo,
      soruNo,
      altKonu,
      sayfaNo: `${testEtiketi} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: testEtiketi,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="3. Tema ${testEtiketi} Soru ${soruNo} (Sayfa ${sayfa})"
            onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            style="width:100%;max-width:${genisMi ? '770px' : '535px'};max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);"
          />
          <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
            📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
            <span style="font-weight:600;font-size:12.5px;"><code>sorular_tema3_paket1.zip</code> içindeki <code>tema3</code> klasörünü <code>sorular/</code> klasörüne eklediğinde orijinal kitap sorusu burada görünecek.</span>
          </div>
        </div>`,
      metin: `<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele (istersen <b>✏️ Soru Üstü Kalem</b>, <b>🧮 Akıllı 4 İşlem</b> veya <b>🔬 Görsel Lab Alan/Çevre Izgarası</b> kullan) ve doğru seçeneği işaretle:</div>`,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**3. Tema • ${testEtiketi} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI_T3[altKonu] || ikizCevreAlanProblem
    };
  });

  const paket = {
    paketId: 'tema3_paket1_test1_8',
    paketAdi: '3. Tema Tam Paket (Test 1–8 | s. 146–167)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* --------------------------------------------------------------------------
   * 4. 3. TEMA HIZLI TEST SEÇİCİ BARI (T1–T6 + BECERİ 1–2)
   * -------------------------------------------------------------------------- */
  function tema3TumSorulariTopla() {
    const liste = [];
    const gorulen = new Set();
    (window.SORU_PAKETLERI || []).forEach((pk) => {
      (pk.sorular || []).forEach((s) => {
        if (s.temaNo === 3 && s.testNo && !gorulen.has(s.id)) {
          gorulen.add(s.id);
          liste.push(s);
        }
      });
    });
    return liste.sort((a, b) => (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
  }

  function birlesikTema3BariBagla() {
    const app = window.Mat5Uygulama;
    if (!app || app._tema3BarBaglandi) return;
    app._tema3BarBaglandi = true;

    const oncekiSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      oncekiSoruYukle(soruNesnesi);
      if (!soruNesnesi || soruNesnesi.temaNo !== 3) return;

      const ic = document.getElementById('m5-soru-ic');
      if (!ic) return;

      Array.from(ic.children).forEach((ch) => {
        if (ch.querySelector && ch.querySelector('[data-hizli-test-t3]')) {
          ch.remove();
        }
      });

      const tumT3 = tema3TumSorulariTopla();
      if (!tumT3.length) return;

      const mevcutTestNolar = Array.from(new Set(tumT3.map((s) => s.testNo))).sort((a, b) => a - b);
      const aktifTest = soruNesnesi.testNo || soruNesnesi._kaynakTestNo || mevcutTestNolar[0];
      const testSorulari = tumT3.filter((s) => s.testNo === aktifTest);

      let kayitliCozulen = {};
      try {
        const ham = localStorage.getItem('mat5_maarif_kesif_ussu_v1');
        if (ham) kayitliCozulen = (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
      } catch (_) {}

      const bar = document.createElement('div');
      bar.style.cssText = 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;margin-bottom:12px;position:relative;z-index:6;';
      bar.innerHTML = `
        <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
          <span style="font-size:12px;font-weight:800;color:#065f46;margin-right:3px;">📏 3. Tema (Test 1–8):</span>
          ${mevcutTestNolar.map((tNo) => {
            const etiket = tNo >= 7 ? `Beceri ${tNo - 6}` : `T${tNo}`;
            const aktifMi = tNo === aktifTest;
            return `<button type="button" data-hizli-test-t3="${tNo}" title="3. Tema Test ${tNo}" style="border:none;border-radius:7px;padding:4px 8px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo >= 7 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo >= 7 ? '#92400e' : '#334155')};">${etiket}</button>`;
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

      bar.querySelectorAll('[data-hizli-test-t3]').forEach((btn) => {
        btn.onclick = () => {
          const hedefT = Number(btn.dataset.hizliTestT3);
          const ilk = tumT3.find((x) => x.testNo === hedefT);
          if (ilk) app.soruYukle(ilk);
        };
      });
      bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
        btn.onclick = () => {
          const hedefS = tumT3.find((x) => x.id === btn.dataset.hizliSoru);
          if (hedefS) app.soruYukle(hedefS);
        };
      });
    };

    if (app.aktifSoru && app.aktifSoru.id === 'ornek_t3_s1' && sorular.length > 0) {
      app.soruYukle(sorular[0]);
    } else if (app.aktifSoru && app.aktifSoru.temaNo === 3) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', birlesikTema3BariBagla);
  } else {
    setTimeout(birlesikTema3BariBagla, 0);
  }
})();