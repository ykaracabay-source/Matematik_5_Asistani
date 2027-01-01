/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 4. TEMA PAKET 1 (TEST 1–7 | 79 SORU | s. 170–193)
 * Konular: Kesirler ve Birim Kesir, Denk Kesirler, Basit-Bileşik ve Tam Sayılı
 *          Kesir, Kesirlerde Sıralama, Kesirlerin Ondalık Gösterimi ve Sayı Doğrusu
 * Dosya: tema4_paket1.js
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
        const kesir = d.match(/^(\d+)\/(\d+)$/);
        if (kesir) {
          const pay = Number(kesir[1]), payda = kesir[2];
          for (const f of [2, 3, -1, 4, 5]) {
            if (pay + f > 0 && !kullanilan.has(`${pay + f}/${payda}`)) {
              d = `${pay + f}/${payda}`;
              break;
            }
          }
        } else {
          const m = d.match(/^([^0-9-]*)(\d+)(.*)$/);
          if (m) {
            const temel = Number(m[2]);
            for (const f of [2, 3, -1, 4, 6]) {
              if (temel + f > 0 && !kullanilan.has(`${m[1]}${temel + f}${m[3]}`)) {
                d = `${m[1]}${temel + f}${m[3]}`;
                break;
              }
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

  // İkiz Üretici 1: Kesirler ve Birim Kesir (Sayı Doğrusu + Birim Kesir Karşılaştırma)
  function ikizBirimKesir() {
    const payda = rastgeleSec([6, 7, 8, 9, 10]);
    const adim = rastgeleSec([2, 3, 4, 5]);
    const xBas = 45;
    const genislik = 310;
    const parcaW = genislik / payda;
    const hedefX = (xBas + adim * parcaW).toFixed(1);

    let cizgiler = '';
    for (let i = 0; i <= payda; i++) {
      const x = (xBas + i * parcaW).toFixed(1);
      const anaMi = i === 0 || i === payda;
      cizgiler += `<line x1="${x}" y1="${anaMi ? 62 : 67}" x2="${x}" y2="${anaMi ? 88 : 83}" stroke="#0f172a" stroke-width="${anaMi ? 3 : 2}"/>`;
    }

    const svg = `
      <svg viewBox="0 0 400 135" class="soru-svg">
        <line x1="25" y1="75" x2="375" y2="75" stroke="#1e3a8a" stroke-width="3"/>
        ${cizgiler}
        <text x="${xBas}" y="108" text-anchor="middle" font-size="16" font-weight="900">0</text>
        <text x="${xBas + genislik}" y="108" text-anchor="middle" font-size="16" font-weight="900">1</text>
        <line x1="${hedefX}" y1="30" x2="${hedefX}" y2="60" stroke="#dc2626" stroke-width="3"/>
        <polygon points="${hedefX},65 ${Number(hedefX) - 6},53 ${Number(hedefX) + 6},53" fill="#dc2626"/>
        <text x="${hedefX}" y="23" text-anchor="middle" font-size="15" font-weight="900" fill="#dc2626">K</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `1/${payda}`, dogruMu: true },
      { deger: `${adim}/${payda}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${adim}/${payda} K noktasındaki kesrin kendisidir! Soruda bu kesrin BİRİM KESRİ (payı 1 olan tek bir parçası) soruluyor.` },
      { deger: `1/${payda + 1}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çizgi sayısını (${payda + 1}) değil, 0 ile 1 arasındaki EŞ ARALIK sayısını (${payda}) saymalısın!` },
      { deger: `1/${adim}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Paydaya K’nin kaçıncı çizgide olduğunu değil, 0 ile 1 arasının kaç eş parçaya bölündüğünü (${payda}) yazmalısın.` }
    ]);

    return {
      id: 'ikiz_t4_birim_' + Date.now(),
      temaNo: 4,
      altKonu: 'Kesirler ve Birim Kesir',
      sayfaNo: '♾️ İkiz Soru • Test 1',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Eş bölmelere ayrılmış sayı doğrusunda K oku ile gösterilen kesrin birim kesri aşağıdakilerden hangisidir?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Sayı doğrusunda 0 ile 1 arası **${payda} eş parçaya** bölünmüştür (K noktası ${adim}/${payda} kesridir).`,
        `2. Bir bütünün eş parçalarından yalnız birini gösteren kesre **birim kesir** denir: **1/${payda}**.`
      ],
      ikizUret: ikizBirimKesir
    };
  }

  // İkiz Üretici 2: Denk Kesirler (Genişletme / Sadeleştirme Modeli)
  function ikizDenkKesir() {
    const sablon = rastgeleSec([
      { pay: 3, payda: 4, sutun: 4, kat: 6 },
      { pay: 2, payda: 5, sutun: 5, kat: 5 },
      { pay: 5, payda: 6, sutun: 3, kat: 4 },
      { pay: 3, payda: 8, sutun: 4, kat: 3 },
      { pay: 4, payda: 9, sutun: 3, kat: 4 }
    ]);
    const yeniPayda = sablon.payda * sablon.kat;
    const yeniPay = sablon.pay * sablon.kat;
    const satir = Math.ceil(sablon.payda / sablon.sutun);
    const hw = Math.floor(240 / sablon.sutun);
    const hh = Math.floor(96 / satir);
    const bx = Math.floor((400 - hw * sablon.sutun) / 2);
    const by = 22;

    let kutular = '';
    for (let i = 0; i < sablon.payda; i++) {
      const r = Math.floor(i / sablon.sutun);
      const c = i % sablon.sutun;
      kutular += `<rect x="${bx + c * hw}" y="${by + r * hh}" width="${hw}" height="${hh}" fill="${i < sablon.pay ? '#8b5cf6' : '#f8fafc'}" stroke="#4c1d95" stroke-width="2.2"/>`;
    }

    const svg = `
      <svg viewBox="0 0 400 150" class="soru-svg">
        ${kutular}
        <text x="200" y="138" text-anchor="middle" font-size="13" font-weight="800" fill="#4c1d95">${sablon.payda} eş parçadan ${sablon.pay} tanesi boyalıdır</text>
      </svg>`;

    const toplamaHatasi = sablon.pay + (yeniPayda - sablon.payda);
    const boyasizGenis = (sablon.payda - sablon.pay) * sablon.kat;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${yeniPay}/${yeniPayda}`, dogruMu: true },
      { deger: `${toplamaHatasi}/${yeniPayda}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Denk kesir oluştururken pay ve paydaya aynı sayı EKLENMEZ, aynı sayıyla (${sablon.kat} ile) ÇARPILIR!` },
      { deger: `${boyasizGenis === yeniPay ? yeniPay + 2 : boyasizGenis}/${yeniPayda}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Boyalı parçaları (${sablon.pay}) değil, boyasız parçaları (${sablon.payda - sablon.pay}) genişlettin!` },
      { deger: `${yeniPay - sablon.pay}/${yeniPayda}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Payda ${sablon.kat} ile çarpıldığına göre payı da ${sablon.kat} ile çarpmalısın: ${sablon.pay} × ${sablon.kat} = ${yeniPay}.` }
    ]);

    return {
      id: 'ikiz_t4_denk_' + Date.now(),
      temaNo: 4,
      altKonu: 'Denk Kesirler',
      sayfaNo: '♾️ İkiz Soru • Test 2',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıda modellenen kesre denk olan ve paydası ${yeniPayda} olan kesir aşağıdakilerden hangisidir? (İstersen sağdaki Görsel Lab Canlı Kesir Çubuğunu da deneyebilirsin!)`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Modeldeki kesir **${sablon.pay}/${sablon.payda}**’dir.`,
        `2. Paydayı ${yeniPayda} yapmak için kesri **${sablon.kat} ile genişletiriz**: **(${sablon.pay} × ${sablon.kat}) / (${sablon.payda} × ${sablon.kat}) = ${yeniPay}/${yeniPayda}**.`
      ],
      ikizUret: ikizDenkKesir
    };
  }

  // İkiz Üretici 3: Basit, Bileşik ve Tam Sayılı Kesir Dönüşümü
  function ikizBilesikTamSayili() {
    const tam = rastgeleSec([2, 3]);
    const payda = rastgeleSec([4, 5, 6]);
    const pay = rastgeleSec([1, 2, 3]);
    const bilesikPay = tam * payda + pay;
    const toplamAdet = tam + 1;

    let sekiller = '';
    const kutuW = 72;
    const basX = Math.floor((400 - (toplamAdet * kutuW + (toplamAdet - 1) * 14)) / 2);
    for (let m = 0; m < toplamAdet; m++) {
      const x0 = basX + m * (kutuW + 14);
      const dilimW = kutuW / payda;
      for (let d = 0; d < payda; d++) {
        const doluMu = m < tam || d < pay;
        sekiller += `<rect x="${(x0 + d * dilimW).toFixed(1)}" y="34" width="${dilimW.toFixed(1)}" height="66" fill="${doluMu ? '#10b981' : '#ffffff'}" stroke="#065f46" stroke-width="2"/>`;
      }
    }

    const svg = `
      <svg viewBox="0 0 400 135" class="soru-svg">
        ${sekiller}
        <text x="200" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">Her bütün ${payda} eş parçaya ayrılmıştır</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${bilesikPay}/${payda}`, dogruMu: true },
      { deger: `${bilesikPay}/${toplamAdet * payda}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Paydaya tüm şekillerdeki toplam kutu sayısını (${toplamAdet * payda}) değil, BİR BÜTÜNÜN kaç eş parçaya bölündüğünü (${payda}) yazmalısın!` },
      { deger: `${(tam + pay) * payda - 1}/${payda}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Tam sayılı kesri bileşik kesre çevirirken (${tam} × ${payda}) + ${pay} işlemini yapmalısın!` },
      { deger: `${bilesikPay + 1}/${payda}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${tam} tam bütün (${tam} × ${payda} = ${tam * payda} parça) ve son şekilde ${pay} parça var: ${tam * payda} + ${pay} = ${bilesikPay}/${payda}.` }
    ]);

    return {
      id: 'ikiz_t4_bilesik_' + Date.now(),
      temaNo: 4,
      altKonu: 'Basit, Bileşik ve Tam Sayılı Kesir',
      sayfaNo: '♾️ İkiz Soru • Test 3',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Yukarıdaki eş bütünlerle modellenen boyalı bölgeyi ifade eden bileşik kesir aşağıdakilerden hangisidir?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. İlk **${tam} bütün** tamamen boyalı, son bütünde ise **${pay}/${payda}** boyalıdır: Tam sayılı gösterimi **${tam} tam ${pay}/${payda}** olur.`,
        `2. Bileşik kesre çevirelim: **(${tam} × ${payda} + ${pay}) / ${payda} = ${bilesikPay}/${payda}** bulunur.`
      ],
      ikizUret: ikizBilesikTamSayili
    };
  }

  // İkiz Üretici 4: Kesirlerde Karşılaştırma ve Sıralama
  function ikizKesirSiralama() {
    const senaryo = rastgeleSec([
      { pPayda: 12, k1: ['Ali', '1/2', 6], k2: ['Burak', '5/12', 5], k3: ['Can', '2/3', 8] },
      { pPayda: 18, k1: ['Ece', '1/3', 6], k2: ['Sude', '5/9', 10], k3: ['Mert', '7/18', 7] },
      { pPayda: 20, k1: ['Kaan', '3/5', 12], k2: ['Arda', '11/20', 11], k3: ['Deniz', '3/4', 15] },
      { pPayda: 24, k1: ['Zeynep', '5/8', 15], k2: ['Elif', '7/12', 14], k3: ['Kerem', '3/4', 18] }
    ]);

    const liste = [senaryo.k1, senaryo.k2, senaryo.k3];
    const sirali = liste.toSorted((a, b) => b[2] - a[2]);
    const dogruMetin = `${sirali[0][0]} > ${sirali[1][0]} > ${sirali[2][0]}`;
    const tersMetin = `${sirali[2][0]} > ${sirali[1][0]} > ${sirali[0][0]}`;
    const karisik1 = `${sirali[1][0]} > ${sirali[0][0]} > ${sirali[2][0]}`;
    const karisik2 = `${sirali[0][0]} > ${sirali[2][0]} > ${sirali[1][0]}`;

    const svg = `
      <svg viewBox="0 0 410 125" class="soru-svg">
        ${liste.map((k, idx) => `
          <rect x="${18 + idx * 128}" y="20" width="118" height="84" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
          <text x="${77 + idx * 128}" y="48" text-anchor="middle" font-size="14" font-weight="900" fill="#9a3412">🍕 ${k[0]}</text>
          <text x="${77 + idx * 128}" y="82" text-anchor="middle" font-size="20" font-weight="900" fill="#0f172a">${k[1]}</text>
        `).join('')}
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: dogruMetin, dogruMu: true },
      { deger: tersMetin, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Küçükten büyüğe sıraladın! Soruda BÜYÜKTEN KÜÇÜĞE (>) doğru sıralanışı isteniyor.` },
      { deger: karisik1, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Paydaları eşitlemeden doğrudan pay veya paydaya baktın! Üç kesrin paydasını da ${senaryo.pPayda} yaparak karşılaştır.` },
      { deger: karisik2, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Paydaları ${senaryo.pPayda}’de eşitlediğinde payı büyük olan kesir daha büyüktür!` }
    ]);

    return {
      id: 'ikiz_t4_sirala_' + Date.now(),
      temaNo: 4,
      altKonu: 'Kesirlerde Sıralama',
      sayfaNo: '♾️ İkiz Soru • Test 4–5',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Özdeş büyüklükteki üç pizzadan üç arkadaşın yediği miktarlar yukarıdaki kartlarda verilmiştir. Buna göre yedikleri pizza miktarlarının büyükten küçüğe doğru sıralanışı hangisidir?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Paydaları **${senaryo.pPayda}** olacak şekilde genişletelim: **${liste[0][0]} = ${liste[0][2]}/${senaryo.pPayda}**, **${liste[1][0]} = ${liste[1][2]}/${senaryo.pPayda}**, **${liste[2][0]} = ${liste[2][2]}/${senaryo.pPayda}**.`,
        `2. Paydalar eşitken payı büyük olan daha büyüktür: **${dogruMetin}**.`
      ],
      ikizUret: ikizKesirSiralama
    };
  }

  // İkiz Üretici 5: Kesirlerin Ondalık Gösterimi ve Sayı Doğrusu
  function ikizOndalikSayiDogrusu() {
    const tam = rastgeleSec([2, 3, 4, 6, 7]);
    const onda = rastgeleSec([2, 4, 5, 7, 8]);
    const yuzde = rastgeleSec([3, 4, 6, 7, 8]);
    const solUct = `${tam},${onda}`;
    const sagUct = `${tam},${onda + 1}`;
    const cevap = `${tam},${onda}${yuzde}`;

    const xBas = 45;
    const gen = 310;
    const adimW = gen / 10;
    const hedefX = (xBas + yuzde * adimW).toFixed(1);

    let cizgiler = '';
    for (let i = 0; i <= 10; i++) {
      const x = (xBas + i * adimW).toFixed(1);
      const ana = i === 0 || i === 10 || i === 5;
      cizgiler += `<line x1="${x}" y1="${ana ? 60 : 66}" x2="${x}" y2="${ana ? 88 : 82}" stroke="#0f172a" stroke-width="${i === 0 || i === 10 ? 3 : 1.8}"/>`;
    }

    const svg = `
      <svg viewBox="0 0 400 135" class="soru-svg">
        <line x1="25" y1="74" x2="375" y2="74" stroke="#0284c7" stroke-width="3"/>
        ${cizgiler}
        <text x="${xBas}" y="108" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">${solUct}</text>
        <text x="${xBas + gen}" y="108" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">${sagUct}</text>
        <circle cx="${hedefX}" cy="74" r="5" fill="#dc2626"/>
        <text x="${hedefX}" y="46" text-anchor="middle" font-size="18" font-weight="900" fill="#dc2626">▲</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: cevap, dogruMu: true },
      { deger: `${tam},0${onda}${yuzde}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Onda birler basamağında 0 değil ${onda} var (${solUct} = ${solUct}0 ile ${sagUct}0 arası)!` },
      { deger: `${tam},${onda + 1}${yuzde}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sayı ${sagUct}’ten büyük değil; ${solUct}0’dan sağa doğru ${yuzde} birim saymalısın (${cevap})!` },
      { deger: `${tam},${onda}${yuzde + 1}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sol uçtaki ${solUct} çizgisini 1 diye sayma, 0. adım olarak alıp aralıkları say: ${yuzde}. çizgi = ${cevap}!` }
    ]);

    return {
      id: 'ikiz_t4_ondalik_' + Date.now(),
      temaNo: 4,
      altKonu: 'Kesirlerin Ondalık Gösterimi ve Sayı Doğrusu',
      sayfaNo: '♾️ İkiz Soru • Test 6–7',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıdaki sayı doğrusunda ${solUct} ile ${sagUct} arası 10 eş parçaya ayrılmıştır. Buna göre ▲ sembolüne karşılık gelen ondalık gösterim aşağıdakilerden hangisidir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Ondalık gösterimlerin sağına sıfır ekleyerek genişletelim: **${solUct} = ${solUct}0** ve **${sagUct} = ${sagUct}0**.`,
        `2. 10 eş parçadan her biri **0,01** artışı gösterir; soldan **${yuzde}. çizgi** olduğu için **▲ = ${cevap}** bulunur.`
      ],
      ikizUret: ikizOndalikSayiDogrusu
    };
  }

  const IKIZ_HARITASI_T4P1 = {
    'Kesirler ve Birim Kesir': ikizBirimKesir,
    'Denk Kesirler': ikizDenkKesir,
    'Basit, Bileşik ve Tam Sayılı Kesir': ikizBilesikTamSayili,
    'Kesirlerde Sıralama': ikizKesirSiralama,
    'Kesirlerin Ondalık Gösterimi ve Sayı Doğrusu': ikizOndalikSayiDogrusu
  };

  /* --------------------------------------------------------------------------
   * 2. TEST 1–7 TÜM 79 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozum, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_BIRIM = 'Kesirler ve Birim Kesir';
  const KONU_DENK = 'Denk Kesirler';
  const KONU_BILESIK = 'Basit, Bileşik ve Tam Sayılı Kesir';
  const KONU_SIRALA = 'Kesirlerde Sıralama';
  const KONU_ONDALIK = 'Kesirlerin Ondalık Gösterimi ve Sayı Doğrusu';

  const GENIS_GORSEL_T4P1 = new Set(['5_1', '5_2', '5_3', '5_4']);

  const HAM_SORULAR_T4P1 = [
    // ==================== TEST 1 (12 SORU | s. 170–171) ====================
    [1, 1, 170, KONU_BIRIM, 'C', ['8/1', '1', '1/8', '1/5'],
      '**5/8** kesri bir bütünün 8 eş parçasından 5’ini gösterir (`5 tane 1/8`). Dolayısıyla bu kesri oluşturan birim kesir **1/8 (C)**’dir.',
      'Bir kesrin birim kesrinde pay her zaman 1, payda ise kesrin kendi paydası (8) olur!'],
    [1, 2, 170, KONU_BIRIM, 'B', ['1/8', '1/9', '1/10', '4/9'],
      'Sayı doğrusunda 0 ile 1 arası **9 eş bölmeye** ayrılmıştır (`A = 4/9`). Birim kesir eş bölmelerden bir tanesini gösterdiği için **1/9 (B)** olur.',
      'Çizgileri değil, 0 ile 1 arasındaki EŞ ARALIKLARI say (9 aralık var) ve birim kesir dediği için paya 1 yaz!'],
    [1, 3, 170, KONU_BIRIM, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '**1/7** birim kesri 0 ile 1 arasının **7 eş parçaya** bölünüp 0’dan sonraki **ilk (1.) çizginin** işaretlenmesiyle gösterilir (**B**).',
      'Birim kesirler 0 ile 1 arasındadır; 0-1 aralığının 7 eş bölmeye ayrıldığı şıkkı seçmelisin!'],
    [1, 4, 170, KONU_BIRIM, 'C', ['1/5 > 1/4', '1/8 > 1/7', '1/9 > 1/10', '1/11 > 1/9'],
      'Birim kesirlerde **paydası küçük olan kesir daha büyüktür** (bir pasta daha az dilime bölünürse 1 dilimi daha büyük olur): **1/9 > 1/10 (C)** doğrudur.',
      'Birim kesirleri pasta dilimi gibi düşün: 9’a bölünen pastanın 1 dilimi, 10’a bölünenden daha büyüktür!'],
    [1, 5, 170, KONU_BIRIM, 'B', ['12', '13', '14', '15'],
      '`1/10 < 1/A < 1/3` sıralamasında birim kesir kuralına göre `A` sayısı 3 ile 10 arasında olmalıdır (`4, 5, 6, 7, 8, 9`). En büyük (**9**) + en küçük (**4**) = **13 (B)**.',
      'A yerine 3 veya 10 yazamazsın; aradaki en küçük doğal sayı 4, en büyük doğal sayı 9’dur: 4 + 9 = 13!'],
    [1, 6, 170, KONU_BIRIM, 'D', ['1/12', '1/11', '1/10', '1/8'],
      '`★ < 1/9` olması için birim kesrin paydası **9’dan büyük** olmalıdır (`10, 11, 12` olur). **1/8** kesri `1/9`’dan büyüktür, yazılamaz (**D**).',
      'Paydası küçüldükçe birim kesir büyür! 1/8 kesri 1/9’dan küçük değil, daha büyüktür.'],
    [1, 7, 171, KONU_BIRIM, 'D', ['11/9', '13/9', '15/9', '9/15'],
      '`1/9` birim kesirleri yan yana eklenerek paydası **9** olan kesirler (`11/9, 13/9, 15/9`) oluşturulur. Paydası 15 olan **9/15 (D)** kesrinin birim kesri `1/15` (sadeleşirse `1/5`) olduğundan elde edilemez.',
      'Pay ile paydayı karıştırma: 1/9 birim kesriyle paydası 9 olan kesirler üretilir, payı 9 olan 9/15 üretilmez!'],
    [1, 8, 171, KONU_BIRIM, 'A', ['5/25', '4/24', '2/12', '1/6'],
      '0 ile 1 arası **6 eş parçaya** bölündüğü için **B = 1/6**’dır. `4/24 = 1/6` ve `2/12 = 1/6` denk oldukları için `1/6`’ya eşittir; ancak **5/25 = 1/5 (A)** olduğu için `1/6` birim kesriyle tam elde edilemez.',
      'Şıkları sadeleştir: 4/24 = 1/6 ve 2/12 = 1/6 iken 5/25 = 1/5’tir!'],
    [1, 9, 171, KONU_BIRIM, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '`5/7` kesrinin birim kesri **1/7**’dir. Sayı doğrusunda 0 ile 1 arası 7 eş parçaya bölünüp 0’dan sonraki **1. nokta (1/7)** işaretlenmelidir (**C**).',
      'Soruda 5/7’nin kendisi değil, BİRİM KESRİ olan 1/7’nin sayı doğrusundaki yeri isteniyor!'],
    [1, 10, 171, KONU_BIRIM, 'B', ['1/3', '1/4', '1/5', '1/6'],
      '`5 tam 3/4` kesrinde her bir bütün **4 eş parçaya** bölündüğü için (`5 tam 3/4 = 23/4`) bu kesrin birim kesri **1/4 (B)**’tür.',
      'Tam sayılı kesirlerde birim kesri bulmak için tam kısma (5) değil, paydaya (4) bakılır: 1/4!'],
    [1, 11, 171, KONU_BIRIM, 'D', ['Kırmızı - Mavi - Yeşil', 'Mavi - Yeşil - Kırmızı', 'Yeşil - Mavi - Kırmızı', 'Yeşil - Kırmızı - Mavi'],
      'Mumların boyları: **Yeşil = `1/9 m`**, **Kırmızı = `1/5 m`**, **Mavi = `1/2 m`**. Boyu en kısa olan mum en kısa sürede erir: `1/9 < 1/5 < 1/2` olduğundan **Yeşil - Kırmızı - Mavi (D)**.',
      'Erime hızları eşit olduğu için en kısa mum (1/9 m olan Yeşil) en çabuk, en uzun mum (1/2 m olan Mavi) en geç biter!'],
    [1, 12, 171, KONU_BIRIM, 'C', ['1', '1/3', '1/4', '1/7'],
      'Ardışık doğal sayılar (10-11 ve 11-12) arası **4 eş parçaya** ayrılmıştır. A noktasından (`11 tam 3/4`) sola 10 birim gidildiğinde `9 tam 1/4` (`37/4`) noktasına gelinir; payda **4** olduğu için birim kesri **1/4 (C)**’tür.',
      'Her tam sayı aralığı 4 eş bölmeye ayrıldığı için durduğu kesrin paydası 4, birim kesri 1/4 olur!'],

    // ==================== TEST 2 (12 SORU | s. 174–175) ====================
    [2, 1, 174, KONU_DENK, 'D', ['1', '2', '3', '4'],
      '`32/40` kesrinin pay ve paydasını **8 ile sadeleştirirsek** `(32 ÷ 8) / (40 ÷ 8) =` **`4/5`** elde edilir. `a/5 = 4/5` olduğundan **a = 4 (D)**.',
      'Payda 40’tan 5’e 8’e bölünerek küçüldüğü için paydaki 32’yi de 8’e bölmelisin: 32 ÷ 8 = 4!'],
    [2, 2, 174, KONU_DENK, 'D', ['2/3', '2/5', '3/4', '4/5'],
      '`24/30` kesrinin pay ve paydası en büyük ortak bölenleri olan **6 ile sadeleştirildiğinde** `24÷6 / 30÷6 =` **`4/5` (D)** bulunur.',
      'Hem 24 hem 30 sayısı 6’ya tam bölünür: 24 ÷ 6 = 4 ve 30 ÷ 6 = 5 ➔ 4/5!'],
    [2, 3, 174, KONU_DENK, 'B', ['9/15', '7/10', '12/20', '15/25'],
      '`3/5` kesri 2 ile genişletildiğinde **`6/10`** olur; **7/10 (B)** denk kesir olamaz (`9/15` ×3, `12/20` ×4, `15/25` ×5 ile denktir).',
      'Payda 5’ten 10’a 2 katına çıkarken pay da 3×2 = 6 olmalıydı; 7/10 denk değildir!'],
    [2, 4, 174, KONU_DENK, 'A', ['3', '6', '8', '9'],
      '`45/27` kesrini **9 ile sadeleştirelim**: `(45÷9) / (27÷9) =` **`5/3`**. Paydalar eşit (`3`) olduğuna göre `□ + 2 = 5 ➔` **□ = 3 (A)**.',
      '5 tamamlanmış payın değeridir; payda "□ + 2" yazdığı için 5 − 2 = 3 bulmalısın!'],
    [2, 5, 174, KONU_DENK, 'A', ['5/9', '8/18', '12/27', '20/45'],
      'Şekilde **9 eş parçadan 4’ü** boyalıdır (**`4/9`**). `8/18` (×2), `12/27` (×3) ve `20/45` (×5) bu kesre denktir; **5/9 (A)** boyasız kısmı gösterir, denk değildir.',
      'Taralı (boyalı) sütunları say: 4 boyalı, 5 boyasız var! Kesir 5/9 değil 4/9’dur.'],
    [2, 6, 174, KONU_DENK, 'C', ['18', '20', '25', '30'],
      'Ortadaki `12/16` kesrini **4 ile sadeleştirirsek `3/4`** olur. `3/▲ = 3/4 ➔` **▲ = 4**. `3/4` kesrini **7 ile genişletirsek `21/28`** olur ➔ **■ = 21**. Toplamları: **4 + 21 = 25 (C)**.',
      'İpucu: 16’dan 28’e doğrudan tam kat yok! Önce 12/16’yı en sade hali olan 3/4’e çevir, sonra 7 ile genişletip ■ = 21 bul!'],
    [2, 7, 174, KONU_DENK, 'B', ['5/7 ile 10/12', '3/8 ile 9/24', '3/8 ile 10/12', '5/7 ile 9/24'],
      '**3/8** kesri **3 ile genişletildiğinde** `(3×3) / (8×3) =` **9/24** elde edilir; bu iki kesir birbirine denktir (**B**).',
      '5/7’nin 2 katı 10/14 eder (10/12 değil); 3/8’in 3 katı ise tam 9/24 yapar!'],
    [2, 8, 175, KONU_DENK, 'B', ['25', '36', '46', '52'],
      '1. denk kesirde pay 3 katına çıkmış (`5×3=15`), payda da 3 katına çıkar: **▲ = 8 × 3 = 24**. 2. denk kesirde payda 4 katına çıkmış (`7×4=28`), pay da 4 katına çıkar: **★ = 3 × 4 = 12**. Toplam: **24 + 12 = 36 (B)**.',
      'Birinci kesir 3 ile, ikinci kesir 4 ile genişletilmiş: 24 + 12 = 36!'],
    [2, 9, 175, KONU_DENK, 'A', ['40/35', '13/12', '35/40', '20/30'],
      '`6/11` kesrinden `30/55` elde etmek için pay ve payda **5 ile çarpılmıştır (5 ile genişletme)**. `8/7` kesri de 5 ile genişletilirse `(8×5) / (7×5) =` **`40/35` (A)** olur.',
      'Pay ve paydanın yerini ters çevirme (35/40 değil): 8×5 = 40 üstte (payda), 7×5 = 35 altta (paydada) kalır!'],
    [2, 10, 175, KONU_DENK, 'B', ['2', '3', '4', '5'],
      '1. Şekil **2/4** (yarım), 2. Şekil ise **1/8**’dir. `2/4` kesrini 2 ile genişletirsek **`4/8`** olur. 2. şekilde zaten 1 dilim boyalı olduğuna göre **4 − 1 = 3 dilim daha (B)** boyanmalıdır.',
      '4 dilim toplam boyalı olması gereken sayıdır; 1 dilim zaten boyalı olduğu için 4 − 1 = 3 dilim daha boyanır!'],
    [2, 11, 175, KONU_DENK, 'B', ['10/15 ile 18/30', '10/15 ile 18/24', '15/10 ile 24/18', '15/10 ile 30/18'],
      'Kural: Kesir, dışındaki **çokgenin kenar sayısı ile genişletiliyor!** (Beşgende ×5, Karede ×4). Buna göre **beşgen** içindeki `2/3` (×5) = **`10/15`**, **altıgen** içindeki `3/4` (×6) = **`18/24`** olur (**B**).',
      'İkinci şekil sekizgen değil ALTIGENDİR (6 kenarlı): 3/4 kesrini 6 ile genişlettiğinde 18/24 bulunur!'],
    [2, 12, 175, KONU_DENK, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Üstteki dairede **8 eş dilimden 2’si** boyalıdır (`2/8 =` **`1/4`** çeyrek). B, C ve D şıklarındaki modeller bütünün `1/4`’ünü (çeyreğini) gösterirken **A şıkkındaki** model `1/4`’e denk değildir.',
      'Üstteki model sadeleştiğinde 2/8 = 1/4 (çeyrek) eder; dörtte biri boyalı olmayan tek model A şıkkıdır!'],

    // ==================== TEST 3 (13 SORU | s. 178–179) ====================
    [3, 1, 178, KONU_BILESIK, 'C', ['4/3', '11/2', '6/7', '3/2'],
      'Payı paydasından **küçük** olan kesirlere basit kesir denir. `6 < 7` olduğundan **6/7 (C)** basit kesirdir (diğerleri bileşik kesirdir).',
      'Üstteki sayı (pay) alttaki sayıdan (paydadan) küçükse basit kesirdir: 6/7!'],
    [3, 2, 178, KONU_BILESIK, 'A', ['1 tam 3/4', '3/4', '4/3', '8/7'],
      'Bir sayma sayısı ve bir basit kesirden oluşan **1 tam 3/4 (A)** tam sayılı kesirdir.',
      'Önünde tam kısmı bulunan 1 tam 3/4 tam sayılı kesirdir!'],
    [3, 3, 178, KONU_BILESIK, 'B', ['3 tam 5/7', '5 tam 3/7', '7 tam 3/5', '5 tam 7/3'],
      'Payda değişmez (**7**), paydayla çarpılan sayı tam kısımdır (**5**), eklenen sayı ise paydır (**3**): **5 tam 3/7 (B)**.',
      'Paydada 7 yazdığı için kesrin paydası mutlaka 7 kalmalıdır: (5 × 7 + 3) / 7 = 5 tam 3/7!'],
    [3, 4, 178, KONU_BILESIK, 'D', ['3 tam 3/4', '2 tam 1/4', '1 tam 1/4', '13/4'],
      'Modelde **3 tam bütün** ve son bütünde **1/4** boyalıdır (`3 tam 1/4`). Bileşik kesre çevrilirse `(3 × 4 + 1) / 4 =` **`13/4` (D)** olur.',
      'Her kutuda 4 eş parça var; boyalı küçük kareleri sayarsan 4 + 4 + 4 + 1 = 13 parça, yani 13/4 eder!'],
    [3, 5, 178, KONU_BILESIK, 'D', ['9 tam 4/7', '7 tam 4/9', '4 tam 9/7', '4 tam 7/9'],
      '**43 ÷ 9**: Bölüm **4** (tam kısım), kalan **7** (pay), payda ise değişmez (**9**) ➔ **4 tam 7/9 (D)** (`4×9 + 7 = 43`).',
      'Bölme işleminden sonra payda (9) asla değişmez! Bölüm 4 tam kısma, kalan 7 paya yazılır: 4 tam 7/9.'],
    [3, 6, 178, KONU_BILESIK, 'D', ['13', '17', '19', '20'],
      '`a + b` toplamının **en az** olması için önce kesir sadeleştirilir! `5 tam 6/9` kesrinde `6/9`’u 3 ile sadeleştirirsek **`5 tam 2/3`** olur. Bileşik kesre çevirelim: `(5×3 + 2) / 3 =` **`17/3`**. Buradan `a + b` en az **17 + 3 = 20 (D)** bulunur.',
      'Sadeleştirmeden 51/9 bulursan toplam 60 çıkar; "en az" dediği için 51/9’u 3 ile sadeleştirip 17/3 yapmalısın: 17 + 3 = 20!'],
    [3, 7, 178, KONU_BILESIK, 'C', ['5', '6', '7', '8'],
      'Kesrin **bileşik kesir** olması için pay, paydaya **eşit veya büyük** olmalıdır (`17 ≥ □ + 10`). Payda en fazla **17** olabileceğinden (`17/17` de bileşik kesirdir!) `□ + 10 = 17 ➔` **□ en fazla 7 (C)** olur.',
      'Çok dikkat: Payı paydasına EŞİT olan 17/17 kesri de bileşik kesirdir! Bu yüzden □ yerine 6 değil en fazla 7 yazılabilir.'],
    [3, 8, 179, KONU_BILESIK, 'D', ['3', '4', '7', '8'],
      '`(▲ + 5) / 13` kesrinin bileşik kesir olması için pay en az **13** olmalıdır (`13/13` bileşik kesirdir): `▲ + 5 = 13 ➔` **▲ en az 8 (D)**.',
      'Payın paydaya eşit olduğu 13/13 durumu en küçük bileşik kesirdir: 13 − 5 = 8!'],
    [3, 9, 179, KONU_BILESIK, 'C', ['İşlem doğrudur', '7 ile 8 yer değiştirmeli', 'Toplama ile çarpma yer değiştirmeli', '6 ile 7 yer değiştirmeli'],
      '`6 tam 7/8` bileşik kesre çevrilirken tam kısımla payda **çarpılıp** pay **toplanmalıdır**: `((6 × 8) + 7) / 8`. Öğrenci `+` ile `×`’nın yerini ters yazdığı için **Toplama ile çarpma işlemleri yer değiştirmelidir (C)**.',
      'Doğru formül (Tam × Payda) + Pay şeklindedir; öğrenci önce toplayıp sonra çarpmış!'],
    [3, 10, 179, KONU_BILESIK, 'A', ['20', '18', '15', '12'],
      '**59 ÷ 6**: Bölüm **9** (`a = 9`), kalan **5** (`b = 5`), payda **6** (`c = 6`) ➔ `9 tam 5/6`. Toplamları: **9 + 5 + 6 = 20 (A)**.',
      '6 × 9 = 54 ve kalan 5 olduğu için 59/6 = 9 tam 5/6 olur: 9 + 5 + 6 = 20!'],
    [3, 11, 179, KONU_BILESIK, 'B', ['5/3', '3/5', '2/3', '3/4'],
      '1. işlemde `▲ tam 3/8 = 43/8` ➔ `(43 − 3) ÷ 8 =` **▲ = 5**. 2. işlemde `63 ÷ 4` ➔ `15 × 4 = 60`, kalan **■ = 3**. Öğrenci **`■ / ▲`** kesrini istediği için cevap **3/5 (B)** olur.',
      'Üstte kare (■ = 3), altta üçgen (▲ = 5) sembolü sorulduğu için 5/3 değil 3/5 seçilmelidir!'],
    [3, 12, 179, KONU_BILESIK, 'C', ['15', '12', '9', '8'],
      'Balonlardaki kesirlerin tam kısımları: `17 ÷ 4 ➔` **4 tam**, `13 ÷ 5 ➔` **2 tam**, `10 ÷ 3 ➔` **3 tam**. Alınan toplam balon sayısı: **4 + 2 + 3 = 9 (C)**.',
      'Her bileşik kesrin payını paydasına bölüp yalnızca bölümleri (tam kısımları: 4, 2 ve 3) topla!'],
    [3, 13, 179, KONU_BILESIK, 'D', ['6 tam 1/2', '4 tam 2/3', '17/2', '11/3'],
      'Eşleşen kartlar: `8 tam 1/2 =` **`17/2`**, `6 tam 1/2 =` **`13/2`**, `4 tam 2/3 =` **`14/3`**. Eşiti olmayan **11/3 (D)** kartı boyanmadan açıkta kalır.',
      'Tam sayılı kesirleri bileşik kesre çevir: 8×2+1 = 17/2, 6×2+1 = 13/2, 4×3+2 = 14/3 eşleşir; 11/3 tek kalır!'],

    // ==================== TEST 4 (11 SORU | s. 182–183) ====================
    [4, 1, 182, KONU_SIRALA, 'D', ['1/40', '1/30', '1/20', '1/10'],
      'Payları eşit (birim) kesirlerde **paydası en küçük olan** kesir en büyüktür: **1/10 (D)**.',
      'Bir bütünü 40 yerine 10 parçaya bölersen her parça çok daha büyük olur: en büyük 1/10!'],
    [4, 2, 182, KONU_SIRALA, 'A', ['100/97', '100/98', '100/99', '100/100'],
      'Dört kesrin de **payı eşittir (`100`)**. Payları eşit kesirlerde **paydası en küçük olan** en büyüktür: **100/97 (A)**.',
      '100 sayısını daha küçük bir sayıya (97’ye) böldüğünde bölüm daha büyük çıkar!'],
    [4, 3, 182, KONU_SIRALA, 'D', ['1/9', '1/19', '1/29', '1/39'],
      'Sayı doğrusunda **sıfıra daha yakın** olmak, **en küçük** pozitif kesir olmak demektir. Paydası en büyük olan **1/39 (D)** en küçüktür ve 0’a en yakındır.',
      'Payda büyüdükçe dilim küçülür ve sayı doğrusunda 0 noktasına yaklaşır (1/39)!'],
    [4, 4, 182, KONU_SIRALA, 'C', ['11/10', '35/5', '29/9', '16/3'],
      'Tam sayılı kesre çevirelim: `17/7 =` **`2 tam 3/7`** ve `13/3 =` **`4 tam 1/3`**. Şıklardan **29/9 = `3 tam 2/9` (C)** tam kısmı 3 olduğu için kesinlikle `2 tam 3/7` ile `4 tam 1/3` arasındadır! (A=`1 tam 1/10`, B=`7`, D=`5 tam 1/3` aralık dışıdır).',
      'Payda eşitlemekle uğraşma, tam sayılı kesre çevir! 2 tam 3/7 ile 4 tam 1/3 arasındaki 3 tamlı tek şık 29/9 = 3 tam 2/9’dur.'],
    [4, 5, 182, KONU_SIRALA, 'B', ['10', '11', '12', '13'],
      'Paydalar eşit (`18`) olduğundan `13 < ● < 25` olur. `14`’ten `24`’e kadar doğal sayı adedi: **24 − 14 + 1 = 11 tane (B)**.',
      '25 − 13 = 12 tuzağına düşme! 13 ve 25 dahil olmadığı için 14’ten 24’e kadar 11 sayı vardır.'],
    [4, 6, 182, KONU_SIRALA, 'C', ['9', '27', '28', '35'],
      'Paydaları **15**’te eşitleyelim: `2/3 = 10/15` ve `6/5 = 18/15`. Sıralama `10/15 < ★/15 < 18/15` olduğundan ★ en küçük **11**, en büyük **17** alır. Toplamları: **11 + 17 = 28 (C)**.',
      '2/3’ü 5 ile genişlet (10/15), 6/5’i 3 ile genişlet (18/15). 10 ile 18 arasındaki en küçük (11) ve en büyük (17) sayıyı topla!'],
    [4, 7, 183, KONU_SIRALA, 'D', ['5/5 ile 3/5', '7/5 ile 9/5', '9/5 ile 5/5', '3/5 ile 9/5'],
      'Sayı doğrusunda birbirine **en uzak** iki nokta **en küçük** kesir ile **en büyük** kesirdir: En küçük **3/5** ile en büyük **9/5 (D)**.',
      'Paydalar eşit olduğuna göre en küçük (3/5) ile en büyüğü (9/5) seçmelisin!'],
    [4, 8, 183, KONU_SIRALA, 'C', ['Mavi, Sarı, Kırmızı', 'Sarı, Kırmızı, Mavi', 'Kırmızı, Sarı, Mavi', 'Sarı, Mavi, Kırmızı'],
      'Tam sayılıya çevirelim: **Mavi** `34/9 =` **`3 tam 7/9 cm`**, **Kırmızı** `40/4 =` **`10 cm`**, **Sarı** `23/5 =` **`4 tam 3/5 cm`**. Uzundan kısaya: `10 > 4 tam 3/5 > 3 tam 7/9` ➔ **Kırmızı, Sarı, Mavi (C)**.',
      'Her kesri tam sayılı kesre çevirdiğinde tam kısımları 10 cm (Kırmızı), 4 tam (Sarı) ve 3 tam (Mavi) olarak hemen sıralanır!'],
    [4, 9, 183, KONU_SIRALA, 'A', ['EMİR', 'İREM', 'MİRE', 'ERİM'],
      'Tam sayılıya çevirelim: **E** = `40/7 =` **`5 tam 5/7`**, **M** = `38/7 =` **`5 tam 3/7`**, **İ** = `24/5 =` **`4 tam 4/5`**, **R** = `22/5 =` **`4 tam 2/5`**. Büyükten küçüğe: `E > M > İ > R` ➔ **EMİR (A)**.',
      'Paydası 7 olanlar 5 tamlı (40/7 > 38/7), paydası 5 olanlar 4 tamlıdır (24/5 > 22/5) ➔ EMİR!'],
    [4, 10, 183, KONU_SIRALA, 'C', ['Taha', 'Melih', 'Musa', 'İsmet'],
      'Eşit tepsilerden birer dilim yenildiğinde kesirler `1/6, 1/10, 1/15, 1/20` olur. En az dilime bölünen tepsideki dilim en büyüktür: `1/6` ile **Musa (C)**.',
      '6 dilime bölünen pizzanın 1 dilimi (1/6), 20 dilime bölünenin incecik diliminden (1/20) çok daha büyüktür!'],
    [4, 11, 183, KONU_SIRALA, 'B', ['Ali > Yusuf > Efe', 'Yusuf > Ali > Efe', 'Yusuf > Efe > Ali', 'Ali > Efe > Yusuf'],
      'I. pizza 8 dilim (**Ali = `3/8`**), II. pizza 4 dilim (**Yusuf = `2/4`**), III. pizza 6 dilim (**Efe = `2/6`**). Paydaları **24**’te eşitleyelim: Yusuf `12/24`, Ali `9/24`, Efe `8/24`. Büyükten küçüğe: **Yusuf > Ali > Efe (B)**.',
      'Yusuf 4 dilimlik pizzanın 2 dilimini (tam yarısını = 12/24) yemiş; Ali yarısından az (3/8 = 9/24), Efe ise üçte bir (2/6 = 8/24) yemiştir!'],

    // ==================== TEST 5 (7 SORU | s. 184–185) ====================
    [5, 1, 184, KONU_SIRALA, 'A', ['0', '2', '4', '6'],
      '**1 ile 2 arasında** (tam kısmı 1) olanlar **K kutusuna**: `3/2` (`1 tam 1/2`), `45/27` (`1 tam 18/27`), `99/90` (`1 tam 9/90`), `7/4` (`1 tam 3/4`) ➔ **4 kart**. Diğerleri (`14/3`, `1/3`, `36/7`, `3/4`) **L kutusuna** ➔ **4 kart**. Farkları: **4 − 4 = 0 (A)**.',
      '1 ile 2 arasında olmak demek, payı paydasından büyük ama paydasının 2 katından küçük olmak demektir (4 kart K’da, 4 kart L’de ➔ fark 0)!'],
    [5, 2, 184, KONU_BILESIK, 'C', ['5/4', '7/4', '9/4', '9/2'],
      'Modelde her biri 4 eş parçaya bölünmüş şekillerden **2 tam bütün** ve **1/4** parça boyalıdır: `2 tam 1/4 = (2×4 + 1) / 4 =` **`9/4` (C)**.',
      'Bir bütün 4 eş üçgene bölündüğü için payda 4, toplam taralı üçgen sayısı 4 + 4 + 1 = 9’dur (9/4)!'],
    [5, 3, 184, KONU_SIRALA, 'D', ['1/4', '1/3', '5/12', '7/12'],
      '1. şişe 3 bölmeden 2’si dolu (**`2/3`**), 3. şişe yarısına kadar dolu (**`1/2`**). Paydaları **12** yaparsak `1/2 = 6/12` ile `2/3 = 8/12` arasında olan kesir **7/12 (D)** olur.',
      '3. şişe 1/2 (6/12), 1. şişe 2/3 (8/12) doludur; ikisinin tam ortasındaki şık 7/12’dir!'],
    [5, 4, 185, KONU_DENK, 'D', ['2', '3', '4', '5'],
      'Tam kâğıt **6 satır × 10 sütun = 60 birim karedir**. `4/15`’i `60` paydasına genişletirsek (×4) **`16/60`** olur; yani toplam **16 turuncu kare** vardı. Kalan parçada **11 turuncu kare** göründüğüne göre yırtılan kısımda **16 − 11 = 5 (D)** turuncu kare vardır.',
      'Üst kenarda 10, sol kenarda 6 kare var (tamamı 60 kare)! 4/15 = 16/60 olduğundan 16 turuncudan görünen 11 turuncuyu çıkar (5)!'],
    [5, 5, 185, KONU_SIRALA, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Tabloya göre daire sembolü **`>` (büyüktür)** demektir. B şıkkında **`1 > 7/6`** ifade edilmiştir; oysa `7/6 = 1 tam 1/6` bileşik kesri 1’den büyüktür (**B yanlış**).',
      '7/6 kesrinin payı paydasından büyük olduğu için 1 tamdan büyüktür; 1 > 7/6 yanlıştır!'],
    [5, 6, 185, KONU_SIRALA, 'C', ['1', '2', '3', '4'],
      'Paydaları **12**’de eşitleyelim: `1/6 = 2/12` ve `1/2 = 6/12`. `2/12 < □/12 < 6/12` sıralamasında □ yerine **3, 4, 5** olmak üzere **3 farklı doğal sayı (C)** yazılır.',
      '1/6’yı 2 ile (2/12), 1/2’yi 6 ile (6/12) genişlet; 2 ile 6 arasında 3, 4 ve 5 (3 tane sayı) vardır!'],
    [5, 7, 185, KONU_SIRALA, 'A', ['1/6 - 1/3 - 1/2', '1/2 - 1/3 - 1/6', '1/3 - 1/6 - 1/2', '1/3 - 1/2 - 1/6'],
      'A-O-B çap olduğu için alttaki **Mavi bölge yarım dairedir (`1/2`)**. Üst yarım dairede **Yeşil (`1/3`)** bölge **Turuncu (`1/6`)** bölgenin 2 katıdır (`1/6 + 1/3 + 1/2 = 1` tam). Sırasıyla **1/6, 1/3, 1/2 (A)**.',
      'Mavi kısım tam yarım daire olduğu için Mavi sütunu 1/2 olmalı; Turuncu dar dilim 1/6, geniş Yeşil dilim 1/3’tür!'],

    // ==================== TEST 6 (12 SORU | s. 188–189) ====================
    [6, 1, 188, KONU_ONDALIK, 'C', ['8', '7', '6', '0'],
      '`56,708` sayısında virgülden önceki `56` **tam kısım**, virgülden sonraki `708` ise **kesir (ondalık) kısmıdır**. **6 rakamı (C)** tam kısımdadır, kesir kısmında bulunmaz.',
      'Virgülden solu tam kısım (56), virgülden sağı kesir kısmıdır (708)!'],
    [6, 2, 188, KONU_ONDALIK, 'D', ['53,057', '53,570', '503,057', '53,507'],
      '"Elli üç tam" virgülden önce **`53,`**, "binde beş yüz yedi" virgülden sonra 3 basamaklı **`507`** olarak yazılır: **`53,507` (D)**.',
      '"Beş yüz yedi" 507 demektir; 057 binde elli yedi, 570 ise binde beş yüz yetmiş okunur!'],
    [6, 3, 188, KONU_ONDALIK, 'B', ['5', '3', '2', '1'],
      'Daire **8 eş dilime** bölünmüş ve **1 dilimi** boyanmıştır (`1/8`). Paydayı 1000 yapmak için **125 ile genişletiriz**: `125/1000 =` **`0,125`**. Kullanılan rakamlar `0, 1, 2, 5` olup **3 (B)** kullanılmaz.',
      'Altın dönüşüm kuralı: Paydası 8 olan kesirler 125 ile genişletilir (8 × 125 = 1000) ➔ 1/8 = 0,125!'],
    [6, 4, 188, KONU_ONDALIK, 'B', ['7,6', '0,76', '0,706', '7,06'],
      '`57/75` kesrini önce **3 ile sadeleştirelim**: `(57÷3) / (75÷3) =` **`19/25`**. Şimdi paydayı 100 yapmak için **4 ile genişletelim**: `76/100 =` **`0,76` (B)**.',
      '75 doğrudan 100 olmaz! Önce 3 ile sadeleştirip paydayı 25 yap (19/25), sonra 4 ile çarpıp 76/100 = 0,76 bul!'],
    [6, 5, 188, KONU_ONDALIK, 'A', ['5,15', '51,5', '0,515', '5,015'],
      '`5 tam 3/20` kesrini **5 ile genişletirsek** `5 tam 15/100` olur; ondalık gösterimi **`5,15` (A)**’tir.',
      '20 × 5 = 100 ve 3 × 5 = 15 olduğundan virgülden sonra iki basamaklı 15 yazılır: 5,15!'],
    [6, 6, 188, KONU_ONDALIK, 'B', ['3,5', '0,35', '3,05', '0,53'],
      '100 eş kareden oluşan yüzlük kartta **35 kare** boyalıdır (`35/100`). Tam bütün olmadığı için **`0,35` (B)** olarak yazılır.',
      'Tek bir yüzlük tablonun içindeyiz (tam kısım 0!); 100 parçadan 35’i boyalı olduğu için 0,35 olur.'],
    [6, 7, 189, KONU_ONDALIK, 'D', ['0,7', '0,700', '0,007', '0,07'],
      '`49/700` kesrini **7 ile sadeleştirirsek** `(49÷7) / (700÷7) =` **`7/100`** olur. Payda 100 olduğu için virgülden sonra **iki basamak** bulunmalıdır: **`0,07` (D)**.',
      '7/100 "sıfır tam yüzde yedi" demektir; 0,7 yazarsan onda yedi (70/100) olur! Yüzde yedi 0,07 yazılır.'],
    [6, 8, 189, KONU_ONDALIK, 'D', ['2,8', '2,12', '2,20', '2,40'],
      'Modelde **2 tam bütün** ve üçüncü bütünün **10 eş parçasından 4’ü** boyalıdır: `2 tam 4/10 = 2,4`. Ondalık kısmın sağına eklenen sıfır değeri değiştirmez: **`2,40` (D)**.',
      '2,4 ile 2,40 birbirine eşittir (2 tam 40/100 = 2,40)!'],
    [6, 9, 189, KONU_ONDALIK, 'C', ['Yedi tam onda beş', 'Yetmiş tam yüzde beş', 'Yedi tam yüzde beş', 'Yedi tam binde beş'],
      '`7 tam 1/20` kesrini **5 ile genişletirsek** `7 tam 5/100 =` **`7,05`** elde edilir. Okunuşu: **"Yedi tam yüzde beş" (C)**.',
      'Payda 20×5 = 100 olduğu için onda beş değil, YÜZDE BEŞ (7,05) olarak okunur!'],
    [6, 10, 189, KONU_ONDALIK, 'A', ['1,4', '0,14', '14,0', '1,04'],
      '`7/5` bileşik kesrini **2 ile genişletirsek** `14/10 = 1 tam 4/10 =` **`1,4` (A)** bulunur.',
      'Payda 10 olduğunda virgülden sonra yalnızca 1 basamak yer alır: 14/10 = 1,4!'],
    [6, 11, 189, KONU_ONDALIK, 'D', ['5 tam 9/10', '5 tam 90/100', '59/100', '5 tam 9/100'],
      '`5,09` sayısı "beş tam yüzde dokuz" diye okunur; virgülden sonra 2 basamak olduğu için payda **100**, pay **9**’dur: **5 tam 9/100 (D)**.',
      'Virgülden sonra iki basamak (09) olduğu için payda 10 değil 100, pay ise 90 değil 9 olmalıdır!'],
    [6, 12, 189, KONU_ONDALIK, 'A', ['0,25', '0,40', '0,75', '0,90'],
      '4×4 birim kareli zeminde toplam **16 eş kareden 4 tanesi** boyalıdır: `4/16`. Önce 4 ile sadeleştirelim (`1/4`), sonra **25 ile genişletelim**: `25/100 =` **`0,25` (A)**.',
      '16 kareden 4’ü boyalıdır: 4/16 sadeleşince 1/4 (çeyrek) yani 25/100 = 0,25 eder!'],

    // ==================== TEST 7 (12 SORU | s. 192–193) ====================
    [7, 1, 192, KONU_ONDALIK, 'A', ['0,7', '0,6', '0,3', '0,1'],
      '0 ile 1 arası **10 eş bölmeye** ayrılmıştır. 0’dan sağa doğru sayıldığında **A** noktası **7. çizgide** olduğu için **0,7 (A)**’dir.',
      '1’den geriye değil, soldaki 0’dan sağa doğru saymalısın: 7. bölme = 0,7!'],
    [7, 2, 192, KONU_ONDALIK, 'C', ['0,3', '4,03', '4,3', '4,7'],
      '**4 ile 5** arası **10 eş bölmeye** ayrılmıştır (her bölme `0,1`’dir). 4’ten sonra **3. çizgi** olduğu için **B = 4,3 (C)** bulunur.',
      'Sayı 0 ile 1 arasında değil, 4 ile 5 arasındadır ve 10 parçaya bölündüğü için 4,03 değil 4,3’tür!'],
    [7, 3, 192, KONU_ONDALIK, 'D', ['4,03 ile 5,1', '2,9 ile 0,07', '4,03 ile 2,9', '5,1 ile 0,07'],
      'Sayı doğrusunda birbirine en uzak iki sayı **en büyük** ile **en küçük** sayıdır: En büyük **`5,1`** ile en küçük **`0,07` (D)**.',
      'Tam kısımlara bakarak en büyüğü (5,1) ve en küçüğü (0,07) kolayca seçebilirsin!'],
    [7, 4, 192, KONU_ONDALIK, 'C', ['14', '20', '21', '27'],
      '`7,68 > 7,▲5` karşılaştırmasında yüzde birler basamağında `8 > 5` olduğu için **▲ = 6 da yazılabilir!** (`7,68 > 7,65` doğrudur). Dolayısıyla ▲ yerine `0, 1, 2, 3, 4, 5, 6` gelir; toplamları: **0+1+2+3+4+5+6 = 21 (C)**.',
      'Süper dikkat sorusu: ▲ yerine 6 koyduğunda 7,68 > 7,65 yine doğru olur! 6’yı unutursan 15 bulursun; 6 dahil toplam 21’dir.'],
    [7, 5, 192, KONU_ONDALIK, 'C', ['6,543 kg', '4,987 kg', '8,09 kg', '7,98 kg'],
      'Ondalık gösterimler karşılaştırılırken **önce tam kısma** bakılır! Tam kısmı **8** ile en büyük olan **8,09 kg (C)** kutusu en ağırdır.',
      'Virgülden sonraki basamak sayısının çok olmasına aldanma (6,543’ün tam kısmı 6, ama 8,09’un tam kısmı 8 kg)!'],
    [7, 6, 192, KONU_ONDALIK, 'A', ['4,567', '4,57', '5,567', '5,57'],
      '`4,56` (`4,560`) ile `4,57` (`4,570`) arası 10 eş parçaya ayrıldığında her aralık `0,001` (binde bir) artar. `4,560`’tan itibaren **7. çizgi `4,567` (A)** olur.',
      'Uç noktaların sağına birer sıfır ekle: 4,560 ile 4,570 arasındaki 7. çizgi 4,567’dir!'],
    [7, 7, 193, KONU_ONDALIK, 'B', ['C > A > B', 'A = B > C', 'A > B > C', 'B > C > A'],
      'Ondalık kısmın en sağına eklenen sıfır sayının değerini değiştirmez: **`5,40 = 5,4`** (`A = B`). İkisi de `5,04`’ten büyük olduğundan **A = B > C (B)**.',
      '5,4 sayısının sağına sıfır koyarsan 5,40 olur (A ile B eşittir) ve onda birlerde 4 > 0 olduğu için 5,04’ten büyüktür!'],
    [7, 8, 193, KONU_ONDALIK, 'D', ['3 ile 4', '4 ile 5', '5 ile 6', '6 ile 7'],
      '`6,05` sayısı 6 tamdan `0,05` fazladır ve 7 tamdan küçüktür; sayı doğrusunda **6 ile 7 (D)** doğal sayıları arasındadır.',
      'Pozitif bir ondalık sayı her zaman kendi tam kısmı (6) ile bir fazlası (7) arasındadır!'],
    [7, 9, 193, KONU_ONDALIK, 'A', ['13', '14', '15', '17'],
      '`7,98`’den büyük en küçük doğal sayı **8**, `20,08`’den küçük en büyük doğal sayı ise **20**’dir (`20 < 20,08`!). `8`’den `20`’ye kadar doğal sayı adedi: **20 − 8 + 1 = 13 tane (A)**.',
      '20 doğal sayısı 20,08’den küçüktür! 8, 9, 10, ..., 20 sayılarını saydığında 13 doğal sayı bulunur.'],
    [7, 10, 193, KONU_ONDALIK, 'C', ['120,34', '12,034', '102,34', '120,302'],
      'Tam kısmı **3 basamaklı** ve **rakamları farklı en küçük** sayı için tam kısma **`102`** (en başa 0 gelemez), virgülden sonraya ise kalan en küçük rakamlar **`3` ve `4`** yazılır: **`102,34` (C)**.',
      'B şıkkının tam kısmı 2 basamaklıdır (12); 3 basamaklı en küçük tam kısım 120 değil 102’dir (102,34)!'],
    [7, 11, 193, KONU_ONDALIK, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '`5,47` sayısı **`5,4` (`5,40`) ile `5,5` (`5,50`)** arasındadır ve 10 eş bölmenin `5,4`’ten sonraki **7. çizgisinde** (`5,5`’e daha yakın) yer alır (**B**).',
      '5,47 sayısı 5,40 ile 5,50 arasındadır; A şıkkında 3. çizgi (5,43), B şıkkında ise doğru olan 7. çizgi (5,47) gösterilmiştir!'],
    [7, 12, 193, KONU_ONDALIK, 'B', ['3,288', '3,3', '3,198', '3,078'],
      'Basamak sayılarını sıfır ekleyerek eşitleyelim: A) `3,288`, **B) `3,300`**, C) `3,198`, D) `3,078`. Onda birler basamağı 3 ile en büyük olan **3,3 (B)**’tür.',
      '3,3 sayısını 3,300 olarak yazdığında 3,288’den daha büyük olduğu hemen görülür!']
  ];

  /* --------------------------------------------------------------------------
   * 3. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR_T4P1.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema4/test${testNo}_s${sNoPad}.png`;
    const genisMi = GENIS_GORSEL_T4P1.has(`${testNo}_${soruNo}`);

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
      sayfaNo: `Test ${testNo} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: `Test ${testNo}`,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="4. Tema Test ${testNo} Soru ${soruNo} (Sayfa ${sayfa})"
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
        `**4. Tema • Test ${testNo} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI_T4P1[altKonu] || ikizDenkKesir
    };
  });

  const paket = {
    paketId: 'tema4_paket1_test1_7',
    paketAdi: '4. Tema Paket 1 (Test 1–7 | s. 170–193)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* --------------------------------------------------------------------------
   * 4. 4. TEMA BİRLEŞİK HIZLI TEST BARI (PAKET 2 GELDİĞİNDE T1–T14 OTOMATİK BİRLEŞİR)
   * -------------------------------------------------------------------------- */
  function tema4TumSorulariTopla() {
    const liste = [];
    const gorulen = new Set();
    (window.SORU_PAKETLERI || []).forEach((pk) => {
      (pk.sorular || []).forEach((s) => {
        if (s.temaNo === 4 && s.testNo && !gorulen.has(s.id)) {
          gorulen.add(s.id);
          liste.push(s);
        }
      });
    });
    return liste.sort((a, b) => (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
  }

  function birlesikTema4BariBagla() {
    const app = window.Mat5Uygulama;
    if (!app || app._tema4BarBaglandi) return;
    app._tema4BarBaglandi = true;

    const oncekiSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      oncekiSoruYukle(soruNesnesi);
      if (!soruNesnesi || soruNesnesi.temaNo !== 4) return;

      const ic = document.getElementById('m5-soru-ic');
      if (!ic) return;

      Array.from(ic.children).forEach((ch) => {
        if (ch.querySelector && ch.querySelector('[data-hizli-test-t4]')) {
          ch.remove();
        }
      });

      const tumT4 = tema4TumSorulariTopla();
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
            return `<button type="button" data-hizli-test-t4="${tNo}" title="4. Tema Test ${tNo}" style="border:none;border-radius:7px;padding:4px 7px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo >= 11 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo >= 11 ? '#92400e' : '#334155')};">${etiket}</button>`;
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

      bar.querySelectorAll('[data-hizli-test-t4]').forEach((btn) => {
        btn.onclick = () => {
          const hedefT = Number(btn.dataset.hizliTestT4);
          const ilk = tumT4.find((x) => x.testNo === hedefT);
          if (ilk) app.soruYukle(ilk);
        };
      });
      bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
        btn.onclick = () => {
          const hedefS = tumT4.find((x) => x.id === btn.dataset.hizliSoru);
          if (hedefS) app.soruYukle(hedefS);
        };
      });
    };

    if (app.aktifSoru && app.aktifSoru.id === 'ornek_t4_s1' && sorular.length > 0) {
      app.soruYukle(sorular[0]);
    } else if (app.aktifSoru && app.aktifSoru.temaNo === 4) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', birlesikTema4BariBagla);
  } else {
    setTimeout(birlesikTema4BariBagla, 0);
  }
})();