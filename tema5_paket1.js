/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 5. TEMA TAM PAKET (TEST 1–7 | 50 SORU | s. 216–237)
 * Konular: Araştırma Sorusunu Belirleme, Verileri Toplama ve Analize Hazırlama,
 *          Nokta Grafiği, Sütun Grafiği, Daire Grafiği,
 *          Verileri Yorumlama ve Yanıltıcı Grafikler, Beceri Temelli Test
 * Dosya: tema5_paket1.js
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
          for (const f of [5, -5, 10, 15, 25]) {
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

  function ceteleCiz(sayi) {
    const beslik = Math.floor(sayi / 5);
    const tek = sayi % 5;
    const parcalar = [];
    for (let i = 0; i < beslik; i++) {
      parcalar.push('<s>||||</s>');
    }
    if (tek > 0) {
      parcalar.push('|'.repeat(tek));
    }
    return parcalar.join(' ');
  }

  // İkiz Üretici 1: Araştırma Sorusu, Sıklık ve Çetele Tablosu (Test 1–2)
  function ikizArastirmaVeTablo() {
    const meyveler = ['Elma', 'Çilek', 'Muz', 'Portakal'];
    const s1 = rastgeleSec([7, 8, 9]);
    const s2 = rastgeleSec([11, 12, 13]);
    const s3 = rastgeleSec([6, 10]);
    const s4 = rastgeleSec([4, 5]);
    const toplam = s1 + s2 + s3 + s4;

    const satirlar = [
      [meyveler[0], s1],
      [meyveler[1], s2],
      [meyveler[2], s3],
      [meyveler[3], s4]
    ];

    const svg = `
      <svg viewBox="0 0 390 165" class="soru-svg">
        <rect x="35" y="12" width="320" height="30" rx="6" fill="#0284c7"/>
        <text x="115" y="32" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">Sevilen Meyve</text>
        <text x="275" y="32" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">Öğrenci Sayısı</text>
        ${satirlar.map((st, idx) => {
          const y = 42 + idx * 28;
          const beslik = Math.floor(st[1] / 5);
          const kalan = st[1] % 5;
          let cizgiler = '';
          let cx = 220;
          for (let b = 0; b < beslik; b++) {
            for (let k = 0; k < 4; k++) {
              cizgiler += `<line x1="${cx + k * 6}" y1="${y + 6}" x2="${cx + k * 6}" y2="${y + 22}" stroke="#b45309" stroke-width="2.2"/>`;
            }
            cizgiler += `<line x1="${cx - 3}" y1="${y + 20}" x2="${cx + 21}" y2="${y + 8}" stroke="#dc2626" stroke-width="2.2"/>`;
            cx += 32;
          }
          for (let t = 0; t < kalan; t++) {
            cizgiler += `<line x1="${cx + t * 6}" y1="${y + 6}" x2="${cx + t * 6}" y2="${y + 22}" stroke="#b45309" stroke-width="2.2"/>`;
          }
          return `
            <rect x="35" y="${y}" width="320" height="28" fill="${idx % 2 === 0 ? '#f8fafc' : '#e0f2fe'}" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="115" y="${y + 19}" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${st[0]}</text>
            ${cizgiler}
          `;
        }).join('')}
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(toplam), dogruMu: true },
      { deger: String(toplam - 3), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Üzeri çapraz çizgili her grup 4 değil 5 kişiyi (4 dikey + 1 yatay çizgi = 5) temsil eder!' },
      { deger: String(toplam + 2), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Satırları tek tek sayalım: ${s1} + ${s2} + ${s3} + ${s4} = ${toplam} öğrenci eder.` },
      { deger: String(s2 - s4), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: En çok ile en az arasındaki farkı buldun; soruda araştırmaya katılan TOPLAM öğrenci sayısı soruluyor!' }
    ]);

    return {
      id: 'ikiz_t5_tablo_' + Date.now(),
      temaNo: 5,
      altKonu: 'Verileri Toplama ve Analize Hazırlama',
      sayfaNo: '♾️ İkiz Soru • Test 1–2',
      zorluk: 'İkiz Pekiştirme',
      metin: '"Sınıfımızdaki öğrencilerin en sevdiği meyve hangisidir?" araştırma sorusuna ait çetele tablosu yukarıda verilmiştir. Her öğrenci tek meyve seçtiğine göre araştırmaya toplam kaç öğrenci katılmıştır?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Çetele tablosundaki her çapraz bağlı grup **5**, tek çizgiler **1** kişiyi gösterir: **Elma = ${s1}**, **Çilek = ${s2}**, **Muz = ${s3}**, **Portakal = ${s4}**.`,
        `2. Toplam öğrenci sayısı: **${s1} + ${s2} + ${s3} + ${s4} = ${toplam}** bulunur.`
      ],
      ikizUret: ikizArastirmaVeTablo
    };
  }

  // İkiz Üretici 2: Nokta Grafiği ve Ölçekli Hesaplama (Test 3)
  function ikizNoktaGrafigi() {
    const birimKg = rastgeleSec([25, 40, 50]);
    const n1 = rastgeleSec([4, 5, 6]);
    const n2 = rastgeleSec([3, 4]);
    const n3 = rastgeleSec([5, 6, 7]);
    const toplamNokta = n1 + n2 + n3;
    const toplamKg = toplamNokta * birimKg;

    const veriler = [
      { ad: 'Elma', adet: n1, renk: '#ef4444', x: 105 },
      { ad: 'Armut', adet: n2, renk: '#22c55e', x: 200 },
      { ad: 'Portakal', adet: n3, renk: '#f97316', x: 295 }
    ];

    let noktalar = '';
    veriler.forEach((v) => {
      for (let i = 0; i < v.adet; i++) {
        noktalar += `<circle cx="${v.x}" cy="${120 - i * 15}" r="5.5" fill="${v.renk}"/>`;
      }
      noktalar += `<line x1="${v.x}" y1="129" x2="${v.x}" y2="137" stroke="#0f172a" stroke-width="2"/>`;
      noktalar += `<text x="${v.x}" y="152" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${v.ad}</text>`;
    });

    const svg = `
      <svg viewBox="0 0 400 165" class="soru-svg">
        <text x="200" y="18" text-anchor="middle" font-size="12.5" font-weight="900" fill="#334155">(Her bir nokta ${birimKg} kg meyveyi göstermektedir)</text>
        <line x1="45" y1="133" x2="355" y2="133" stroke="#0f172a" stroke-width="2.5"/>
        ${noktalar}
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${toplamKg} kg`, dogruMu: true },
      { deger: `${toplamNokta} kg`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${toplamNokta} sadece grafikteki nokta sayısıdır! Her nokta ${birimKg} kg belirttiği için ${toplamNokta} × ${birimKg} işlemini yapmalısın.` },
      { deger: `${(toplamNokta - 1) * birimKg} kg`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Noktaları dikkatli say: Elma ${n1}, Armut ${n2}, Portakal ${n3} nokta (toplam ${toplamNokta} nokta × ${birimKg} kg)!` },
      { deger: `${(toplamNokta + 1) * birimKg} kg`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Toplam ${toplamNokta} nokta var; ${toplamNokta} × ${birimKg} = ${toplamKg} kg eder.` }
    ]);

    return {
      id: 'ikiz_t5_nokta_' + Date.now(),
      temaNo: 5,
      altKonu: 'Nokta Grafiği',
      sayfaNo: '♾️ İkiz Soru • Test 3',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıdaki nokta grafiğinde bir manavdaki üç meyvenin miktarları gösterilmiştir. Her nokta ${birimKg} kg meyveyi temsil ettiğine göre manavda toplam kaç kilogram meyve vardır?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Grafikteki toplam nokta sayısı: **${n1} + ${n2} + ${n3} = ${toplamNokta} nokta**.`,
        `2. Her nokta ${birimKg} kg olduğundan toplam kütle: **${toplamNokta} × ${birimKg} = ${toplamKg} kg** bulunur.`
      ],
      ikizUret: ikizNoktaGrafigi
    };
  }

  // İkiz Üretici 3: Sütun Grafiği ve Gelir Hesabı (Test 4)
  function ikizSutunGrafigi() {
    const a1 = rastgeleSec([10, 15, 20]);
    const a2 = rastgeleSec([20, 25, 30]);
    const a3 = rastgeleSec([15, 25, 35]);
    const fTost = 50;
    const fAyran = 20;
    const fSimit = 15;
    const gelir = a1 * fTost + a2 * fAyran + a3 * fSimit;

    const veriler = [
      { ad: 'Tost (50₺)', deger: a1, renk: '#f59e0b', x: 95 },
      { ad: 'Ayran (20₺)', deger: a2, renk: '#38bdf8', x: 185 },
      { ad: 'Simit (15₺)', deger: a3, renk: '#a78bfa', x: 275 }
    ];

    const svg = `
      <svg viewBox="0 0 400 175" class="soru-svg">
        <line x1="60" y1="20" x2="60" y2="140" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="60" y1="140" x2="355" y2="140" stroke="#0f172a" stroke-width="2.4"/>
        ${[10, 15, 20, 25, 30, 35].map((d) => {
          const y = 140 - d * 3.1;
          return `
            <line x1="56" y1="${y}" x2="345" y2="${y}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
            <text x="51" y="${y + 4}" text-anchor="end" font-size="11" font-weight="800" fill="#475569">${d}</text>
          `;
        }).join('')}
        ${veriler.map((v) => {
          const h = v.deger * 3.1;
          return `
            <rect x="${v.x}" y="${140 - h}" width="42" height="${h}" fill="${v.renk}" stroke="#1e293b" stroke-width="1.6"/>
            <text x="${v.x + 21}" y="${135 - h}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f172a">${v.deger}</text>
            <text x="${v.x + 21}" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${v.ad}</text>
          `;
        }).join('')}
      </svg>`;

    const toplamAdet = a1 + a2 + a3;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${gelir} TL`, dogruMu: true },
      { deger: `${toplamAdet * 30} TL`, dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Her ürünün birim fiyatı farklıdır! Tost sayısını 50 ile, Ayran sayısını 20 ile, Simit sayısını 15 ile ayrı ayrı çarpıp toplamalısın.' },
      { deger: `${gelir - 100} TL`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: (${a1}×50) + (${a2}×20) + (${a3}×15) = ${a1 * 50} + ${a2 * 20} + ${a3 * 15} toplama işlemini kontrol et!` },
      { deger: `${gelir + 50} TL`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Tost=${a1 * 50} TL, Ayran=${a2 * 20} TL, Simit=${a3 * 15} TL; üçünü topladığında ${gelir} TL çıkar.` }
    ]);

    return {
      id: 'ikiz_t5_sutun_' + Date.now(),
      temaNo: 5,
      altKonu: 'Sütun Grafiği',
      sayfaNo: '♾️ İkiz Soru • Test 4',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Yukarıdaki sütun grafiğinde okul kantininde öğle arasında satılan Tost (50 TL), Ayran (20 TL) ve Simit (15 TL) adetleri gösterilmiştir. Kantinin bu üç ürünün satışından elde ettiği toplam gelir kaç TL’dir?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Tost geliri: **${a1} × 50 = ${a1 * 50} TL**; Ayran geliri: **${a2} × 20 = ${a2 * 20} TL**; Simit geliri: **${a3} × 15 = ${a3 * 15} TL**.`,
        `2. Toplam gelir: **${a1 * 50} + ${a2 * 20} + ${a3 * 15} = ${gelir} TL** bulunur.`
      ],
      ikizUret: ikizSutunGrafigi
    };
  }

  // İkiz Üretici 4: Daire Grafiği Yüzde Yorumlama (Test 5)
  function ikizDaireGrafigi() {
    const senaryo = rastgeleSec([
      { yRoman: 40, yMasal: 25, yHikaye: 25, ySiir: 10, toplamKitap: 200 },
      { yRoman: 35, yMasal: 30, yHikaye: 20, ySiir: 15, toplamKitap: 400 },
      { yRoman: 45, yMasal: 25, yHikaye: 20, ySiir: 10, toplamKitap: 300 }
    ]);
    const romanAdet = (senaryo.toplamKitap * senaryo.yRoman) / 100;
    const siirAdet = (senaryo.toplamKitap * senaryo.ySiir) / 100;
    const fark = romanAdet - siirAdet;

    const svg = `
      <svg viewBox="0 0 400 165" class="soru-svg">
        <circle cx="120" cy="82" r="62" fill="#bbf7d0" stroke="#1e293b" stroke-width="2"/>
        <path d="M120,82 L120,20 A62,62 0 0,1 182,82 Z" fill="#fbcfe8" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M120,82 L182,82 A62,62 0 0,1 156,132 Z" fill="#fed7aa" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M120,82 L58,82 A62,62 0 0,1 120,20 Z" fill="#bae6fd" stroke="#1e293b" stroke-width="1.8"/>
        <rect x="215" y="25" width="160" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="230" y="48" font-size="12.5" font-weight="800" fill="#15803d">🟩 Roman: %${senaryo.yRoman}</text>
        <text x="230" y="72" font-size="12.5" font-weight="800" fill="#0369a1">🟦 Masal: %${senaryo.yMasal}</text>
        <text x="230" y="96" font-size="12.5" font-weight="800" fill="#be185d">🟪 Hikâye: %${senaryo.yHikaye}</text>
        <text x="230" y="120" font-size="12.5" font-weight="800" fill="#c2410c">🟧 Şiir: %${senaryo.ySiir}</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(fark), dogruMu: true },
      { deger: String(senaryo.yRoman - senaryo.ySiir), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: %${senaryo.yRoman - senaryo.ySiir} yüzdelik farktır! Toplam ${senaryo.toplamKitap} kitap olduğu için yüzdelik farkı ${senaryo.toplamKitap / 100} ile çarpmalısın.` },
      { deger: String(romanAdet), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${romanAdet} sadece Roman kitabı sayısıdır; Şiir kitabı sayısını (${siirAdet}) çıkarmayı unuttun!` },
      { deger: String(romanAdet + siirAdet), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: İki türün toplamını değil, Roman sayısının Şiir sayısından KAÇ FAZLA olduğunu bulmalısın!' }
    ]);

    return {
      id: 'ikiz_t5_daire_' + Date.now(),
      temaNo: 5,
      altKonu: 'Daire Grafiği',
      sayfaNo: '♾️ İkiz Soru • Test 5',
      zorluk: 'İkiz Pekiştirme',
      metin: `Toplam ${senaryo.toplamKitap} kitabın bulunduğu bir sınıf kitaplığındaki kitap türlerinin dağılımı daire grafiğinde verilmiştir. Buna göre Roman kitabı sayısı, Şiir kitabı sayısından kaç fazladır?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. 100 kitapta fark **${senaryo.yRoman} − ${senaryo.ySiir} = ${senaryo.yRoman - senaryo.ySiir}** kitaptır.`,
        `2. Toplam **${senaryo.toplamKitap}** kitap (${senaryo.toplamKitap / 100} katı) olduğundan fark: **${senaryo.yRoman - senaryo.ySiir} × ${senaryo.toplamKitap / 100} = ${fark} kitap** bulunur.`
      ],
      ikizUret: ikizDaireGrafigi
    };
  }

  // İkiz Üretici 5: Kareli Zeminde Birim Ölçekli Sütun Grafiği Yorumlama (Test 6–7)
  function ikizVeriYorumlama() {
    const b1 = 5;
    const b2 = 2;
    const b3 = 4;
    const b4 = 1;
    const birimDeger = rastgeleSec([150, 200, 300, 500]);
    const maxMinFark = (b1 - b4) * birimDeger;
    const toplamBirim = b1 + b2 + b3 + b4;
    const toplamZiyaretci = toplamBirim * birimDeger;

    const sutunlar = [
      { yil: '2022', b: b1, x: 95 },
      { yil: '2023', b: b2, x: 155 },
      { yil: '2024', b: b3, x: 215 },
      { yil: '2025', b: b4, x: 275 }
    ];

    let izgara = '';
    for (let r = 0; r <= 6; r++) {
      const y = 24 + r * 19;
      izgara += `<line x1="65" y1="${y}" x2="345" y2="${y}" stroke="#bae6fd" stroke-width="1.2"/>`;
    }
    for (let c = 0; c <= 10; c++) {
      const x = 65 + c * 28;
      izgara += `<line x1="${x}" y1="24" x2="${x}" y2="138" stroke="#bae6fd" stroke-width="1.2"/>`;
    }

    const svg = `
      <svg viewBox="0 0 400 165" class="soru-svg">
        ${izgara}
        <line x1="65" y1="20" x2="65" y2="138" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="65" y1="138" x2="352" y2="138" stroke="#0f172a" stroke-width="2.5"/>
        ${sutunlar.map((s) => {
          const h = s.b * 19;
          return `
            <rect x="${s.x}" y="${138 - h}" width="32" height="${h}" fill="#fcd34d" stroke="#b45309" stroke-width="1.8"/>
            <text x="${s.x + 16}" y="155" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${s.yil}</text>
          `;
        }).join('')}
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(toplamZiyaretci), dogruMu: true },
      { deger: String(toplamBirim * (maxMinFark / b1)), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${maxMinFark} en yüksek sütunun değeri değil, en yüksek (${b1} birim) ile en düşük (${b4} birim) sütun arasındaki ${b1 - b4} BİRİMLİK farktır!` },
      { deger: String((toplamBirim - 1) * birimDeger), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Dört sütunun birim karelerini dikkatli topla: ${b1} + ${b2} + ${b3} + ${b4} = ${toplamBirim} birim kare (1 birim = ${birimDeger}).` },
      { deger: String((toplamBirim + 2) * birimDeger), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 1 birim kare = ${maxMinFark} ÷ ${b1 - b4} = ${birimDeger} kişi olduğundan ${toplamBirim} × ${birimDeger} = ${toplamZiyaretci} bulunur.` }
    ]);

    return {
      id: 'ikiz_t5_yorum_' + Date.now(),
      temaNo: 5,
      altKonu: 'Verileri Yorumlama ve Yanıltıcı Grafikler',
      sayfaNo: '♾️ İkiz Soru • Test 6–7',
      zorluk: 'İkiz Pekiştirme',
      metin: `Eş kareli zeminde verilen sütun grafiğinde bir müzeyi dört yılda ziyaret eden kişi sayıları gösterilmiştir. En çok ziyaretçi gelen yıl ile en az ziyaretçi gelen yıl arasındaki fark ${maxMinFark} kişi olduğuna göre dört yılda müzeyi toplam kaç kişi ziyaret etmiştir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Kareli zeminde en yüksek sütun (2022) **${b1} birim**, en düşük sütun (2025) **${b4} birim**dir; farkları **${b1} − ${b4} = ${b1 - b4} birim = ${maxMinFark}** kişidir.`,
        `2. Buradan **1 birim kare = ${maxMinFark} ÷ ${b1 - b4} = ${birimDeger} kişi** bulunur.`,
        `3. Dört yılın toplam yüksekliği **${b1} + ${b2} + ${b3} + ${b4} = ${toplamBirim} birim** olduğundan toplam ziyaretçi: **${toplamBirim} × ${birimDeger} = ${toplamZiyaretci}** kişidir.`
      ],
      ikizUret: ikizVeriYorumlama
    };
  }

  const IKIZ_HARITASI_T5 = {
    'Araştırma Sorusunu Belirleme': ikizArastirmaVeTablo,
    'Verileri Toplama ve Analize Hazırlama': ikizArastirmaVeTablo,
    'Nokta Grafiği': ikizNoktaGrafigi,
    'Sütun Grafiği': ikizSutunGrafigi,
    'Daire Grafiği': ikizDaireGrafigi,
    'Verileri Yorumlama ve Yanıltıcı Grafikler': ikizVeriYorumlama,
    'Beceri - Bağlam Temelli Test': ikizVeriYorumlama
  };

  /* --------------------------------------------------------------------------
   * 2. TEST 1–7 TÜM 50 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozum, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_ARASTIRMA = 'Araştırma Sorusunu Belirleme';
  const KONU_TABLO = 'Verileri Toplama ve Analize Hazırlama';
  const KONU_NOKTA = 'Nokta Grafiği';
  const KONU_SUTUN = 'Sütun Grafiği';
  const KONU_DAIRE = 'Daire Grafiği';
  const KONU_YORUM = 'Verileri Yorumlama ve Yanıltıcı Grafikler';
  const KONU_BECERI = 'Beceri - Bağlam Temelli Test';

  const GENIS_GORSEL_T5 = new Set([
    '3_4', '3_5', '4_4', '4_5', '5_5', '5_6',
    '6_3', '6_6', '7_3', '7_4', '7_5'
  ]);

  const HAM_SORULAR_T5 = [
    // ==================== TEST 1 (11 SORU | s. 216–217) ====================
    [1, 1, 216, KONU_ARASTIRMA, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Araştırma sorusu belirli bir gruba yöneltilmeli ve **birden fazla farklı veri** elde edilmesini sağlamalıdır. A, B ve D tek kesin cevabı olan bilgi sorularıdır; **"Okulunuzdaki en sevdiğiniz öğretmenler hangileridir?" (C)** bir araştırma sorusudur.',
      'Tek bir kesin cevabı olan sorular (başkent, nüfus, en büyük göl) araştırma sorusu olamaz; kişiden kişiye değişen veri toplayan soru C şıkkıdır!'],
    [1, 2, 216, KONU_ARASTIRMA, 'B', ['I ve II', 'I ve III', 'II ve III', 'III ve IV'],
      '**I.** (sınıftaki öğrencilere sorulur) ve **III.** (ildeki kişilere sorulur) birden çok kişiden farklı veriler topladığı için araştırma sorusudur. II yalnızca Mehmet’e sorulur, IV ise tek cevabı olan bilgi sorusudur. Cevap: **I ve III (B)**.',
      'II. soru tek bir kişiye (Mehmet’e) yönelik olduğu için, IV. soru ise tek bir kesin cevabı olduğu için araştırma sorusu değildir!'],
    [1, 3, 216, KONU_ARASTIRMA, 'D', ['Veri', 'Tablo', 'Araştırma', 'Örneklem'],
      'Belirli bir konu hakkında görüşünü belirlemek amacıyla **üzerinde araştırma yapılan gruba "Örneklem" (D)** denir.',
      'Toplanan bilgiye "veri", araştırmanın yapıldığı hedef gruba ise "örneklem" denir!'],
    [1, 4, 216, KONU_ARASTIRMA, 'C', ['Ev hanımları', 'Öğretmenler', 'Öğrenciler', 'Okul müdürleri'],
      '"Okulumuzda en sevilen öğretmen hangisidir?" sorusunun yöneltileceği en doğru örneklem o okuldaki **Öğrenciler (C)** grubudur.',
      'Araştırma sorusu konunun doğrudan muhatabı olan hedef kitleye (öğrencilere) sorulmalıdır!'],
    [1, 5, 216, KONU_ARASTIRMA, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'A, C ve D sorularının tek bir kesin sayısal/olgusal yanıtı vardır. **"Gaziantep ilinde en çok beğenilen belediye başkanı kimdir?" (B)** sorusu bir gruba sorularak farklı görüş/veri toplanan bir araştırma sorusudur.',
      'Bir gruba anket yapılarak farklı cevaplar toplanabilen tek soru B şıkkındadır!'],
    [1, 6, 216, KONU_ARASTIRMA, 'A', ['2 - 12', '15 - 22', '24 - 35', '36 - 60'],
      'Yayınlanacak bir **çizgi film** araştırması için hedef izleyici kitlesini temsil eden en uygun örneklem çocuk yaş grubu olan **2 - 12 (A)** yaş aralığıdır.',
      'Çizgi filmin ana izleyici kitlesi çocuklar olduğu için örneklem 2-12 yaş grubundan seçilmelidir!'],
    [1, 7, 217, KONU_ARASTIRMA, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Tabloda **İstanbul, Ankara, İzmir ve Antalya** illeri ve bunları seçen kişi sayıları verildiğine göre araştırma sorusu illerle ilgili bir tercih sorusu olmalıdır: **"Bu grupta yapılacak gezi için hangi il tercih edilmektedir?" (C)**.',
      'Tablodaki veriler yaş veya gözlük sayısı değil, şehir isimleri ve kişi sayılarıdır!'],
    [1, 8, 217, KONU_ARASTIRMA, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Erkek satırında Gözlüklü = **5**, Gözlüksüz = **9**; Kız satırında Gözlüklü = **4**, Gözlüksüz = **7** olan doğru sıklık tablosu **A şıkkıdır**.',
      'Satır ve sütun başlıklarını eşleştirirken Gözlüklü ile Gözlüksüz sütunlarının yer değiştirdiği B şıkkına dikkat et!'],
    [1, 9, 217, KONU_ARASTIRMA, 'A', ['Niğde', 'Nevşehir', 'Yozgat', 'Sivas'],
      'Tablodaki öğrenci sayıları karşılaştırıldığında en küçük sayı **8 öğrenci** ile **Niğde (A)** iline aittir.',
      'Tablodaki kişi sayılarına bak: 8 (Niğde) < 9 (Nevşehir) < 10 (Yozgat) < 12 (Sivas)!'],
    [1, 10, 217, KONU_ARASTIRMA, 'C', ['Kayseri', 'Sivas', 'Ankara', 'Nevşehir'],
      'Tablodaki en yüksek kişi sayısı **27 öğrenci** ile **Ankara (C)** iline aittir.',
      'Tablodaki en büyük değer 27 kişi ile Ankara satırındadır!'],
    [1, 11, 217, KONU_ARASTIRMA, 'B', ['71', '81', '90', '91'],
      'Yurttaki tüm öğrencileri toplayalım: **8 + 9 + 15 + 12 + 27 + 10 = 81 öğrenci (B)**.',
      'Birler basamaklarını kolayca grupla: (8+12)=20, (9+27)=36, (15+10)=25 ➔ 20 + 36 + 25 = 81!'],

    // ==================== TEST 2 (12 SORU | s. 218–219) ====================
    [2, 1, 218, KONU_TABLO, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Çetele tablosunda her bağlı grup **5** kitabı gösterir: **Ahmet (12)** = iki 5’lik + 2 tek çizgi; **Ayşe (15)** = üç tam 5’lik grup; **Ceyda (14)** = iki 5’lik + 4 tek çizgi (**A**).',
      '4 dikey çizginin üstüne çekilen 1 çapraz çizgi toplamda 5 demektir: 12 = 5+5+2, 15 = 5+5+5, 14 = 5+5+4!'],
    [2, 2, 218, KONU_TABLO, 'B', ['32', '33', '34', '35'],
      'Galerideki toplam araba sayısı: **7 + 9 + 6 + 11 = 33 araba (B)**.',
      '(9 + 11) = 20 ve (7 + 6) = 13 ➔ 20 + 13 = 33 araba!'],
    [2, 3, 218, KONU_TABLO, 'D', ['7-B', '7-C', '7-D', '7-E'],
      'Tabloda erkek (13) ve kız (13) öğrenci sayılarının birbirine eşit olduğu şube **7-E (D)**’dir.',
      '7/E satırında hem erkek hem kız öğrenci sayısı 13 olarak verilmiştir!'],
    [2, 4, 218, KONU_TABLO, 'B', ['4', '5', '6', '7'],
      'Toplam kız öğrenci: `16 + 11 + 13 + 10 + 13 =` **63**. Toplam erkek öğrenci: `9 + 10 + 12 + 14 + 13 =` **58**. Fark: **63 − 58 = 5 (B)**.',
      'İki sütunu ayrı ayrı toplayıp çıkar: Kızlar 63, Erkekler 58 ➔ 63 − 58 = 5!'],
    [2, 5, 218, KONU_TABLO, 'C', ['7-B / 7-D', '7-D / 7-C', '7-A / 7-C', '7-D / 7-E'],
      'Şube mevcutları: **7/A** = `9+16 =` **25**, 7/B = `10+11 = 21`, **7/C** = `12+13 =` **25**, 7/D = `14+10 = 24`, 7/E = `13+13 = 26`. Mevcutları eşit (25’er kişi) olan iki sınıf **7-A / 7-C (C)**.',
      'Her satırdaki erkek ve kız sayılarını topladığında hem 7/A hem de 7/C sınıfı 25 öğrenci çıkar!'],
    [2, 6, 218, KONU_TABLO, 'C', ['119', '120', '121', '122'],
      '5 şubenin toplam öğrenci sayısı: `25 + 21 + 25 + 24 + 26` (veya `63 kız + 58 erkek`) = **121 öğrenci (C)**.',
      '4. soruda bulduğun 63 kız ile 58 erkeği topladığında doğrudan 121 öğrenciyi bulursun!'],
    [2, 7, 219, KONU_TABLO, 'C', ['K', 'L', 'M', 'N'],
      'Tabloda satış sayısı en yüksek olan telefon `10 × 1000 = 10 000` adet ile **M (C)** markasıdır.',
      'Satış sütunundaki en büyük sayı 10 (×1000) ile M markasındadır!'],
    [2, 8, 219, KONU_TABLO, 'B', ['K', 'L', 'M', 'N'],
      'Sütun başlığında `(×1000)` yazdığı için `8 × 1000 = 8000` adet satılan marka **L (B)** markasıdır.',
      '8000 ÷ 1000 = 8 olduğundan tabloda karşısında 8 yazan L markasını seçmelisin!'],
    [2, 9, 219, KONU_TABLO, 'C', ['2000', '4000', '6000', '8000'],
      'En çok satılan **M** (`10 × 1000 = 10 000`) ile en az satılan **N** (`4 × 1000 = 4000`) arasındaki fark: **10 000 − 4000 = 6000 adet (C)**.',
      '10 − 4 = 6 bulduktan sonra tablo başlığındaki (×1000) ölçeğiyle çarpmayı unutma: 6000!'],
    [2, 10, 219, KONU_TABLO, 'C', ['30000', '32000', '34000', '36000'],
      'Tablodaki sayıların toplamı `6 + 8 + 10 + 4 + 6 = 34` olup `(×1000)` ölçeğiyle **34 × 1000 = 34 000 adet (C)** satılmıştır.',
      '(6 + 4) + 10 + (8 + 6) = 34; bin ile çarpınca toplam 34 000 telefon eder!'],
    [2, 11, 219, KONU_TABLO, 'B', ['1 300 000', '1 400 000', '1 500 000', '1 600 000'],
      'Tablodaki kişi sembollerini sayalım: Rusya **5**, Almanya **3**, Fransa **2**, İtalya **4** ➔ toplam **14 sembol**. Her sembol `100 000` kişi olduğundan: **14 × 100 000 = 1 400 000 turist (B)**.',
      '5 + 3 + 2 + 4 = 14 insan figürü var; başlıkta (×100 000) yazdığı için 14 × 100 000 = 1 400 000!'],
    [2, 12, 219, KONU_TABLO, 'C', ['Ali', 'Barış', 'Mustafa', 'Fuat'],
      'Şartlar: **Boy > 170 cm** ve **Kilo < 80 kg**. Ali (`80 kg` — 80’den az değil, elenir), Barış (`170 cm` — 170’ten uzun değil, elenir), Fuat (`165 cm, 80 kg` — elenir). İki şartı da sağlayan **Mustafa (`176 cm` ve `70 kg`) (C)** işe alınmıştır.',
      '"170 cm’den uzun" ve "80 kg’dan az" ifadelerine tam 170 cm (Barış) ve tam 80 kg (Ali) dahil DEĞİLDİR!'],

    // ==================== TEST 3 (5 SORU | s. 222–223) ====================
    [3, 1, 222, KONU_NOKTA, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Noktaları sayalım: **Yeşil = 7**, **Turuncu = 5**, **Sarı = 5**, **Mavi = 6** (toplam `7+5+5+6 = 23` top). Mavi ve sarı topların toplamı `6 + 5 =` **11**’dir; **13’tür diyen D şıkkı yanlıştır**.',
      'Mavi sütunda 6, Sarı sütunda 5 nokta var; toplamları 13 değil 11 yapar!'],
    [3, 2, 222, KONU_NOKTA, 'C', ['10', '11', '12', '13'],
      'Nokta grafiğinde **Hikâye = 3**, **Roman = 4**, **Masal = 5** nokta bulunduğundan Ece toplam **3 + 4 + 5 = 12 kitap (C)** okumuştur.',
      'Üç sütundaki noktaları topla: 3 (Hikâye) + 4 (Roman) + 5 (Masal) = 12 kitap!'],
    [3, 3, 222, KONU_NOKTA, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Tabloda **her yüz sembolü 2 kişiyi** göstermektedir! Öğretmen `3×2 =` **6**, Doktor `4×2 =` **8**, Avukat `2×2 =` **4**, Diğer `5×2 =` **10** kişi eder. Sırasıyla `6, 8, 4, 10` noktalı grafik **A şıkkıdır**.',
      'Tablo başlığındaki "(☺ = 2 kişi)" bilgisini atlama! Sembol sayılarını (3, 4, 2, 5) ikiyle çarparak nokta sayılarını (6, 8, 4, 10) bulmalısın.'],
    [3, 4, 223, KONU_NOKTA, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Nokta sayıları **50 kg** ile çarpılır: Portakal `5 × 50 =` **250 kg**, Elma `6 × 50 =` **300 kg**, Armut `4 × 50 =` **200 kg**, Muz `4 × 50 =` **200 kg**, Kivi `3 × 50 =` **150 kg** (**B**).',
      'Armut ve Muzun ikisinde de 4’er nokta (200’er kg) vardır; Muzu 250 yazan C şıkkına ve 100 ile çarpan A şıkkına dikkat et!'],
    [3, 5, 223, KONU_NOKTA, 'C', ['600', '640', '670', '700'],
      'Kalem: `7 × 20 =` **140 TL**, Silgi: `8 × 15 =` **120 TL**, Defter: `5 × 50 =` **250 TL**, Yapıştırıcı: `4 × 40 =` **160 TL**. Toplam gelir: **140 + 120 + 250 + 160 = 670 TL (C)**.',
      'Her üründeki nokta sayısını tablodaki birim fiyatıyla çarpıp topla: 140 + 120 + 250 + 160 = 670 TL!'],

    // ==================== TEST 4 (5 SORU | s. 226–227) ====================
    [4, 1, 226, KONU_SUTUN, 'C', ['60', '65', '70', '75'],
      'Yıllara göre üretim: 2022 (**25 ton**) + 2023 (**15 ton**) + 2024 (**20 ton**) + 2025 (**10 ton**) = **70 ton (C)**.',
      '25 + 15 = 40 ve 20 + 10 = 30 ➔ toplam 70 ton patates üretilmiştir!'],
    [4, 2, 226, KONU_SUTUN, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Yatay sütun grafiğinde: Matematik = **70**, Türkçe = **90**, Sosyal = **100**, İngilizce = **50** (toplam `310`). Türkçe notu (`90`), İngilizce notundan (`50`) büyüktür; `50`’nin `5/9`’u değil **`9/5` katıdır!** Dolayısıyla **C şıkkı yanlıştır**.',
      '90 puan, 50 puanın basit kesir kadar (5/9’u) küçüğü olamaz; tam tersine İngilizce notu Türkçe notunun 5/9’udur!'],
    [4, 3, 226, KONU_SUTUN, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Tablodaki **Resim = 6, Müzik = 8, Satranç = 10, Kodlama = 4** değerlerinin dördünü de doğru yükseklikteki sütunlarla eşleştiren grafik **A şıkkıdır**.',
      'Her kurs adını dikey eksendeki kesikli hizasıyla kontrol et: Resim 6, Müzik 8, Satranç 10, Kodlama 4 yalnızca A’da tam uyumludur!'],
    [4, 4, 227, KONU_SUTUN, 'D', ['940', '950', '960', '970'],
      'Nokta grafiğinden adetler ve sütun grafiğinden fiyatlar: **Tost** `8 adet × 70 TL =` **560 TL**; **Simit** `10 adet × 20 TL =` **200 TL**; **Çikolata** `7 adet × 30 TL =` **210 TL**. Toplam gelir: **560 + 200 + 210 = 970 TL (D)**.',
      'Sol grafikten nokta sayılarını (8, 10, 7), sağ grafikten fiyatları (70, 20, 30) alıp çarp: 560 + 200 + 210 = 970 TL!'],
    [4, 5, 227, KONU_SUTUN, 'B', ['20', '21', '22', '23'],
      'Toplam kütleyi adet sayısına bölerek **1 adet** madeni paranın kütlesini buluruz: **50 Kr** = `60 ÷ 10 =` **6 g**, **1 TL** = `84 ÷ 12 =` **7 g**, **5 TL** = `72 ÷ 9 =` **8 g**. Birer adedinin toplam kütlesi: **6 + 7 + 8 = 21 gram (B)**.',
      'Noktaları dikkatle say: 50 Kr (10 adet ➔ 60÷10=6 g), 1 TL (12 adet ➔ 84÷12=7 g), 5 TL (9 adet ➔ 72÷9=8 g) ➔ 6+7+8 = 21 g!'],

    // ==================== TEST 5 (6 SORU | s. 230–231) ====================
    [5, 1, 230, KONU_DAIRE, 'A', ['1/6', '1/4', '1/3', '5/12'],
      'Daire **12 eş dilime** ayrılmıştır: Su (yeşil) `3/12 =` **`1/4`**, Doğalgaz (pembe) `4/12 =` **`1/3`**, Elektrik (mavi) **`5/12`**. Paydası 12 yapıldığında 2 dilime karşılık gelen **`1/6` (A)** grafiğin hiçbir dilimini temsil etmez.',
      'Dairedeki tüm ince çizgileri saydığında 12 eş dilim olduğunu görürsün: 3/12 (1/4), 4/12 (1/3) ve 5/12 var ama 2/12 (1/6) yok!'],
    [5, 2, 230, KONU_DAIRE, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Dairede Basketbol çeyrek daire (`1/4`), geri kalan `3/4`’lük kısmın yarısından fazlası ise **Futbol** dilimidir; yani **Futbol dilimi, Voleybol ve Tenis dilimlerinin toplamından daha büyüktür**. Bu yüzden **D şıkkı yanlıştır**.',
      'Görseldeki merkez açılara bak: Sol taraftaki mor Futbol dilimi tek başına Voleybol + Tenis toplamından daha geniş yer kaplıyor!'],
    [5, 3, 230, KONU_DAIRE, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Roman kitapları tüm kitapların **`%35`**’idir (`35/100 = 7/20`). `1/3` kesri `%35`’e eşit olmadığı (`3 × 35 = 105 ≠ 100`) için **C şıkkı yanlıştır** (B’de `%35 + %25 = %60 > %50` yarısından fazla, doğrudur).',
      'Bir çokluğun 1/3’ü olması için 3 katının %100 etmesi gerekir; oysa 3 × %35 = %105 yapar!'],
    [5, 4, 230, KONU_DAIRE, 'C', ['Elma', 'Domates', 'Limon', 'Soğan'],
      'Başlangıçta dört üründen **eşit kütlede** bulunduğuna göre **en az satılan** üründen geriye **en fazla kalmıştır!** Grafikte satış dilimi en küçük olan **Limon (C)** olduğu için en fazla limon kalmıştır.',
      'Ters orantı tuzağına dikkat: Grafik KALANLARI değil SATILANLARI gösteriyor! En çok satılan soğandan en az kalır, en az satılan limondan EN FAZLA kalır.'],
    [5, 5, 231, KONU_DAIRE, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Geliri satış adedine bölerek **1 adedinin fiyatını** bulalım: **Bebek** `1000 ÷ 5 =` **200 TL**, **Araba** `900 ÷ 6 =` **150 TL**, **Mutfak Seti** `1000 ÷ 4 =` **250 TL**, **Tamir Seti** `750 ÷ 3 =` **250 TL**. Mutfak Seti ve Tamir Seti birbirine **eşit ve en büyük**, ardından Bebek, en küçük dilim Araba olan grafik **B şıkkıdır**.',
      'Soruda toplam gelirlerin değil, BİRER ADETLERİNİN satış fiyatlarının (250 = 250 > 200 > 150) daire grafiği isteniyor!'],
    [5, 6, 231, KONU_DAIRE, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Boncukları sayalım: **Mavi = 8**, **Yeşil = 5**, **Turuncu = 3** ➔ toplam **16 boncuk**. Mavi boncuklar `8/16 =` **`1/2` (tam yarım daire)** olmalı, kalan yarım dairede ise **Yeşil dilim (`5/16`) Turuncu dilimden (`3/16`) büyük** olmalıdır (**A**).',
      '16 boncuğun 8 tanesi mavi olduğu için mavi bölge dairenin tam YARISINI kaplamalı, yeşil bölge de turuncudan büyük olmalıdır (A)!'],

    // ==================== TEST 6 (6 SORU | s. 234–235) ====================
    [6, 1, 234, KONU_YORUM, 'D', ['13', '15', '17', '19'],
      'Domates üretimi **her yıl arttığına** göre 2020 yılındaki üretim 2019’dan (`10`) büyük, 2021’den (`18`) küçük olmalıdır (`10 < ? < 18`). **19 (D)** sayısı 18’den büyük olduğu için olamaz.',
      'Her yıl artış varsa 2020 üretimi 2021 yılındaki 18 bin tondan büyük (19) olamaz!'],
    [6, 2, 234, KONU_YORUM, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'A (`2,4,6,8`), C (`3,6,9,12`) ve D (`4,8,12,16`) grafiklerinde dikey eksen **0’dan başlayıp eşit aralıklarla** artmaktadır. **B şıkkında** ise ilk aralık `0`’dan **`6`**’ya atlayıp sonra `7, 8, 9` diye birer arttığı için sütun boyları yanıltıcıdır (**B**).',
      'Dikey eksende 0 ile ilk sayı (6) arası 6 birimken sonraki aralıkların 1’er birim olması sütun oranlarını bozar ve yanlış yorumlamaya yol açar!'],
    [6, 3, 234, KONU_YORUM, 'A', ['A < B = C', 'B = C < A', 'A < B < C', 'A < C < B'],
      '**Satılmayan = Üretilen − Satılan**: **A markası** `8 − 6 =` **2 bin**; **B markası** `10 − 6 =` **4 bin**; **C markası** `8 − 4 =` **4 bin**. Küçükten büyüğe sıralama: **`A < B = C` (A)**.',
      'Satılan sayıları değil, Üretilenden Satılanı çıkararak SATILMAYAN sayıları bulmalısın: A=2, B=4, C=4 ➔ A < B = C!'],
    [6, 4, 235, KONU_YORUM, 'D', ['4000', '4800', '6400', '8800'],
      'Yatay sütun grafiğinden satış adetleri: **Hikaye** `40 × 100 TL =` **4000 TL**, **Şiir** `30 × 80 TL =` **2400 TL**, **Masal** `20 × 120 TL =` **2400 TL**. Toplam gelir: **4000 + 2400 + 2400 = 8800 TL (D)**.',
      'Her kitabın grafikteki satış adedini tablodaki kendi fiyatıyla çarpıp topla: 4000 + 2400 + 2400 = 8800 TL!'],
    [6, 5, 235, KONU_YORUM, 'A', ['K=45, L=30', 'K=40, L=40', 'K=35, L=30', 'K=30, L=45'],
      'Toplam başvuran öğrenci sayısı: `36 + 24 + 20 =` **80 kişi** (sağlama: Fen `20/80 = 1/4 = %25`). **Matematik (K)**: `36/80` (4 ile sadeleşirse `9/20 = 45/100 =` **`%45`**). **Türkçe (L)**: `24/80` (8 ile sadeleşirse `3/10 = 30/100 =` **`%30`**) ➔ **K = 45, L = 30 (A)**.',
      'Toplam 80 öğrenci var! (veya Fen 20 kişi = %25 olduğuna göre her 4 öğrenci %5 demektir: 36÷4×5 = %45, 24÷4×5 = %30).'],
    [6, 6, 235, KONU_YORUM, 'C', ['1110', '1125', '1135', '1145'],
      'Birim kareli zeminde **Mahmut’un sütunu 8 birim karedir**: `240 ÷ 8 =` **30 oy (1 birim kare)**. Tüm adayların sütunları: Kemal (**7**) + Mahmut (**8**) + Mustafa (**5**) + Halil (**9**) + Musa (**8**) = **37 birim kare** ➔ `37 × 30 = 1110` geçerli oy. **25 geçersiz oy** da eklenirse toplam **1110 + 25 = 1135 kişi (C)** oy kullanmıştır.',
      '1110 sadece adaylara giden geçerli oyların toplamıdır; sandığa atılan 25 geçersiz oyu da eklemeyi unutma (1110 + 25 = 1135)!'],

    // ==================== TEST 7: BECERİ TEMELLİ TEST (5 SORU | s. 236–237) ====================
    [7, 1, 236, KONU_BECERI, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'En az satılan `%10` ile XLarge (A yanlış), en çok satılan `%50` ile Small’dur (B yanlış). Başlangıçtaki stok sayıları bilinmediği için hangi bedenden kaç adet kaldığı bilinemez (C kesin değil). **`%50 = 1/2`** olduğundan **Small beden satılanlar tüm satılanların yarısı kadardır (D)** kesinlikle doğrudur.',
      'Daire grafiğinde %50 tam yarım bütünü gösterir; bu nedenle Small satışları toplam satışın kesinlikle yarısıdır!'],
    [7, 2, 236, KONU_BECERI, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Vanilyalı (`%26`) ve Limonlu (`%20`) dondurmaların toplamı **`%26 + %20 = %46`** yapar. `%46`, bütünün yarısından (`%50`’den) **azdır**; "yarısından fazladır" diyen **C şıkkı yanlıştır**.',
      'Bir bütünün yarısı %50’dir! Vanilyalı (%26) + Limonlu (%20) = %46 olduğu için yarısından fazla değil azdır.'],
    [7, 3, 236, KONU_BECERI, 'C', ['10.05 - 10.40', '10.50 - 12.05', '12.15 - 13.15', '13.15 - 14.15'],
      'Adım adım ilerleyelim (+10 dk reklam aralarıyla): **1) Haberler:** `08.00–09.00` (+10 dk ➔ `09.10`), **2) Çizgi Film (45 dk):** `09.10–09.55` (+10 dk ➔ `10.05`), **3) Dizi (35 dk):** `10.05–10.40` (+10 dk ➔ `10.50`), **4) Sinema (75 dk = 1 sa 15 dk):** `10.50–12.05` (+10 dk ➔ `12.15`), **5) Yemek Programı (60 dk):** **`12.15 - 13.15` (C)**.',
      'Her iki program arasına 10’ar dakika reklam eklemeyi unutma (4 reklam arası = toplam 40 dk reklam)!'],
    [7, 4, 237, KONU_BECERI, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Kesirler = `1`, Yüzdeler = `3`, Olasılık = `6` sayıları kurala uysa bile **A şıkkındaki sütun grafiğinin dikey ekseninde `0-1` arası (+1), `1-3` arası (+2) ve `3-6` arası (+3) eşit fiziksel aralıklarla çizilmiştir!** Dikey ekseni eşit bölmelendirilmeyen bu grafik hatalıdır, **olamaz (A)**.',
      'Süper dikkat sorusu: Sayılara (1, 3, 6) aldanma! A şıkkının dikey eksenine bakarsan 0-1, 1-3 ve 3-6 aralıklarının eşit çizildiğini (hatalı ölçeklendirildiğini) göreceksin!'],
    [7, 5, 237, KONU_BECERI, 'D', ['14000', '18000', '20000', '22000'],
      'Kareli zeminde sütun boyları: 2017 = **5 birim**, 2018 = **1 birim**, 2019 = **3 birim**, 2020 = **2 birim**. En çok (5) ile en az (1) farkı `5 − 1 =` **4 birim = 8000** turist ➔ **1 birim = `8000 ÷ 4 =` 2000 turist**. Dört yılın toplamı `5 + 1 + 3 + 2 =` **11 birim** olduğundan **11 × 2000 = 22 000 turist (D)**.',
      'En yüksek sütun 5 kare, en kısa sütun 1 kare: Farkları 4 kare = 8000 (1 kare = 2000). Toplam 5+1+3+2 = 11 kare × 2000 = 22 000!']
  ];

  /* --------------------------------------------------------------------------
   * 3. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR_T5.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema5/test${testNo}_s${sNoPad}.png`;
    const genisMi = GENIS_GORSEL_T5.has(`${testNo}_${soruNo}`);
    const testEtiketi = testNo === 7 ? 'Beceri Testi (Test 7)' : `Test ${testNo}`;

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
      id: `t5_test${testNo}_s${soruNo}`,
      temaNo: 5,
      testNo,
      soruNo,
      altKonu,
      sayfaNo: `${testEtiketi} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: testEtiketi,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="5. Tema ${testEtiketi} Soru ${soruNo} (Sayfa ${sayfa})"
            onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            style="width:100%;max-width:${genisMi ? '780px' : '535px'};max-height:60vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);"
          />
          <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
            📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
            <span style="font-weight:600;font-size:12.5px;"><code>sorular_tema5.zip</code> içindeki <code>tema5</code> klasörünü <code>sorular/</code> klasörüne eklediğinde orijinal kitap sorusu burada görünecek.</span>
          </div>
        </div>`,
      metin: `<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele (istersen sağdaki <b>🧮 Akıllı 4 İşlem</b> panelini veya <b>✏️ Soru Üstü Kalemi</b> kullan) ve doğru seçeneği işaretle:</div>`,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**5. Tema • ${testEtiketi} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI_T5[altKonu] || ikizVeriYorumlama
    };
  });

  const paket = {
    paketId: 'tema5_paket1_test1_7',
    paketAdi: '5. Tema Tam Paket (Test 1–7 | s. 216–237)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* --------------------------------------------------------------------------
   * 4. 5. TEMA HIZLI TEST SEÇİCİ BARI (T1–T6 + BECERİ)
   * -------------------------------------------------------------------------- */
  function tema5TumSorulariTopla() {
    const liste = [];
    const gorulen = new Set();
    (window.SORU_PAKETLERI || []).forEach((pk) => {
      (pk.sorular || []).forEach((s) => {
        if (s.temaNo === 5 && s.testNo && !gorulen.has(s.id)) {
          gorulen.add(s.id);
          liste.push(s);
        }
      });
    });
    return liste.sort((a, b) => (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
  }

  function birlesikTema5BariBagla() {
    const app = window.Mat5Uygulama;
    if (!app || app._tema5BarBaglandi) return;
    app._tema5BarBaglandi = true;

    const oncekiSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      oncekiSoruYukle(soruNesnesi);
      if (!soruNesnesi || soruNesnesi.temaNo !== 5) return;

      const ic = document.getElementById('m5-soru-ic');
      if (!ic) return;

      Array.from(ic.children).forEach((ch) => {
        if (ch.querySelector && ch.querySelector('[data-hizli-test-t5]')) {
          ch.remove();
        }
      });

      const tumT5 = tema5TumSorulariTopla();
      if (!tumT5.length) return;

      const mevcutTestNolar = Array.from(new Set(tumT5.map((s) => s.testNo))).sort((a, b) => a - b);
      const aktifTest = soruNesnesi.testNo || soruNesnesi._kaynakTestNo || mevcutTestNolar[0];
      const testSorulari = tumT5.filter((s) => s.testNo === aktifTest);

      let kayitliCozulen = {};
      try {
        const ham = localStorage.getItem('mat5_maarif_kesif_ussu_v1');
        if (ham) kayitliCozulen = (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
      } catch (_) {}

      const bar = document.createElement('div');
      bar.style.cssText = 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;margin-bottom:12px;position:relative;z-index:6;';
      bar.innerHTML = `
        <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
          <span style="font-size:12px;font-weight:800;color:#0369a1;margin-right:3px;">📊 5. Tema (Test 1–7):</span>
          ${mevcutTestNolar.map((tNo) => {
            const etiket = tNo === 7 ? 'Beceri' : `T${tNo}`;
            const aktifMi = tNo === aktifTest;
            return `<button type="button" data-hizli-test-t5="${tNo}" title="5. Tema Test ${tNo}" style="border:none;border-radius:7px;padding:4px 8px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo === 7 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo === 7 ? '#92400e' : '#334155')};">${etiket}</button>`;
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

      bar.querySelectorAll('[data-hizli-test-t5]').forEach((btn) => {
        btn.onclick = () => {
          const hedefT = Number(btn.dataset.hizliTestT5);
          const ilk = tumT5.find((x) => x.testNo === hedefT);
          if (ilk) app.soruYukle(ilk);
        };
      });
      bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
        btn.onclick = () => {
          const hedefS = tumT5.find((x) => x.id === btn.dataset.hizliSoru);
          if (hedefS) app.soruYukle(hedefS);
        };
      });
    };

    if (app.aktifSoru && app.aktifSoru.id === 'ornek_t5_s1' && sorular.length > 0) {
      app.soruYukle(sorular[0]);
    } else if (app.aktifSoru && app.aktifSoru.temaNo === 5) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', birlesikTema5BariBagla);
  } else {
    setTimeout(birlesikTema5BariBagla, 0);
  }
})();