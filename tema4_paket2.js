/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 4. TEMA PAKET 2 (TEST 8–14 | 62 SORU | s. 196–211)
 * Konular: Yüzdeler, Kesir - Yüzde ve Ondalık Gösterimleri Karşılaştırma,
 *          Beceri - Bağlam Temelli Test 1–4
 * Dosya: tema4_paket2.js
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. YARDIMCI FONKSİYONLAR VE 3 ADET VEKTÖREL SVG İKİZ SORU ÜRETİCİSİ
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
          for (const f of [2, 3, -1, 5, 8]) {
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

  // İkiz Üretici 1: Yüzdeler (Eş Parçalı Modelde Hedef Yüzde İçin Kaç Parça Daha Boyanmalı?)
  function ikizYuzdeler() {
    const senaryo = rastgeleSec([
      { satir: 2, sutun: 10, mevcut: 3, hedefYuzde: 45 }, // 20 kare, %45 = 9 kare -> 9 - 3 = 6
      { satir: 4, sutun: 5, mevcut: 5, hedefYuzde: 65 },  // 20 kare, %65 = 13 kare -> 13 - 5 = 8
      { satir: 5, sutun: 5, mevcut: 6, hedefYuzde: 56 },  // 25 kare, %56 = 14 kare -> 14 - 6 = 8
      { satir: 2, sutun: 5, mevcut: 2, hedefYuzde: 70 },  // 10 kare, %70 = 7 kare -> 7 - 2 = 5
      { satir: 4, sutun: 5, mevcut: 4, hedefYuzde: 55 }   // 20 kare, %55 = 11 kare -> 11 - 4 = 7
    ]);

    const toplamKare = senaryo.satir * senaryo.sutun;
    const kat = 100 / toplamKare;
    const hedefKare = senaryo.hedefYuzde / kat;
    const gerekenEk = hedefKare - senaryo.mevcut;

    const hw = Math.floor(270 / senaryo.sutun);
    const hh = Math.floor(108 / senaryo.satir);
    const bx = Math.floor((400 - hw * senaryo.sutun) / 2);
    const by = 18;

    let iz = '';
    let sayac = 0;
    for (let r = 0; r < senaryo.satir; r++) {
      for (let c = 0; c < senaryo.sutun; c++) {
        const boyali = sayac < senaryo.mevcut;
        iz += `<rect x="${bx + c * hw}" y="${by + r * hh}" width="${hw}" height="${hh}" fill="${boyali ? '#f59e0b' : '#ffffff'}" stroke="#78350f" stroke-width="2"/>`;
        sayac++;
      }
    }

    const svg = `
      <svg viewBox="0 0 400 152" class="soru-svg">
        ${iz}
        <text x="200" y="142" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">
          ${toplamKare} eş bölmeden ${senaryo.mevcut} tanesi boyalıdır (Hedef: %${senaryo.hedefYuzde})
        </text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(gerekenEk), dogruMu: true },
      { deger: String(hedefKare), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${hedefKare} toplam boyalı olması gereken bölme sayısıdır! Şekilde zaten ${senaryo.mevcut} bölme boyalı olduğu için ${hedefKare} − ${senaryo.mevcut} işlemini yapmalısın.` },
      { deger: String(gerekenEk + 1), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: %${senaryo.hedefYuzde} = ${senaryo.hedefYuzde}/100 kesrini ${kat} ile sadeleştirirsen ${hedefKare}/${toplamKare} olur; ${hedefKare} − ${senaryo.mevcut} = ${gerekenEk} bulunur.` },
      { deger: String(Math.max(1, gerekenEk - 2)), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Paydası ${toplamKare} olan kesri 100’e tamamlamak için ${kat} ile genişletiriz. Hedef pay ${hedefKare} olmalıdır!` }
    ]);

    return {
      id: 'ikiz_t4_yuzde_' + Date.now(),
      temaNo: 4,
      altKonu: 'Yüzdeler',
      sayfaNo: '♾️ İkiz Soru • Test 8–9',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıda eş bölmelere ayrılmış şekilde boyalı bölgelerin tüm şeklin %${senaryo.hedefYuzde}’ini göstermesi için kaç tane daha bölme boyanmalıdır?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Şekilde toplam **${toplamKare} eş bölme** vardır ve **${senaryo.mevcut}** tanesi boyalıdır.`,
        `2. **%${senaryo.hedefYuzde} = ${senaryo.hedefYuzde}/100** kesrini **${kat} ile sadeleştirirsek** **${hedefKare}/${toplamKare}** elde edilir (toplam ${hedefKare} bölme boyalı olmalıdır).`,
        `3. Boyanması gereken ek bölme sayısı: **${hedefKare} − ${senaryo.mevcut} = ${gerekenEk}** bulunur.`
      ],
      ikizUret: ikizYuzdeler
    };
  }

  // İkiz Üretici 2: Kesir, Yüzde ve Ondalık Gösterimleri Karşılaştırma
  function ikizKesirYuzdeOndalik() {
    const paket = rastgeleSec([
      {
        baslik: 'Pamuk Oranları',
        u1: ['Kırmızı Gömlek', '%64', 64],
        u2: ['Mavi Gömlek', '3/4', 75],
        u3: ['Yeşil Gömlek', '0,7', 70]
      },
      {
        baslik: 'Test Başarı Oranları',
        u1: ['Ayşe', '0,8', 80],
        u2: ['Burak', '17/20', 85],
        u3: ['Cem', '%78', 78]
      },
      {
        baslik: 'Peynir Satış Miktarları',
        u1: ['İnek Peyniri', '%45', 45],
        u2: ['Koyun Peyniri', '0,5', 50],
        u3: ['Keçi Peyniri', '2/5', 40]
      },
      {
        baslik: 'Şarj Doluluk Oranları',
        u1: ['Tablet', '13/25', 52],
        u2: ['Telefon', '0,6', 60],
        u3: ['Saat', '%58', 58]
      }
    ]);

    const ogeler = [paket.u1, paket.u2, paket.u3];
    const sirali = ogeler.toSorted((a, b) => b[2] - a[2]);
    const dogruMetin = `${sirali[0][0]} > ${sirali[1][0]} > ${sirali[2][0]}`;
    const tersMetin = `${sirali[2][0]} > ${sirali[1][0]} > ${sirali[0][0]}`;
    const yanlisOndalik = `${sirali[1][0]} > ${sirali[0][0]} > ${sirali[2][0]}`;
    const yanlisKesir = `${sirali[0][0]} > ${sirali[2][0]} > ${sirali[1][0]}`;

    const svg = `
      <svg viewBox="0 0 420 128" class="soru-svg">
        ${ogeler.map((o, i) => `
          <rect x="${15 + i * 132}" y="18" width="124" height="90" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
          <text x="${77 + i * 132}" y="46" text-anchor="middle" font-size="12.5" font-weight="900" fill="#166534">${o[0]}</text>
          <text x="${77 + i * 132}" y="84" text-anchor="middle" font-size="21" font-weight="900" fill="#0f172a">${o[1]}</text>
        `).join('')}
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: dogruMetin, dogruMu: true },
      { deger: tersMetin, dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Küçükten büyüğe sıraladın! Soruda BÜYÜKTEN KÜÇÜĞE (>) sıralanışı soruluyor.' },
      { deger: yanlisOndalik, dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Tek basamaklı ondalık gösterimi (ör. 0,7 veya 0,8) yüzdeye çevirirken %7 değil %70 (%80) olduğuna dikkat et!' },
      { deger: yanlisKesir, dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Üç değeri de paydası 100 olacak şekilde YÜZDE (%) cinsine çevirip karşılaştırmalısın!' }
    ]);

    return {
      id: 'ikiz_t4_kyo_' + Date.now(),
      temaNo: 4,
      altKonu: 'Kesir, Yüzde ve Ondalık Karşılaştırma',
      sayfaNo: '♾️ İkiz Soru • Test 10',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıdaki kartlarda verilen ${paket.baslik.toLowerCase()}nın büyükten küçüğe doğru sıralanışı aşağıdakilerden hangisidir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Hepsini **yüzde (%)** gösterimine çevirelim: **${ogeler[0][0]} = %${ogeler[0][2]}**, **${ogeler[1][0]} = %${ogeler[1][2]}**, **${ogeler[2][0]} = %${ogeler[2][2]}**.`,
        `2. Büyükten küçüğe sıraladığımızda: **${dogruMetin}** elde edilir.`
      ],
      ikizUret: ikizKesirYuzdeOndalik
    };
  }

  // İkiz Üretici 3: Beceri - Bağlam Temelli (Cetvelde Kalem Ölçümü veya Terazi Karşılaştırması)
  function ikizBeceriTema4() {
    if (Math.random() < 0.5) {
      // Cetvel üzerinde 0'dan başlamayan kalem ölçümü
      const basCm = rastgeleSec([2, 3, 4]);
      const boyTam = rastgeleSec([4, 5]);
      const boyMm = rastgeleSec([2, 3, 4, 6, 7, 8]);
      const bitis = `${basCm + boyTam},${boyMm}`;
      const gercekBoy = `${boyTam},${boyMm}`;
      const bitisNum = basCm + boyTam + boyMm / 10;

      let cetvelCizgileri = '';
      for (let cm = 0; cm <= 10; cm++) {
        const x = 35 + cm * 33;
        cetvelCizgileri += `<line x1="${x}" y1="78" x2="${x}" y2="96" stroke="#0f172a" stroke-width="2"/>`;
        cetvelCizgileri += `<text x="${x}" y="114" text-anchor="middle" font-size="12" font-weight="800">${cm}</text>`;
        if (cm < 10) {
          for (let mm = 1; mm < 10; mm++) {
            const mx = (x + mm * 3.3).toFixed(1);
            cetvelCizgileri += `<line x1="${mx}" y1="78" x2="${mx}" y2="${mm === 5 ? 90 : 85}" stroke="#475569" stroke-width="1"/>`;
          }
        }
      }
      const kalemX1 = 35 + basCm * 33;
      const kalemX2 = (35 + bitisNum * 33).toFixed(1);

      const svg = `
        <svg viewBox="0 0 400 135" class="soru-svg">
          <rect x="20" y="78" width="360" height="46" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
          ${cetvelCizgileri}
          <!-- Kalem -->
          <line x1="${kalemX1}" y1="36" x2="${kalemX1}" y2="78" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,3"/>
          <line x1="${kalemX2}" y1="44" x2="${kalemX2}" y2="78" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,3"/>
          <rect x="${kalemX1}" y="36" width="${(Number(kalemX2) - kalemX1 - 14).toFixed(1)}" height="16" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.8"/>
          <polygon points="${Number(kalemX2) - 14},36 ${kalemX2},44 ${Number(kalemX2) - 14},52" fill="#fcd34d" stroke="#1e3a8a" stroke-width="1.5"/>
        </svg>`;

      const { siklar, dogru, hataAnalizi } = siklariKaristir([
        { deger: gercekBoy, dogruMu: true },
        { deger: bitis, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Kalemin sol ucu 0’dan değil ${basCm} cm çizgisinden başlıyor! ${bitis}’ten ${basCm} tamı çıkarmalısın.` },
        { deger: `${boyTam},${boyMm + 1}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Milimetre çizgilerini dikkatli say: Sağ uç ${bitis} cm hizasında olduğundan boyu ${gercekBoy} cm olur.` },
        { deger: `${boyTam + 1},${boyMm}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${basCm + boyTam} − ${basCm} = ${boyTam} tam eder; tam kısmı 1 fazla aldın!` }
      ]);

      return {
        id: 'ikiz_t4_cetvel_' + Date.now(),
        temaNo: 4,
        altKonu: 'Beceri - Bağlam Temelli Test 1–4',
        sayfaNo: '♾️ İkiz Soru • Beceri Testi',
        zorluk: 'İkiz Pekiştirme',
        metin: `Sol ucu cetvelin ${basCm} cm çizgisi üzerinde olan yukarıdaki kalemin boyu kaç santimetredir?`,
        svg,
        siklar,
        dogru,
        hataAnalizi,
        cozumAdimlari: [
          `1. Kalemin sol ucu **${basCm} cm**, sağ ucu ise **${bitis} cm** çizgisi üzerindedir.`,
          `2. Kalemin boyu: **${bitis} − ${basCm} = ${gercekBoy} cm** bulunur.`
        ],
        ikizUret: ikizBeceriTema4
      };
    }

    // Terazi kefesi karşılaştırması (sol kefe ağır: bilesik kesir > ?)
    const secim = rastgeleSec([
      { pay: 13, payda: 4, esit: 3.25, a: '3,1', b: '3,2', c: '3,24', d: '3,28' },
      { pay: 17, payda: 5, esit: 3.40, a: '3,2', b: '3,35', c: '3,39', d: '3,42' },
      { pay: 19, payda: 4, esit: 4.75, a: '4,5', b: '4,68', c: '4,74', d: '4,8' },
      { pay: 9, payda: 4, esit: 2.25, a: '2,1', b: '2,2', c: '2,23', d: '2,3' }
    ]);

    const svg = `
      <svg viewBox="0 0 400 155" class="soru-svg">
        <polygon points="185,142 215,142 200,48" fill="#334155"/>
        <line x1="85" y1="68" x2="315" y2="38" stroke="#0f172a" stroke-width="4"/>
        <!-- Sol ağır kefe -->
        <line x1="85" y1="68" x2="60" y2="112" stroke="#64748b" stroke-width="2"/>
        <line x1="85" y1="68" x2="110" y2="112" stroke="#64748b" stroke-width="2"/>
        <rect x="48" y="112" width="74" height="10" rx="4" fill="#1e293b"/>
        <rect x="60" y="76" width="50" height="36" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <text x="85" y="99" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">${secim.pay}/${secim.payda} kg</text>
        <!-- Sağ hafif kefe -->
        <line x1="315" y1="38" x2="290" y2="82" stroke="#64748b" stroke-width="2"/>
        <line x1="315" y1="38" x2="340" y2="82" stroke="#64748b" stroke-width="2"/>
        <rect x="278" y="82" width="74" height="10" rx="4" fill="#1e293b"/>
        <rect x="292" y="48" width="46" height="34" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="315" y="70" text-anchor="middle" font-size="16" font-weight="900" fill="#b45309">?</text>
      </svg>`;

    const esitMetin = String(secim.esit.toFixed(2)).replace('.', ',');
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${secim.d} kg`, dogruMu: true },
      { deger: `${secim.a} kg`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sol kefe (${esitMetin} kg) daha ağır olduğu için ${secim.a} kg sağ kefeye YAZILABİLİR! Soruda hangisi YAZILAMAZ diye soruluyor.` },
      { deger: `${secim.b} kg`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${secim.pay}/${secim.payda} = ${esitMetin} kg’dır. ${secim.b} kg bundan hafif olduğu için sağ kefede yukarıda kalabilir!` },
      { deger: `${secim.c} kg`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${secim.c} < ${esitMetin} olduğu için sağ kefeye yazılabilir; ${esitMetin}’ten BÜYÜK olan şıkkı bulmalısın!` }
    ]);

    return {
      id: 'ikiz_t4_terazi_' + Date.now(),
      temaNo: 4,
      altKonu: 'Beceri - Bağlam Temelli Test 1–4',
      sayfaNo: '♾️ İkiz Soru • Beceri Testi',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Terazi görselinde sol kefe daha aşağıda olduğuna göre sağ kefedeki "?" yerine aşağıdaki kütlelerden hangisi yazılamaz?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Sol kefedeki **${secim.pay}/${secim.payda}** kesrini ondalık gösterime çevirelim: **${esitMetin} kg**.`,
        `2. Sol kefe aşağıda (daha ağır) olduğu için **? < ${esitMetin} kg** olmalıdır.`,
        `3. **${secim.d} kg** değeri ${esitMetin} kg’dan büyük olduğu için sağ kefeye **yazılamaz**.`
      ],
      ikizUret: ikizBeceriTema4
    };
  }

  const IKIZ_HARITASI_T4P2 = {
    'Yüzdeler': ikizYuzdeler,
    'Kesir, Yüzde ve Ondalık Karşılaştırma': ikizKesirYuzdeOndalik,
    'Beceri - Bağlam Temelli Test 1–4': ikizBeceriTema4
  };

  /* --------------------------------------------------------------------------
   * 2. TEST 8–14 TÜM 62 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozumMetni, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_YUZDE = 'Yüzdeler';
  const KONU_KARSILASTIR = 'Kesir, Yüzde ve Ondalık Karşılaştırma';
  const KONU_BECERI = 'Beceri - Bağlam Temelli Test 1–4';

  const GENIS_GORSEL_T4P2 = new Set([
    '11_3', '11_6', '12_3', '12_6',
    '13_3', '13_4', '13_5', '13_6',
    '14_5', '14_6', '14_7'
  ]);

  const HAM_SORULAR_T4P2 = [
    // ==================== TEST 8 (13 SORU | s. 196–197) ====================
    [8, 1, 196, KONU_YUZDE, 'B', ['0,56', '% 56', '5,6', '56,00'],
      '`14/25` kesrini paydası 100 olacak şekilde **4 ile genişletirsek** `(14×4) / (25×4) = 56/100 =` **`% 56` (B)** bulunur.',
      '0,56 ondalık gösterimidir; soruda YÜZDE (%) sembolü ile gösterimi isteniyor (% 56)!'],
    [8, 2, 196, KONU_YUZDE, 'D', ['% 2,7', '% 0,27', '% 270', '% 27'],
      '`0,27` ondalık gösterimi "sıfır tam yüzde yirmi yedi" (`27/100`) olduğundan yüzde gösterimi **`% 27` (D)** olur.',
      '0,27 = 27/100 olduğu için doğrudan % sembolünün yanına 27 yazılır (% 27)!'],
    [8, 3, 196, KONU_YUZDE, 'A', ['36', '38', '40', '45'],
      '`9/25` kesrini **4 ile genişletirsek `36/100 = %36`** olur. `%36 < %A` olması için A sayısı 36’dan büyük olmalıdır; **36 (A)** yazılırsa eşit olur, olamaz!',
      '9/25 = %36’dır! Küçüktür (<) işareti olduğu için A yerine 36 yazarsan %36 < %36 yanlış olur.'],
    [8, 4, 196, KONU_YUZDE, 'D', ['IV', 'III', 'II', 'I'],
      'Hepsini yüzdeye çevirelim: **I)** `0,9 = 0,90 =` **`%90`**, **II)** **`%67`**, **III)** `19/25 = 76/100 =` **`%76`**, **IV)** `0,04 =` **`%4`**. En büyük olan **I (`%90`) ➔ D şıkkıdır**.',
      '0,9 sayısını %9 sanma! 0,9 = 9/10 = 90/100 = %90 olduğu için hepsinden büyüktür (I numara D şıkkında)!'],
    [8, 5, 196, KONU_YUZDE, 'C', ['4,7', '4,07', '0,47', '0,407'],
      '`% 47 = 47/100` olduğundan tam kısmı 0, virgülden sonraki kısmı iki basamaklı `47` olur: **`0,47` (C)**.',
      'Payda 100 olduğunda virgülden sonra 2 basamak yer alır: %47 = 47/100 = 0,47!'],
    [8, 6, 196, KONU_YUZDE, 'B', ['% 3', '% 30', '% 70', '% 100'],
      'Şekilde `2 × 5 =` **10 eş bölmeden 3 tanesi** boyalıdır (`3/10`). **10 ile genişletirsek** `30/100 =` **`% 30` (B)** elde edilir.',
      '10 parçada 3 boyalı varsa %3 değil, 10 ile genişletildiğinde 30/100 = %30 olur!'],
    [8, 7, 196, KONU_YUZDE, 'A', ['6,4', '0,64', '32/50', '64/100'],
      '`% 64 = 64/100 = 32/50 = 0,64`’tür. **`6,4` (A)** sayısı `64/10 = 640/100` (`%640`) olduğu için `%64`’e eşit değildir.',
      '0,64 ile 6,4 farklı sayılardır; 6,4 sayısı 6 tam onda dört (%640) demektir!'],
    [8, 8, 197, KONU_YUZDE, 'C', ['% 26', '% 130', '% 260', '% 2600'],
      'Sayı doğrusunda **2 ile 3** arası **5 eş bölmeye** ayrılmış ve 2’den sonraki **3. çizgi** gösterilmiştir: `2 tam 3/5 = 13/5`. Paydayı 100 yapmak için **20 ile genişletirsek** `260/100 =` **`% 260` (C)** bulunur.',
      'Ok 0 ile 1 arasında değil, 2 ile 3 arasındadır (2,6 = 260/100 = %260)!'],
    [8, 9, 197, KONU_YUZDE, 'C', ['Yeşil', 'Sarı', 'Kırmızı', 'Mavi'],
      'Mavi (`42/100 = %42`), Sarı (`21/50 = 42/100 = %42`) ve Yeşil (`0,42 = %42`) balonlar `%42`’ye eşittir. **Kırmızı (C)** balondaki **`4,2`** (`4,20 = %420`) eşit olmadığı için patlar.',
      '4,2 = 4,20 olduğu için %42’ye değil %420’ye eşittir (Kırmızı balon)!'],
    [8, 10, 197, KONU_YUZDE, 'D', ['15', '20', '25', '30'],
      'Kolideki toplam **10 yumurtadan 3 tanesi** kırıktır (`3/10`). **10 ile genişletirsek** `30/100 =` **`% 30` (D)** kırık bulunur.',
      'Toplam 10 yumurta içinde 3 kırık yumurta var: 3/10 = 30/100 = %30!'],
    [8, 11, 197, KONU_YUZDE, 'A', ['3', '4', '5', '6'],
      'Şekilde `2 × 10 =` **20 eş bölme** vardır ve şu an **4 tanesi** boyalıdır. `%35 = 35/100` kesrini **5 ile sadeleştirirsek `7/20`** olur (toplam 7 bölme boyalı olmalı). Gereken ek bölme: **7 − 4 = 3 (A)**.',
      '20 bölmenin %35’i 7 bölmedir (7/20 = 35/100). 4 bölme zaten boyalı olduğu için 7 − 4 = 3 bölme daha boyanmalıdır!'],
    [8, 12, 197, KONU_YUZDE, 'B', ['3', '4', '5', '6'],
      'Çiçekte toplam **8 eş yaprak** vardır ve **2 tanesi** boyalıdır. `%75 = 75/100 = 3/4` kesrini 2 ile genişletirsek **`6/8`** olur (6 yaprak boyalı olmalı). Boyanması gereken: **6 − 2 = 4 yaprak (B)**.',
      '8 yaprağın %75’i (dörtte üçü) 6 yapraktır; 2 yaprak boyalı olduğuna göre 6 − 2 = 4 yaprak daha boyanır!'],
    [8, 13, 197, KONU_YUZDE, 'B', ['25', '30', '35', '40'],
      '30 günlük Nisan takviminde kırmızıyla gösterilen tatil günleri (hafta sonları + 23 Nisan = **9 gün**) sayıldığında kesir **`9/30`** olur. Önce **3 ile sadeleştirip (`3/10`)**, sonra **10 ile genişletirsek** `30/100 =` **`% 30` (B)** bulunur.',
      'Takvimdeki kırmızı sayıları dikkatle say (8 hafta sonu günü + 23 Nisan = 9 gün): 9/30 = 3/10 = %30!'],

    // ==================== TEST 9 (12 SORU | s. 198–199) ====================
    [9, 1, 198, KONU_YUZDE, 'B', ['% 0,7', '% 7', '% 70', '% 107'],
      '"Yüzde yedi" ifadesi `%` sembolünün yanına `7` yazılarak **`% 7` (B)** şeklinde gösterilir.',
      '% 70 "yüzde yetmiş", % 7 ise "yüzde yedi" olarak okunur!'],
    [9, 2, 198, KONU_YUZDE, 'C', ['160', '16', '8', '4'],
      '`%60 = 60/100` kesrinde `a + b` toplamının **en az** olması için pay ve payda **20 ile sadeleştirilir**: `60÷20 / 100÷20 =` **`3/5`**. Buradan `a + b` en az **3 + 5 = 8 (C)** olur.',
      '"En az" sorularında kesri en sade haline getirmelisin: 60/100 sadeleşince 3/5 olur ve 3 + 5 = 8 bulunur!'],
    [9, 3, 198, KONU_YUZDE, 'B', ['30', '36', '60', '64'],
      '`27/75` kesrini önce **3 ile sadeleştirelim**: `(27÷3) / (75÷3) =` **`9/25`**. Şimdi paydayı 100 yapmak için **4 ile genişletelim**: `36/100 =` **`% 36` (B)**.',
      '75 doğrudan 100 olmaz! Önce 3’e bölüp 9/25 yap, sonra 4 ile çarpıp 36/100 = %36 bul!'],
    [9, 4, 198, KONU_YUZDE, 'A', ['% 8', '% 80', '% 160', '% 800'],
      '`0,08` sayısı "sıfır tam yüzde sekiz" (`8/100`) olduğu için yüzde karşılığı **`% 8` (A)**’dir.',
      '0,8 olsaydı %80 olurdu; virgülden sonra 08 (yüzde sekiz) yazdığı için %8’dir!'],
    [9, 5, 198, KONU_YUZDE, 'D', ['50', '35', '25', '10'],
      '`% 70 = 70/100`, 2 ile sadeleştirirsek paydası 50 olan denk kesir **`35/50`** olur. Payların eşitliğinden `▲ + 25 = 35 ➔` **▲ = 10 (D)**.',
      '35 payın tamamıdır! Payda "▲ + 25" yazdığı için 35 − 25 = 10 bulmalısın.'],
    [9, 6, 198, KONU_YUZDE, 'C', ['3/5', '15/25', '6/100', '60/100'],
      '`3/5 = 15/25 = 60/100 = %60`’tır; ancak **`6/100` (C)** kesri `%60`’a değil **`%6`’ya** eşittir.',
      'Paydası zaten 100 olan 6/100 kesri %60 değil %6 demektir!'],
    [9, 7, 198, KONU_YUZDE, 'B', ['50', '35', '15', '5'],
      '`% 90 = 90/100`, 2 ile sadeleştirirsek **`45/50`** olur. Paylar eşit (`45`) olduğuna göre paydadaki `□ + 15 = 50 ➔` **□ = 35 (B)** olmalıdır.',
      '45/50 = 90/100 = %90 olduğundan paydanın toplamı 50 olmalıdır: 50 − 15 = 35!'],
    [9, 8, 199, KONU_YUZDE, 'A', ['% 30', '% 35', '% 50', '% 75'],
      'Tüm şekil `15 + 35 =` **50 birim kareden** oluşmaktadır! 15 birim karelik bölge tüm şeklin **`15/50`**’sidir; **2 ile genişletirsek** `30/100 =` **`% 30` (A)** bulunur.',
      'Paydaya sadece diğer bölgedeki 35’i değil, TÜM ŞEKLİN birim kare sayısını (15 + 35 = 50) yazmalısın: 15/50 = %30!'],
    [9, 9, 199, KONU_YUZDE, 'C', ['yedi', 'yediyüz', 'yetmiş', 'yedi bin'],
      '`% 70` ifadesi **"yüzde yetmiş"** diye okunur; boşluğa **yetmiş (C)** kelimesi gelir.',
      '% sembolü "yüzde", yanındaki 70 ise "yetmiş" olarak okunur!'],
    [9, 10, 199, KONU_YUZDE, 'B', ['% 20', '% 40', '% 60', '% 100'],
      'Daire **5 eş dilime** bölünüp **2 dilimi** boyandığı için kesir `2/5`’tir. **20 ile genişletirsek** `40/100 =` **`% 40` (B)** olur.',
      '5 eş parçada 1 parça %20, 2 parça ise %40 eder!'],
    [9, 11, 199, KONU_YUZDE, 'C', ['Yüzde on beş', 'Yüzde kırk', 'Yüzde yüz altı', 'Yüzde iki yüz'],
      'Çarkta `% 15` (yüzde on beş), `% 40` (yüzde kırk), `% 200` (yüzde iki yüz) ve `% 6` (**yüzde altı**) vardır. **"Yüzde yüz altı" (`% 106`) (C)** çarkta yer almaz.',
      'Sağ alttaki "% 6" bölmesi "yüzde yüz altı" değil, "yüzde altı" diye okunur!'],
    [9, 12, 199, KONU_YUZDE, 'B', ['%60', '%70', '%80', '%90'],
      'Cem’in optik formu 10 soruluk cevap anahtarıyla satır satır karşılaştırıldığında **7 soruyu doğru**, 3 soruyu yanlış işaretlediği görülür: `7/10 = 70/100 =` **`%70` (B)**.',
      '1’den 10’a kadar her satırda Cem’in işaretlediği şıkla cevap anahtarındaki aynı olanları say: 10 soruda 7 doğru = %70!'],

    // ==================== TEST 10 (12 SORU | s. 202–203) ====================
    [10, 1, 202, KONU_KARSILASTIR, 'D', ['7/100', '0,09', '9/100', '1/4'],
      '`%9`’dan büyük olanı arıyoruz: A (`%7`), B (`0,09 = %9`) ve C (`9/100 = %9`) büyük değildir. **`1/4 = 25/100 = %25` (D)** sayısı `%9`’dan büyüktür.',
      '0,09 ve 9/100 sayıları %9’a EŞİTTİR; çeyrek olan 1/4 ise %25’tir ve %9’dan büyüktür!'],
    [10, 2, 202, KONU_KARSILASTIR, 'A', ['% 18', '% 20', '% 25', '% 75'],
      '`15/75` kesrini **15 ile sadeleştirirsek `1/5`**, **20 ile genişletirsek `20/100 = %20`** elde edilir. `%20` değeri yalnızca **`% 18` (A)**’den büyüktür.',
      '15/75 = %20 olduğu için %20’den büyük değildir (eşittir); %18’den ise büyüktür!'],
    [10, 3, 202, KONU_KARSILASTIR, 'A', ['27/50', '0,6', '0,63', '0,65'],
      'Yüzdeye çevirelim: **`27/50 = 54/100 = %54` (A)** sayısı `%55`’ten küçük olduğu için `%55` ile `%70` arasında **değildir** (B=`%60`, C=`%63`, D=`%65` aralıktadır).',
      '27/50’yi 2 ile genişlettiğinde %54 çıkar ve %55 sınırının altında kalır!'],
    [10, 4, 202, KONU_KARSILASTIR, 'B', ['1,23', '0,7', '0,09', '23/25'],
      '`3/5` kesrini 2 ile genişletirsek `6/10 =` **`0,6`** olur. `0,6` ile `0,8` arasında olan sayı **`0,7` (B)**’dir (`23/25 = 0,92` aralık dışıdır).',
      '3/5 = 0,6 olduğuna göre 0,6 ile 0,8’in tam ortasında 0,7 bulunur!'],
    [10, 5, 202, KONU_KARSILASTIR, 'D', ['0,8', '16/20', '% 80', '0,08'],
      '`0,8 = 0,80 = %80` ve `16/20 = 80/100 = %80` birbirine eşittir; **`0,08` (`%8`) (D)** diğerlerinden farklıdır.',
      '0,8 onda sekiz (%80) iken 0,08 yüzde sekiz (%8) değerindedir!'],
    [10, 6, 202, KONU_KARSILASTIR, 'A', ['1,4', '0,4', '2/5', '% 40'],
      'Şekilde **5 eş parçadan 2 tanesi** taralıdır: **`2/5 = 0,4 = % 40`**. Tam kısmı 1 olan **`1,4` (A)** bu şeklin gösterimi değildir.',
      'Şekilde 1 tam bütün bile dolmamış (basit kesir: 2/5 = 0,4); 1,4 olamaz!'],
    [10, 7, 203, KONU_KARSILASTIR, 'C', ['Kendisiyle toplanmalı', 'Paydasına 50 eklenmeli', '2 ile genişletilmeli', 'Payı 19 ile toplanmalı'],
      '`19/50` kesrinin `% 38` (`38/100`) olması için hem payı hem paydası 2 ile çarpılmalı, yani kesir **2 ile genişletilmelidir (C)**.',
      'Kesrin değerini bozmadan paydayı 50’den 100’e çıkarmak için pay ve payda 2 ile çarpılır (genişletilir)!'],
    [10, 8, 203, KONU_KARSILASTIR, 'C', ['3/5', '0,6', '0,06', '15/25'],
      'Ortadaki `% 60` değerine `3/5` (`60/100`), `15/25` (`60/100`) ve `0,6` (`0,60 = %60`) eşittir. Sol üstteki **`0,06` (`%6`) (C)** eşit olmadığı için kuralı bozar.',
      '0,06 = 6/100 = %6 eder; %60 olması için 0,6 yazmalıydı!'],
    [10, 9, 203, KONU_KARSILASTIR, 'B', ['1,75', '3/5', '% 75', '0,75'],
      'Verilen `,75` kesir kısmı `75/100 = 3/4` değerindedir (`1,75`, `%75` ve `0,75` aynı `,75` kesir kısmına sahiptir). **`3/5` (B)** kesri ise `60/100 =` **`0,60`** olduğu için eşit değildir.',
      '3/5 kesri 0,75 değil 0,60 eder (0,75 olan kesir 3/4’tür)!'],
    [10, 10, 203, KONU_KARSILASTIR, 'C', ['Yalnız I', 'Yalnız II', 'I ve III', 'I, II ve III'],
      '**I.** `0,5 = 0,50 = %50` (**Doğru**). **II.** `9/20 = 45/100 = 0,45` olup `0,5`’ten (`0,50`) küçüktür (**Yanlış**). **III.** `48/60` (12 ile sadeleşirse `4/5 = 80/100 = %80`) (**Doğru**). Cevap: **I ve III (C)**.',
      'II. öncülde 20’nin yarısı 10’dur; 9/20 yarımdan (0,5’ten) büyük değil küçüktür!'],
    [10, 11, 203, KONU_KARSILASTIR, 'C', ['0,3', '3', '30', '300'],
      '`15/50` kesrini 2 ile genişletirsek `30/100 =` **`% 30`** bulunur. Eşitlikte `%` sembolü zaten yazıldığı için kutuya **30 (C)** gelmelidir.',
      '15/50 = 30/100 = %30 olduğundan % işaretinin yanına 30 yazılır!'],
    [10, 12, 203, KONU_KARSILASTIR, 'B', ['İnek > Koyun > Keçi', 'Koyun > İnek > Keçi', 'Koyun > Keçi > İnek', 'Keçi > İnek > Koyun'],
      'Hepsini yüzdeye çevirelim: **İnek = `%38`**, **Koyun = `0,4 = 0,40 = %40`**, **Keçi = `3/10 = 30/100 = %30`**. Büyükten küçüğe: `%40 > %38 > %30` ➔ **Koyun > İnek > Keçi (B)**.',
      '0,4 sayısını %4 sanma! 0,4 = 0,40 = %40 olduğu için Koyun peyniri %38’lik İnek peynirinden fazladır!'],

    // ==================== TEST 11: BECERİ TEMELLİ 1 (6 SORU | s. 204–205) ====================
    [11, 1, 204, KONU_BECERI, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Yaprakları inceleyelim: Üst `72/8 = 9` (`9 = 9` **Doğru**), Sağ `17/3 = 5 tam 2/3` (`5 < 5 tam 2/3` **Doğru**), Alt `52/13 = 4` (`4 > 4` **Yanlış, kopar**), Sol `19/2 = 9 tam 1/2` (`9 > 9,5` **Yanlış, kopar**). Üst ve sağ yaprağın kaldığı **A şıkkı** oluşur.',
      'Sol yaprakta 19 ÷ 2 = 9 tam 1/2 olduğu için 9’dan büyüktür (9 > 19/2 yanlıştır) ve alt yaprakta 52 ÷ 13 = 4 eşittir; bu ikisi koparılır!'],
    [11, 2, 204, KONU_BECERI, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Verilen modelde **4 eş kareden 3’ü** boyalıdır (**`3/4`**). A (`6/8`), C (`9/12`) ve D (`12/16`) modelleri `3/4`’ün genişletilmiş halidir; **B şıkkındaki** modelde boyalı oran `3/4` olmadığı için olamaz (**B**).',
      'Her şıktaki boyalı parça / toplam parça oranını sadeleştir: 3/4 vermeyen tek model B şıkkıdır!'],
    [11, 3, 204, KONU_BECERI, 'A', ['7', '9', '12', '13'],
      'Tarla toplam **32 eş parselden** (`2 × 16`) oluşmaktadır. `%75 = 75/100 = 3/4`’üne domates ekileceğine göre toplam ekilecek parsel sayısı: `(32 ÷ 4) × 3 =` **24 parseldir**. 1. gün 17 parsel ekildiğine göre 2. gün **24 − 17 = 7 parsel (A)** ekilmiştir.',
      'Tarladaki tüm eş kutucukları saydığında 32 parsel vardır; 32’nin %75’i (dörtte üçü) 24 parsel eder: 24 − 17 = 7!'],
    [11, 4, 205, KONU_BECERI, 'B', ['Mehmet, Aylin, Pınar', 'Pınar, Aylin, Mehmet', 'Aylin, Mehmet, Pınar', 'Pınar, Mehmet, Aylin'],
      'Yüzdeye çevirelim: **Aylin** `0,7 =` **`%70`**, **Pınar** `21/28` (7 ile sadeleşirse `3/4 = 75/100 =` **`%75`**), **Mehmet = `%69`**. Çoktan aza sıralama: `%75 > %70 > %69` ➔ **Pınar, Aylin, Mehmet (B)**.',
      '21/28 kesrini 7 ile sadeleştirdiğinde 3/4 = %75 çıkar ve Pınar birinci olur!'],
    [11, 5, 205, KONU_BECERI, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '`%20 = 20/100 =` **`1/5`** demektir. **A şıkkındaki** dikdörtgen 5 eş sütuna bölünüp 1 sütunu (`1/5 = %20`) boyandığı için doğru cevaptır.',
      '%20 beşte bir (1/5) demektir; A şıkkında tam 5 eş parçadan 1’i boyanmıştır!'],
    [11, 6, 205, KONU_BECERI, 'B', ['7', '6', '5', '4'],
      'Payı 1 olan her birim kesir aynı zamanda bir basit kesirdir; bu yüzden **`1/5`, `1/4` ve `1/10`** hem A hem C kâğıdına ortak yazılır (**3 adet**). B kâğıdına (Tam Sayılı Kesir) yazılanlar: **`5 tam 1/5`, `3 tam 1/4` ve `1 tam 1/2`** (**3 adet**). Toplam: **3 + 3 = 6 (B)**.',
      'Unutma: Birim kesirlerin tamamı aynı zamanda basit kesirdir! 3 ortak birim kesir + 3 tam sayılı kesir = 6.'],

    // ==================== TEST 12: BECERİ TEMELLİ 2 (6 SORU | s. 206–207) ====================
    [12, 1, 206, KONU_BECERI, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Sayı doğrularındaki kesirler: 3. doğrudaki **● = `2/3`** (en büyük), 4. doğrudaki dikey dikdörtgen **`3/5`** (yarımdan büyük, `2/3`’ten küçük), 1. doğrudaki **▲ = `1/3`**, 2. doğrudaki **□ = `1/6`** (en küçük). Büyükten küçüğe: **● > ▯ > ▲ > □ (A)**.',
      '1’e en yakın (en sağda) duran nokta en büyüktür, 0’a en yakın (en solda) duran □ = 1/6 noktası en küçüktür!'],
    [12, 2, 206, KONU_BECERI, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Kural: **Üçgen** içinde `AB ➔ A/B` (`12 ➔ 1/2`, `35 ➔ 3/5`), **Kare** içinde ters çevrilip `AB ➔ B/A` (`49 ➔ 9/4`, `52 ➔ 2/5`) oluyor! Buna göre: `△45 =` **`4/5`** (basit kesir, <1), `△32 =` **`3/2`** (`1,5`), `□25 =` **`5/2`** (`2,5`). Küçükten büyüğe: **`4/5 < 3/2 < 5/2` ➔ A şıkkı**.',
      'Üçgen onlar/birler (45➔4/5 ve 32➔3/2), kare ise tersi birler/onlar (25➔5/2) yapıyor: 4/5 < 3/2 < 5/2!'],
    [12, 3, 206, KONU_BECERI, 'B', ['Yalnız I', 'I ve II', 'II ve III', 'I, II ve III'],
      '**1. Model** (20 karede 3 boyalı): 1 kare daha boyanırsa `4/20 = 1/5` olur (**I. Doğru**). **2. Model** (8 dilimde 1 boyalı): 3 dilim daha boyanırsa `4/8 = 1/2` olur (**II. Doğru**). **3. Model** (10 karede 4 boyalı): 2 kare silinirse `2/10 = 1/5` olur, `1/4` olmaz (**III. Yanlış**). Cevap: **I ve II (B)**.',
      '3. modelde toplam 8 değil 10 eş kare var! 4 boyalıdan 2’si silinince 2/10 = 1/5 kalır (1/4 değil).'],
    [12, 4, 207, KONU_BECERI, 'D', ['Eda < Defne < Ceren', 'Defne < Eda < Ceren', 'Ceren < Defne < Eda', 'Eda < Ceren < Defne'],
      'Virgülden sonraki basamakları sıfırla eşitleyelim: **Eda = `150,018`**, **Ceren = `150,590`**, **Defne = `151,120`**. Küçükten büyüğe: **Eda < Ceren < Defne (D)**.',
      '150,018’in basamak sayısı çok diye büyük sanma! Onda birler basamağında Eda’da 0, Ceren’de 5 var; tam kısımda ise Defne 151 cm ile en uzundur.'],
    [12, 5, 207, KONU_BECERI, 'B', ['22,134', '210,134', '210,143', '210,413'],
      'Abaküsün **Tam Kısım** çubuklarında soldan sağa `2`, `1` ve boş çubuk **`0`** (`210`); **Kesir Kısmı** çubuklarında ise `1`, `3` ve `4` boncuk vardır: **`210,134` (B)**.',
      'Tam kısmın birler basamağındaki boş çubuğu atlayıp 21 yazma; boş çubuk 0 rakamını gösterir (210,134)!'],
    [12, 6, 207, KONU_BECERI, 'D', ['Hatice: 0,4', 'Nazlı: 1,5', 'Eren: 0,01', 'Atlas: 1,2'],
      'Oluşturulabilenler: **Hatice** `4/10 =` **`0,4`** (veya `2/5 = 0,4`), **Nazlı** `15/10 =` **`1,5`**, **Eren** `2/200 = 1/100 =` **`0,01`**. Ancak `1,2 = 12/10 = 6/5` oranını veren bir `(pay / payda)` çifti tahtada yoktur (**Atlas - D**).',
      '2/200 kesri 2 ile sadeleştiğinde 1/100 = 0,01 (Eren) verir; 1,2 (6/5) ise hiçbir eşleşmeyle elde edilemez!'],

    // ==================== TEST 13: BECERİ TEMELLİ 3 (6 SORU | s. 208–209) ====================
    [13, 1, 208, KONU_BECERI, 'D', ['8/13', '1/13', '4/7', '1/14'],
      'Bir şerit **13 yerinden** kesildiğinde `13 + 1 =` **14 eş parçaya** ayrılır! (8 parçası boyanınca kesir `8/14` olur). Bütün 14 eş parçaya bölündüğü için birim kesri **`1/14` (D)**’tür.',
      'Kesim tuzağına dikkat: Bir çubuğu 1 yerinden kesersen 2 parça, 13 yerinden kesersen 13 + 1 = 14 eş parça oluşur!'],
    [13, 2, 208, KONU_BECERI, 'A', ['10', '11', '12', '13'],
      '`22/5 = 4 tam 2/5` olduğundan bundan büyük **en küçük doğal sayı `■ = 5`**’tir. `41/8 = 5 tam 1/8` olduğundan bundan küçük **en büyük doğal sayı `▲ = 5`**’tir (`5 < 5 tam 1/8`!). Toplamları: **5 + 5 = 10 (A)**.',
      '41/8 = 5 tam 1/8 olduğu için 5 tamdan büyüktür; dolayısıyla ▲ yerine 4 değil en fazla 5 yazılabilir (5 + 5 = 10)!'],
    [13, 3, 208, KONU_BECERI, 'B', ['Kırmızı', 'Mavi', 'Pembe', 'Yeşil'],
      'Hepsini yüzdeye çevirelim: Kırmızı = **`%68`**, **Mavi = `6/8 = 3/4 = %75`**, Pembe = `0,73 =` **`%73`**, Yeşil = `3/5 =` **`%60`**. Pamuk oranı en yüksek olan (`%75`) **Mavi (B)** gömlektir.',
      '6/8 kesrini 2 ile sadeleştirirsen 3/4 = 75/100 = %75 olur ve %73’lük pembe gömleği geçer!'],
    [13, 4, 208, KONU_BECERI, 'B', ['Begüm', 'Osman', 'Mustafa', 'Ayşe'],
      'Koşu yarışında altın madalyayı bitirme süresi **EN KÜÇÜK (en hızlı)** olan kazanır! Tam sayılıya çevirelim: Ayşe `75/10 =` **`7,5 dk`**, Mustafa `28/3 =` **`9 tam 1/3 dk`**, **Osman `43/8 = 5 tam 3/8 dk`**, Begüm `51/4 =` **`12 tam 3/4 dk`**. En kısa sürede bitiren **Osman (B)** birinci olmuştur.',
      'Süresi en büyük olan Begüm en son bitirmiştir! Yarışı en kısa sürede (5 tam 3/8 dk) tamamlayan Osman altın madalyayı alır.'],
    [13, 5, 209, KONU_BECERI, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Görselde bitiş çizgisine olan kalan mesafe **en fazla Hatice’de**, sonra **Eren**, sonra **İlker**, **en az ise Bahar’dadır** (`Hatice > Eren > İlker > Bahar`). **C şıkkında**: `42/5` (`8 tam 2/5`) > `25/4` (`6 tam 1/4`) > `4` > `3 tam 2/3` sıralaması tam olarak sağlanır (**C**).',
      'Bitişe en yakın olan Bahar’ın bitiş çizgisine uzaklığı EN KÜÇÜK, en gerideki Hatice’nin uzaklığı EN BÜYÜK olmalıdır!'],
    [13, 6, 209, KONU_BECERI, 'C', ['48/9', '78/10', '128/11', '197/12'],
      'Hız kadranındaki ibre **10 ile 15 arasında** durmaktadır. Şıkları tam sayılı kesre çevirelim: A) `48/9 = 5 tam 3/9`, B) `78/10 = 7,8`, **C) `128/11 = 11 tam 7/11` (10 ile 15 arasında!)**, D) `197/12 = 16 tam 5/12`. Doğru cevap **C** şıkkıdır.',
      'Her şıkkın payını paydasına böl: 10 ile 15 arasında tam kısmı olan tek kesir 128 ÷ 11 = 11 tam 7/11’dir!'],

    // ==================== TEST 14: BECERİ TEMELLİ 4 (7 SORU | s. 210–211) ====================
    [14, 1, 210, KONU_BECERI, 'A', ['40', '50', '60', '70'],
      'Soruda **YANLIŞ** cevap yüzdesi soruluyor! Gülseren 10 soruda `1, 2, 3, 5, 8, 10.` soruları doğru (6 doğru); **`4, 6, 7 ve 9.` soruları ise yanlış (4 yanlış)** yapmıştır: `4/10 = 40/100 =` **`% 40` (A)**.',
      'Soru kökündeki "yüzde kaçını YANLIŞ cevaplamıştır" ifadesine dikkat! 6 doğru (%60), **4 yanlış (%40)** var!'],
    [14, 2, 210, KONU_BECERI, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Hepsini ondalık/yüzde yapalım: **Bilim Kurgu = `0,25`**, Macera = `%5 = 0,05` (en az), Fantastik = `0,37` (en fazla), Komedi = `0,08`, **Eğitim = `1/4 = 25/100 = 0,25`**. İkisi de `0,25` olduğu için **Bilim kurgu ve eğitim kitapları birbirine eşittir (C)**.',
      '1/4 çeyrektir ve ondalık karşılığı 0,25 olduğu için Bilim Kurgu (0,25) ile birebir eşittir!'],
    [14, 3, 210, KONU_BECERI, 'A', ['I ve II', 'I ve III', 'II ve III', 'I, II ve III'],
      'Toplam gün sayısı: `8 + 5 + 7 =` **20 gün**dür (paydayı 100 yapmak için **5 ile genişletiriz**): **I.** Yağmurlu `5/20 = 25/100 = %25` (**Doğru**). **II.** Güneşli `7/20 = 35/100 = %35` (**Doğru**). **III.** Bulutlu `8/20 = 40/100 = %40` olur, `%45` değil (**Yanlış**). Cevap: **I ve II (A)**.',
      '20 günde 1 gün %5’e karşılık gelir: Yağmurlu 5×5=%25, Güneşli 7×5=%35, Bulutlu 8×5=%40!'],
    [14, 4, 210, KONU_BECERI, 'C', ['1/2', '13 tam 1/4', '13 tam 1/2', '13 tam 3/4'],
      'Sakız `0,5 TL = 5/10 =` **`1/2` TL**; Kalem `13,25 TL = 13 tam 25/100 =` **`13 tam 1/4` TL**; Toplam `13,75 TL = 13 tam 75/100 =` **`13 tam 3/4` TL**. **`13 tam 1/2` (`13,50 TL`) (C)** fişte yer almaz.',
      'Çeyrek ve yarım dönüşümlerini hatırla: ,25 = 1/4, ,5 = 1/2, ,75 = 3/4! Fişte 13,5 (13 tam 1/2) yok.'],
    [14, 5, 211, KONU_BECERI, 'A', ['6,2', '6,3', '8,3', '9,2'],
      'Kalemin sol ucu **0’dan değil `3 cm` çizgisinden** başlamış, sağ ucu ise **`9,2 cm`** çizgisine gelmiştir. Kalemin boyu: **9,2 − 3 = 6,2 cm (A)**.',
      'Cetvel sorularında başlangıç noktasına mutlaka bak: 9,2’den başlangıçtaki 3 cm boşluğu çıkardığında 6,2 cm kalır!'],
    [14, 6, 211, KONU_BECERI, 'D', ['2,5', '2,6', '2,73', '2,76'],
      'Sol kefe aşağıda (daha ağır) olduğu için **`11/4 kg > ?`** olmalıdır. `11/4` kesrini **25 ile genişletirsek** `275/100 =` **`2,75 kg`** eder. Sağ kefedeki `?` değeri `2,75`’ten küçük olmalıdır; **`2,76` (D)** daha büyük olduğu için yazılamaz!',
      '11/4 = 2 tam 3/4 = 2,75 kg’dır. Sağ kefe yukarıda (daha hafif) olduğu için 2,75’ten büyük olan 2,76 yazılamaz!'],
    [14, 7, 211, KONU_BECERI, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '`%75 = 75/100 =` **`3/4`** demektir. **D şıkkındaki** şekil **16 eş üçgene** bölünmüş ve **12 tanesi** boyanmıştır: `12/16` kesrini 4 ile sadeleştirirsek **`3/4 = %75` (D)** bulunur (A=`3/6=%50`, B=`4/8=%50`, C=`10/16`).',
      'D şıkkında 16 eş üçgenden 4’ü beyaz, 12’si boyalıdır: 12/16 sadeleştiğinde 3/4 = %75 olur!']
  ];

  /* --------------------------------------------------------------------------
   * 3. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR_T4P2.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema4/test${testNo}_s${sNoPad}.png`;
    const genisMi = GENIS_GORSEL_T4P2.has(`${testNo}_${soruNo}`);
    const testEtiketi = testNo >= 11 ? `Beceri Testi ${testNo - 10} (Test ${testNo})` : `Test ${testNo}`;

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
      id: `t4_test${testNo}_s${soruNo}`,
      temaNo: 4,
      testNo,
      soruNo,
      altKonu,
      sayfaNo: `${testEtiketi} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: testEtiketi,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="4. Tema ${testEtiketi} Soru ${soruNo} (Sayfa ${sayfa})"
            onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            style="width:100%;max-width:${genisMi ? '770px' : '535px'};max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);"
          />
          <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
            📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
            <span style="font-weight:600;font-size:12.5px;"><code>sorular_tema4.zip</code> içindeki <code>tema4</code> klasörünü <code>sorular/</code> klasörüne eklediğinde orijinal kitap sorusu burada görünecek.</span>
          </div>
        </div>`,
      metin: `<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele (istersen sağdaki <b>🍕 Canlı Kesir & Yüzde Çubuğunu</b> veya <b>✏️ Soru Üstü Kalemi</b> kullan) ve doğru seçeneği işaretle:</div>`,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**4. Tema • ${testEtiketi} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI_T4P2[altKonu] || ikizYuzdeler
    };
  });

  const paket = {
    paketId: 'tema4_paket2_test8_14',
    paketAdi: '4. Tema Paket 2 (Test 8–14 | s. 196–211)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* --------------------------------------------------------------------------
   * 4. 4. TEMA BİRLEŞİK HIZLI TEST BARI GÜNCELLEMESİ (TEST 1–14 TAM LİSTE)
   * -------------------------------------------------------------------------- */
  function tema4Paket2Yenile() {
    const app = window.Mat5Uygulama;
    if (!app) return;

    if (!app._tema4BarBaglandi) {
      app._tema4BarBaglandi = true;
      const oncekiSoruYukle = app.soruYukle.bind(app);
      app.soruYukle = function (soruNesnesi) {
        oncekiSoruYukle(soruNesnesi);
        if (!soruNesnesi || soruNesnesi.temaNo !== 4) return;

        const ic = document.getElementById('m5-soru-ic');
        if (!ic) return;
        Array.from(ic.children).forEach((ch) => {
          if (ch.querySelector && ch.querySelector('[data-hizli-test-t4]')) ch.remove();
        });

        const tumT4 = [];
        const gorulen = new Set();
        (window.SORU_PAKETLERI || []).forEach((pk) => {
          (pk.sorular || []).forEach((s) => {
            if (s.temaNo === 4 && s.testNo && !gorulen.has(s.id)) {
              gorulen.add(s.id);
              tumT4.push(s);
            }
          });
        });
        tumT4.sort((a, b) => (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
        if (!tumT4.length) return;

        const mevcutTestNolar = Array.from(new Set(tumT4.map((s) => s.testNo))).sort((a, b) => a - b);
        const sonTestNo = mevcutTestNolar[mevcutTestNolar.length - 1];
        const aktifTest = soruNesnesi.testNo || soruNesnesi._kaynakTestNo || mevcutTestNolar[0];
        const testSorulari = tumT4.filter((s) => s.testNo === aktifTest);

        let kayitliCozulen = {};
        try {
          const ham = localStorage.getItem('mat5_maarif_kesif_ussu_v1');
          if (ham) kayitliCozulen = (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
        } catch (_) {}

        const bar = document.createElement('div');
        bar.style.cssText = 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;margin-bottom:12px;position:relative;z-index:6;';
        bar.innerHTML = `
          <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
            <span style="font-size:12px;font-weight:800;color:#6d28d9;margin-right:3px;">🍕 4. Tema (Test 1–${sonTestNo}):</span>
            ${mevcutTestNolar.map((tNo) => {
              const etiket = tNo >= 11 ? `Beceri ${tNo - 10}` : `T${tNo}`;
              const aktifMi = tNo === aktifTest;
              return `<button type="button" data-hizli-test-t4="${tNo}" style="border:none;border-radius:7px;padding:4px 7px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo >= 11 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo >= 11 ? '#92400e' : '#334155')};">${etiket}</button>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
            <span style="font-size:11.5px;font-weight:700;color:#64748b;margin-right:4px;">Soru:</span>
            ${testSorulari.map((ts) => {
              const aktifMi = ts.id === soruNesnesi.id;
              const cozulduMu = Boolean(kayitliCozulen[ts.id]);
              return `<button type="button" data-hizli-soru="${ts.id}" style="min-width:28px;height:26px;border:1.5px solid ${cozulduMu ? '#22c55e' : '#cbd5e1'};border-radius:6px;font-size:12px;font-weight:800;cursor:pointer;background:${aktifMi ? '#f59e0b' : (cozulduMu ? '#dcfce7' : '#fff')};color:${aktifMi ? '#fff' : (cozulduMu ? '#15803d' : '#0f172a')};">${ts.soruNo}${cozulduMu ? '✓' : ''}</button>`;
            }).join('')}
          </div>`;

        ic.insertBefore(bar, ic.firstChild);
        bar.querySelectorAll('[data-hizli-test-t4]').forEach((btn) => {
          btn.onclick = () => {
            const ilk = tumT4.find((x) => x.testNo === Number(btn.dataset.hizliTestT4));
            if (ilk) app.soruYukle(ilk);
          };
        });
        bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
          btn.onclick = () => {
            const hedef = tumT4.find((x) => x.id === btn.dataset.hizliSoru);
            if (hedef) app.soruYukle(hedef);
          };
        });
      };
    }

    if (app.aktifSoru && app.aktifSoru.temaNo === 4) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tema4Paket2Yenile);
  } else {
    setTimeout(tema4Paket2Yenile, 0);
  }
})();