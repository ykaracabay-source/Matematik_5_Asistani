/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 2. TEMA PAKET 2 (TEST 12–24 | 121 SORU | s. 110–143)
 * Konular: Bölme-Tahmin-Zihinden Bölme ve Kalanı Yorumlama, Çarpma ve Bölmede
 *          Verilmeyeni Bulma, Doğal Sayı Problemleri, Beceri Temelli Test 1–4
 * Dosya: tema2_paket2.js
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. YARDIMCI FONKSİYONLAR VE 4 ADET VEKTÖREL SVG İKİZ SORU ÜRETİCİSİ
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
          for (const f of [2, -2, 4, 6, 10, 15]) {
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

  // İkiz Üretici 1: Bölme, Tahmin, Zihinden Bölme ve Kalanı Yorumlama (Test 12–14)
  function ikizKalanliBolme() {
    const kapasite = rastgeleSec([16, 18, 24, 25]);
    const tamOtobus = rastgeleSec([11, 13, 14, 15, 17]);
    const kalanKisi = rastgeleSec([4, 7, 9, 11]);
    const toplamKisi = kapasite * tamOtobus + kalanKisi;
    const gerekenArac = tamOtobus + 1;

    const svg = `
      <svg viewBox="0 0 410 125" class="soru-svg">
        <rect x="18" y="20" width="180" height="82" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
        <text x="108" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">👥 GEZİ KAFİLESİ</text>
        <text x="108" y="80" text-anchor="middle" font-size="21" font-weight="900" fill="#0f172a">${toplamKisi} Kişi</text>
        <rect x="214" y="20" width="178" height="82" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
        <text x="303" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">🚌 SERVİS KAPASİTESİ</text>
        <text x="303" y="80" text-anchor="middle" font-size="20" font-weight="900" fill="#b45309">En Fazla ${kapasite} Kişi</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(gerekenArac), dogruMu: true },
      { deger: String(tamOtobus), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${tamOtobus} servis tam dolar ama geriye kalan ${kalanKisi} öğrenci ayakta bırakılamaz! Onlar için 1 servis daha gerekir.` },
      { deger: String(gerekenArac + 1), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Bölme bölümünü 1 fazla hesapladın. Sağdaki Akıllı 4 İşlem kutusuna "${toplamKisi} / ${kapasite}" yazıp kontrol et!` },
      { deger: String(tamOtobus - 1), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${toplamKisi} ÷ ${kapasite} işleminde bölüm ${tamOtobus}, kalan ${kalanKisi} olur; kalan kişiler için +1 servis eklemelisin.` }
    ]);

    return {
      id: 'ikiz_t2_kalan_' + Date.now(),
      temaNo: 2,
      altKonu: 'Bölme, Tahmin, Zihinden Bölme ve Kalanı Yorumlama',
      sayfaNo: '♾️ İkiz Soru • Test 12–14',
      zorluk: 'İkiz Pekiştirme',
      metin: `Bir okul gezisine katılacak ${toplamKisi} kişilik kafile, her biri en fazla ${kapasite} kişi alabilen servislerle taşınacaktır. Buna göre kafilenin tamamı için en az kaç servise ihtiyaç vardır?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. **${toplamKisi} ÷ ${kapasite}** işlemini yaptığımızda **Bölüm = ${tamOtobus}** ve **Kalan = ${kalanKisi} kişi** olur.`,
        `2. Kalan ${kalanKisi} kişi geride kalamayacağı için **1 servis daha** gerekir: **${tamOtobus} + 1 = ${gerekenArac}** servis.`
      ],
      ikizUret: ikizKalanliBolme
    };
  }

  // İkiz Üretici 2: Çarpma ve Bölmede Verilmeyeni Bulma (Test 15–17)
  function ikizVerilmeyeniBulma() {
    const bolen = rastgeleSec([18, 21, 24, 27, 32]);
    const bolum = rastgeleSec([15, 16, 22, 25, 34]);
    const enBuyukKalan = bolen - 1;
    const enBuyukBolunen = bolen * bolum + enBuyukKalan;
    const kalansiz = bolen * bolum;

    const svg = `
      <svg viewBox="0 0 340 135" class="soru-svg">
        <text x="135" y="45" text-anchor="end" font-family="monospace" font-size="24" font-weight="900" fill="#dc2626">▲</text>
        <line x1="155" y1="18" x2="155" y2="115" stroke="#0f172a" stroke-width="3"/>
        <line x1="155" y1="56" x2="255" y2="56" stroke="#0f172a" stroke-width="3"/>
        <text x="178" y="45" font-family="monospace" font-size="22" font-weight="900" fill="#1d4ed8">${bolen}</text>
        <text x="178" y="88" font-family="monospace" font-size="22" font-weight="900" fill="#0f172a">${bolum}</text>
        <text x="125" y="108" text-anchor="end" font-family="monospace" font-size="18" font-weight="900" fill="#059669">■</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(enBuyukBolunen), dogruMu: true },
      { deger: String(kalansiz + bolen), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Kalan (■) her zaman bölenden (${bolen}) KÜÇÜK olmalıdır! Kalan yerine ${bolen} yazamazsın, en fazla ${enBuyukKalan} yazabilirsin.` },
      { deger: String(kalansiz), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${kalansiz} kalanın 0 olduğu en KÜÇÜK değerdir; soruda bölünenin EN FAZLA kaç olacağı soruluyor!` },
      { deger: String(enBuyukBolunen - 10), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: (${bolen} × ${bolum}) + ${enBuyukKalan} işleminde toplama/çarpma basamağını kontrol et!` }
    ]);

    return {
      id: 'ikiz_t2_verilmeyen_' + Date.now(),
      temaNo: 2,
      altKonu: 'Çarpma ve Bölmede Verilmeyeni Bulma',
      sayfaNo: '♾️ İkiz Soru • Test 15',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıda verilen bölme işleminde bölünen doğal sayı (▲) en fazla kaç olabilir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Bölme kuralına göre **Kalan < Bölen** olmalıdır: **■ < ${bolen}** olduğundan kalan en fazla **${enBuyukKalan}** seçilir.`,
        `2. **Bölünen = (Bölen × Bölüm) + Kalan = (${bolen} × ${bolum}) + ${enBuyukKalan} = ${kalansiz} + ${enBuyukKalan} = ${enBuyukBolunen}** bulunur.`
      ],
      ikizUret: ikizVerilmeyeniBulma
    };
  }

  // İkiz Üretici 3: Doğal Sayı Problemleri (Test 18–20)
  function ikizDogalSayiProblemi() {
    const hizA = rastgeleSec([65, 75, 80, 85, 90]);
    const hizB = rastgeleSec([55, 60, 70, 75]);
    const saat = rastgeleSec([2, 3, 4]);
    const mesafe = (hizA + hizB) * saat;

    const svg = `
      <svg viewBox="0 0 420 120" class="soru-svg">
        <line x1="45" y1="78" x2="375" y2="78" stroke="#334155" stroke-width="4" stroke-dasharray="7,5"/>
        <circle cx="50" cy="78" r="7" fill="#dc2626"/>
        <circle cx="370" cy="78" r="7" fill="#2563eb"/>
        <rect x="35" y="26" width="110" height="34" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="90" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#991b1b">${hizA} km/sa ➔</text>
        <rect x="275" y="26" width="110" height="34" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="330" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#1e3a8a">⬅ ${hizB} km/sa</text>
        <text x="50" y="103" text-anchor="middle" font-weight="900" font-size="14">A Şehri</text>
        <text x="370" y="103" text-anchor="middle" font-weight="900" font-size="14">B Şehri</text>
        <text x="210" y="103" text-anchor="middle" font-weight="800" font-size="13" fill="#0f766e">${saat} saat sonra karşılaşma</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${mesafe} km`, dogruMu: true },
      { deger: `${hizA + hizB} km`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${hizA + hizB} km araçların yalnızca 1 saatte yaklaştığı mesafedir! ${saat} saat gittikleri için ${saat} ile çarpmalısın.` },
      { deger: `${Math.abs(hizA - hizB) * saat} km`, dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Araçlar birbirine doğru geldikleri için hızlarının farkı değil, TOPLAMI alınır!' },
      { deger: `${mesafe + 30} km`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: (${hizA} + ${hizB}) × ${saat} = ${mesafe} km işlemini kontrol et!` }
    ]);

    return {
      id: 'ikiz_t2_prob_' + Date.now(),
      temaNo: 2,
      altKonu: 'Doğal Sayı Problemleri',
      sayfaNo: '♾️ İkiz Soru • Test 18–20',
      zorluk: 'İkiz Pekiştirme',
      metin: `A ve B şehirlerinden aynı anda birbirine doğru sabit hızlarla hareket eden iki araçtan A’dakinin hızı saatte ${hizA} km, B’dekinin hızı saatte ${hizB} km’dir. Araçlar ${saat} saat sonra karşılaştıklarına göre A ile B şehirleri arası kaç kilometredir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. İki araç birbirine doğru hareket ettiği için 1 saatte toplam **${hizA} + ${hizB} = ${hizA + hizB} km** yol alırlar.`,
        `2. ${saat} saat sonunda karşılaştıklarına göre toplam yol: **${hizA + hizB} × ${saat} = ${mesafe} km** bulunur.`
      ],
      ikizUret: ikizDogalSayiProblemi
    };
  }

  // İkiz Üretici 4: Beceri - Bağlam Temelli Çarpım Piramidi / Kova İstifi (Test 21–24)
  function ikizBeceriTema2() {
    const sol = rastgeleSec([5, 6, 7, 8, 9]);
    const orta = rastgeleSec([3, 4, 5]);
    const sag = rastgeleSec([4, 5, 6]);
    const ustSol = sol * orta;
    const ustSag = orta * sag;
    const zirve = ustSol * ustSag;

    const svg = `
      <svg viewBox="0 0 360 165" class="soru-svg">
        <circle cx="180" cy="34" r="23" fill="#fef3c7" stroke="#d97706" stroke-width="2.6"/>
        <text x="180" y="40" text-anchor="middle" font-size="18" font-weight="900" fill="#b45309">?</text>
        <circle cx="145" cy="82" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
        <circle cx="215" cy="82" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
        <circle cx="110" cy="130" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
        <text x="110" y="136" text-anchor="middle" font-size="17" font-weight="900">${sol}</text>
        <circle cx="180" cy="130" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
        <text x="180" y="136" text-anchor="middle" font-size="17" font-weight="900">${orta}</text>
        <circle cx="250" cy="130" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
        <text x="250" y="136" text-anchor="middle" font-size="17" font-weight="900">${sag}</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(zirve), dogruMu: true },
      { deger: String(sol * orta * sag), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Ortadaki ${orta} sayısı hem soldaki hem sağdaki çarpıma katıldığı için iki kez çarpılır (${ustSol} × ${ustSag})!` },
      { deger: String(ustSol + ustSag), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Orta katmandaki ${ustSol} ile ${ustSag} sayılarını toplamak yerine ÇARPMALISIN!` },
      { deger: String(zirve - 40), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Orta katman ${ustSol} ve ${ustSag} olur; ${ustSol} × ${ustSag} çarpımını kontrol et!` }
    ]);

    return {
      id: 'ikiz_t2_beceri_' + Date.now(),
      temaNo: 2,
      altKonu: 'Beceri - Bağlam Temelli Test 1–4',
      sayfaNo: '♾️ İkiz Soru • Beceri Testi',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Şekilde yan yana duran iki daire içindeki sayıların çarpımı, bu iki dairenin üstünde bulunan ve ikisine de temas eden dairenin içine yazılmaktadır. Buna göre en üstteki "?" yerine kaç yazılmalıdır?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Orta satırın sol dairesi: **${sol} × ${orta} = ${ustSol}**; sağ dairesi: **${orta} × ${sag} = ${ustSag}**.`,
        `2. En üstteki daire: **${ustSol} × ${ustSag} = ${zirve}** bulunur.`
      ],
      ikizUret: ikizBeceriTema2
    };
  }

  const IKIZ_HARITASI_T2P2 = {
    'Bölme, Tahmin, Zihinden Bölme ve Kalanı Yorumlama': ikizKalanliBolme,
    'Çarpma ve Bölmede Verilmeyeni Bulma': ikizVerilmeyeniBulma,
    'Doğal Sayı Problemleri': ikizDogalSayiProblemi,
    'Beceri - Bağlam Temelli Test 1–4': ikizBeceriTema2
  };

  /* --------------------------------------------------------------------------
   * 2. TEST 12–24 TÜM 121 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozum, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_BOLME = 'Bölme, Tahmin, Zihinden Bölme ve Kalanı Yorumlama';
  const KONU_VERILMEYEN = 'Çarpma ve Bölmede Verilmeyeni Bulma';
  const KONU_PROBLEM = 'Doğal Sayı Problemleri';
  const KONU_BECERI = 'Beceri - Bağlam Temelli Test 1–4';

  const GENIS_GORSEL_T2P2 = new Set([
    '12_10', '16_7', '16_8', '17_3', '17_4', '17_5',
    '20_7', '20_8', '20_9', '21_3', '21_6', '22_3', '22_6',
    '23_7', '23_8', '23_9', '24_1', '24_2', '24_3'
  ]);

  const HAM_SORULAR_T2P2 = [
    // ==================== TEST 12 (10 SORU | s. 110–111) ====================
    [12, 1, 110, KONU_BOLME, 'C', ['46', '47', '48', '49'],
      'Kalansız bölmede **Bölen = Bölünen ÷ Bölüm** olduğundan: **2976 ÷ 62 = 48 (C)** bulunur (`48 × 62 = 2976`).',
      'Sağdaki Akıllı 4 İşlem kutusuna "2976 / 62" yazarak merdivende basamak basamak bölebilirsin!'],
    [12, 2, 110, KONU_BOLME, 'B', ['1972', '1982', '1992', '2072'],
      '**Bölünen = (Bölen × Bölüm) + Kalan = (24 × 82) + 14 = 1968 + 14 = 1982 (B)**.',
      '24 × 82 = 1968 çarpımını bulduktan sonra kalan 14’ü eklemeyi unutma (1968 + 14 = 1982)!'],
    [12, 3, 110, KONU_BOLME, 'C', ['88', '93', '98', '103'],
      'Bölünen sayıdan kalanı çıkarıp bölene böleriz: **3543 − 15 = 3528**, ardından **3528 ÷ 36 = 98 (C)**.',
      'Önce bölünenden (3543) kalanı (15) çıkarıp 3528 bul, sonra 36’ya böl!'],
    [12, 4, 110, KONU_BOLME, 'D', ['464', '465', '491', '492'],
      'Bölünenin **en fazla** olması için kalan, bölenden (`29`) küçük en büyük sayı yani **28** seçilir: **(29 × 16) + 28 = 464 + 28 = 492 (D)**.',
      'Kalan bölenden (29) küçük olmalıdır; bu yüzden kalana en çok 28 verebilirsin: 464 + 28 = 492!'],
    [12, 5, 110, KONU_BOLME, 'A', ['450', '460', '470', '480'],
      '5400 TL peşin fiyatına 12 eşit taksitle ödeneceğine göre aylık taksit: **5400 ÷ 12 = 450 TL (A)**.',
      '54’te 12 dört kere (48, kalan 6), 60’ta 12 beş kere, son sıfır eklenir: 450 TL!'],
    [12, 6, 110, KONU_BOLME, 'D', ['12', '16', '24', '28'],
      '1 kutu kalem `960 ÷ 5 = 192 TL` (kutuda **12 kalem** var ➔ 1 kalem `192 ÷ 12 =` **16 TL**). 1 kutu silgi `900 ÷ 5 = 180 TL` (kutuda **15 silgi** var ➔ 1 silgi `180 ÷ 15 =` **12 TL**). Toplam: **16 + 12 = 28 TL (D)**.',
      'Görseldeki kutuların içini saymayı unutma: Kalem kutusunda 12 kalem, silgi kutusunda (8+7) 15 silgi bulunuyor!'],
    [12, 7, 110, KONU_BOLME, 'C', ['25', '26', '27', '28'],
      '**676 ÷ 26 = 26**’dır. `■ > 26` eşitsizliğini sağlayan en küçük doğal sayı 26’nın 1 fazlası olan **27 (C)** olur.',
      '676 ÷ 26 = 26 çıkar; büyüktür (>) işareti olduğu için 26 değil en az 27 yazılmalıdır!'],
    [12, 8, 111, KONU_BOLME, 'B', ['1', '2', '3', '4'],
      'Selen kitabı **988 ÷ 38 = 26 günde**, Alya ise **1008 ÷ 36 = 28 günde** bitirir. Selen, Alya’dan **28 − 26 = 2 gün önce (B)** bitirir.',
      'Her iki öğrencinin bitirme gününü ayrı ayrı bölerek bul (26 gün ve 28 gün), sonra farkını al!'],
    [12, 9, 111, KONU_BOLME, 'C', ['23', '24', '25', '26'],
      'Dört işçinin 1 haftalık toplam üretimi: **26 + 30 + 32 + 28 = 116 ayakkabı**. Toplam süre: **2900 ÷ 116 = 25 hafta (C)**.',
      'Önce 4 işçinin haftalık üretimini topla (116 çift), sonra 2900’ü 116’ya böl (25 hafta)!'],
    [12, 10, 111, KONU_BOLME, 'B', ['22', '23', '24', '25'],
      'Kolilerin kapladığı toplam uzunluk: **1540 − 45 = 1495 cm**. Her bir koli 65 cm genişliğinde olduğundan koli sayısı: **1495 ÷ 65 = 23 koli (B)**.',
      'Önce deponun boyundan sağdaki 45 cm boşluğu çıkar (1495 cm), ardından bir kolinin genişliği olan 65’e böl!'],

    // ==================== TEST 13 (12 SORU | s. 114–115) ====================
    [13, 1, 114, KONU_BOLME, 'C', ['40', '41', '42', '43'],
      'En yakın onluğa yuvarlama: `837 ➔` **840** ve `21 ➔` **20**. Tahmini sonuç: **840 ÷ 20 = 42 (C)**.',
      '837 yüzlüğe (800) değil, soruda belirtildiği gibi EN YAKIN ONLUĞA (840) yuvarlanmalıdır: 840 ÷ 20 = 42!'],
    [13, 2, 114, KONU_BOLME, 'B', ['100', '90', '80', '70'],
      'Bölünen en yakın yüzlüğe: `2684 ➔` **2700**; bölen en yakın onluğa: `34 ➔` **30**. Tahmini sonuç: **2700 ÷ 30 = 90 (B)**.',
      '2700 ÷ 30 işleminde karşılıklı birer sıfır sildiğinde 270 ÷ 3 = 90 kalır!'],
    [13, 3, 114, KONU_BOLME, 'D', ['622 ÷ 97', '639 ÷ 72', '632 ÷ 83', '632 ÷ 92'],
      '**`632 ÷ 92` (D)** işleminde sayılar en yakın onluğa yuvarlandığında `632 ➔ 630` ve `92 ➔ 90` olur (`630 ÷ 90 = 7`).',
      'A’da 97➔100, B’de 72➔70, C’de 83➔80 olur; hem 630 hem 90 veren yalnızca 632 ÷ 92’dir!'],
    [13, 4, 114, KONU_BOLME, 'D', ['20000', '19100', '17000', '11900'],
      '**A = 284 ÷ 4 = 71** (en yakın onluğa yuvarlanırsa **70**); **B = 8 × 21 = 168** (en yakın onluğa yuvarlanırsa **170**). Çarpımları: **70 × 170 = 11 900 (D)**.',
      '168 en yakın onluğa yuvarlandığında 160 değil 170 olur: 70 × 170 = 11 900!'],
    [13, 5, 114, KONU_BOLME, 'C', ['1', '2', '3', '4'],
      '1) `560÷10=56` (D), 2) `1000÷10=100` (D), 3) `2900÷10=290` olmalı, 29 yazılmış (**Yanlış**), 4) `3800÷20=190` olmalı, 180 yazılmış (**Yanlış**), 5) `6850÷100` tam bölünmez/685 etmez (**Yanlış**). Toplam **3 tanesi (C)** yanlıştır.',
      'Son üç işleme dikkat: 2900÷10=290, 380÷2=190 ve 6850÷100 işleminde sadece tek sıfır vardır!'],
    [13, 6, 114, KONU_BOLME, 'C', ['4 ile bölünmüştür', '6 ile bölünmüştür', '8 ile bölünmüştür', '12 ile bölünmüştür'],
      'Bir sayıyı art arda **3 kez 2’ye bölmek** (`2 × 2 × 2 = 8`), o sayıyı zihinden **8 ile bölmek (C)** demektir.',
      '3 defa 2’ye böldüğümüzde 2+2+2=6 değil, 2×2×2 = 8 ile bölmüş oluruz!'],
    [13, 7, 115, KONU_BOLME, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Bir sayıyı zihinden **25 ile bölmek** için sayı art arda **iki kez 2 ile çarpılıp** (4 katı alınıp) **100’e bölünür**: `250×2=500`, `500×2=1000`, `1000÷100=10` (**C**).',
      '25 × 4 = 100 olduğu için sayıyı 2 kez 2 ile çarpıp 100’e bölmek 25’e bölmeyi verir!'],
    [13, 8, 115, KONU_BOLME, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '10 dönümden `10 × 300 = 3000 litre` yağ çıkar. `3000 ÷ 25` işlemini zihinden yapmak için 3000 iki kez 2 ile çarpılıp (`6000`, `12000`) 100’e bölünür: **`12000 ÷ 100 = 120` (B)**.',
      '3000 litreyi 25 litrelik bidonlara bölerken ×2, ×2 ve ÷100 stratejisini kullanan B şıkkıdır!'],
    [13, 9, 115, KONU_BOLME, 'D', ['A) D-D-D', 'B) Y-D-Y', 'C) D-D-Y', 'D) D-Y-D'],
      '1) 8’e bölmek için 3 kez 2’ye bölünür (**D**). 2) 11 ile çarpmak için 10 ile çarpıp **1 değil sayının kendisi** eklenir (**Y**). 3) 5 ile çarpmak için 10 ile çarpıp 2’ye bölünür (**D**). Sıralama: **D - Y - D (D)**.',
      '2. cümledeki tuzağa dikkat: 11 ile çarparken sonuca "1" değil, "sayının kendisi" eklenir!'],
    [13, 10, 115, KONU_BOLME, 'A', ['210', '228', '230', '250'],
      'Bölen en yakın onluğa `21 ➔ 20` yuvarlandığında: `4560 ÷ 20 =` **228** (onluğa), `4600 ÷ 20 =` **230** (yüzlüğe), `5000 ÷ 20 =` **250** (binliğe) tahminlerine ulaşılır; **210 (A)** sonucuna ulaşılamaz.',
      '4563 sayısı onluğa (4560), yüzlüğe (4600) ve binliğe (5000) yuvarlanıp 20’ye bölündüğünde 228, 230 ve 250 çıkar!'],
    [13, 11, 115, KONU_BOLME, 'B', ['4000 : 100 = 40', '200 : 20 = 100', '15000 : 1000 = 15', '30000 : 10 = 3000'],
      '**200 : 20** işleminde birer sıfır silindiğinde `20 : 2 =` **`10`** bulunur; `100` yazıldığı için **B şıkkı yanlıştır**.',
      '200’ün içinde 20 yüz kere değil, 10 kere vardır!'],
    [13, 12, 115, KONU_BOLME, 'C', ['5', '6', '7', '8'],
      'En yakın onluğa yuvarlayalım: `1352 ➔` **1350**, `12 ➔` **10**, `19 ➔` **20**. İlk bölme: `1350 ÷ 10 = 135`. Bu ara sonuç da en yakın onluğa yuvarlanıp (`135 ➔` **140**) 20’ye bölünür: **140 ÷ 20 = 7 (C)**.',
      'İlk adımdan çıkan 135 sayısını da ikinci bölmeden önce en yakın onluğa (140) yuvarlayıp 20’ye bölmelisin: 140 ÷ 20 = 7!'],

    // ==================== TEST 14 (13 SORU | s. 118–119) ====================
    [14, 1, 118, KONU_BOLME, 'B', ['11', '12', '13', '14'],
      '**35 ÷ 3**: Bölüm `11`, Kalan `2 öğrenci`. Kalan 2 öğrenci ayakta kalamayacağı için 1 sıra daha gerekir: **11 + 1 = 12 sıra (B)**.',
      '11 sıra 33 öğrenci alır; kalan 2 öğrenci için de 1 sıra eklenmelidir (11 + 1 = 12)!'],
    [14, 2, 118, KONU_BOLME, 'D', ['6', '6 tam 1/4', '6 tam 2/4', '6 tam 3/4'],
      '**27 ÷ 4**: Bölüm **6 tam**, kalan **3 metre**. Kalan 3 metre kumaş da 4 eş parçaya bölüneceği için her parça **6 tam 3/4 metre (D)** olur.',
      'Kumaş kesilebilir bir çokluktur; kalan 3 metre atılmaz, 3/4 olarak paylaştırılır!'],
    [14, 3, 118, KONU_BOLME, 'A', ['22', '23', '24', '25'],
      '**450 ÷ 20**: Bölüm **22**, kalan **10 TL**. Kalan 10 TL bir biniş ücreti olan 20 TL’ye yetmediği için en fazla **22 kez (A)** binebilir.',
      'Kalan 10 TL ile otobüse binilemeyeceği için burada sonuç 1 artırılmaz, kalan ihmal edilir (22 kez)!'],
    [14, 4, 118, KONU_BOLME, 'B', ['26', '27', '29', '30'],
      '**800 ÷ 30**: Bölüm `26 gün` (`26 × 30 = 780 soru`), kalan `20 soru`. Kalan 20 soruyu da ertesi gün çözeceği için kitap **26 + 1 = 27 günde (B)** biter.',
      '26 günde 780 soru biter; kalan 20 soruyu bitirmek için 27. güne ihtiyaç vardır!'],
    [14, 5, 118, KONU_BOLME, 'C', ['12', '13', '14', '15'],
      '**250 ÷ 18**: Bölüm `13 sefer` (`13 × 18 = 234 litre`), kalan `16 litre`. Kalan 16 litreyi boşaltmak için 1 sefer daha gerekir: **13 + 1 = 14 sefer (C)**.',
      'Havuzun TAMAMEN boşalması için kalan 16 litreye de 1 son sefer eklenmelidir (13 + 1 = 14)!'],
    [14, 6, 118, KONU_BOLME, 'A', ['15', '16', '17', '18'],
      '42 tane 50 kuruş `42 ÷ 2 = 21 TL` yapar. Toplam para: `55 + 21 =` **76 TL**. `76 ÷ 5` işleminde bölüm **15**, kalan `1 TL` olduğu için en fazla **15 tane (A)** 5 TL’lik banknot alınır.',
      'İki tane 50 kuruş 1 TL yaptığı için 42 tane 50 kuruş 21 TL eder: (55 + 21) ÷ 5 = 15 banknot (1 TL artar)!'],
    [14, 7, 118, KONU_BOLME, 'B', ['14', '14 tam 1/2', '15', '15 tam 1/2'],
      '**1305 ÷ 90**: Bölüm **14 dakika** (`14 × 90 = 1260 L`), kalan **45 L**. 45 litre, 90 litrenin tam yarısı (**1/2 dakika**) olduğundan havuz **14 tam 1/2 dakikada (B)** dolar.',
      'Musluk sürekli aktığı için kalan 45 litre (90’ın yarısı) yarım dakikada (1/2 dk) dolar: 14 tam 1/2!'],
    [14, 8, 118, KONU_BOLME, 'A', ['26', '25', '24', '23'],
      'Toplam kişi sayısı: `15 + 450 =` **465 kişi**. **465 ÷ 18**: Bölüm `25` (`25 × 18 = 450`), kalan `15 kişi`. Kalan 15 kişi için de 1 servis gerektiğinden **25 + 1 = 26 servis (A)**.',
      '450 öğrenciye 15 öğretmeni eklemeyi unutma (465 kişi): 465 ÷ 18 = 25 kalan 15 ➔ 26 servis!'],
    [14, 9, 119, KONU_BOLME, 'A', ['18', '17', '16', '15'],
      '**430 ÷ 24**: Bölüm `17` (`17 × 24 = 408`), kalan `22 öğrenci`. Kalan öğrenciler için 1 derslik daha açılacağından en az **17 + 1 = 18 derslik (A)** gerekir.',
      '17 derslik en çok 408 öğrenci alır; kalan 22 öğrenci için 18. derslik şarttır!'],
    [14, 10, 119, KONU_BOLME, 'D', ['36 teneke tam dolar', '33 teneke, 14 L artar', '32 teneke, 14 L artar', '32 teneke, 4 L artar'],
      '**580 ÷ 18**: 58’de 18 `3` kere (`54`, kalan 4); 40’ta 18 `2` kere (`36`, **kalan 4**). Yani **32 teneke tam dolar, 4 litre zeytinyağı artar (D)**.',
      '40 − 36 = 4 litre artar (14 litre değil)!'],
    [14, 11, 119, KONU_BOLME, 'C', ['5 tam 1 yarım', '4 tam 1 yarım', '4 tam 1 çeyrek', '4 tam'],
      '**17 ÷ 4**: Bölüm **4 tam**, kalan **1 elma**. Kalan 1 elma 4 kardeşe eşit bölündüğünde her birine **1/4 (çeyrek)** düşer: **4 tam ve 1 çeyrek elma (C)**.',
      '1 elmayı 4 eş parçaya böldüğümüzde her parçaya yarım değil ÇEYREK (1/4) denir!'],
    [14, 12, 119, KONU_BOLME, 'A', ['5', '4', '3', '2'],
      '**389 ÷ 80**: Bölüm `4 sefer` (`320 kasa`), kalan `69 kasa`. Kalan 69 kasayı da taşımak için 1 sefer daha yapılır: **4 + 1 = 5 sefer (A)**.',
      '4 seferde 320 kasa taşınır; kalan 69 kasa için 5. sefer yapılmalıdır!'],
    [14, 13, 119, KONU_BOLME, 'B', ['50', '55', '60', '65'],
      '2 uzun yan tahta `2 × 200 = 400 cm` ve artan `15 cm` çıkarıldığında 5 rafa kalan uzunluk: **690 − (400 + 15) = 690 − 415 = 275 cm**. Bir rafın genişliği: **275 ÷ 5 = 55 cm (B)**.',
      'Toplam 690 cm’den hem iki yan dikmeyi (200+200=400 cm) hem de artan 15 cm’yi çıkarıp 5 rafa bölmelisin!'],

    // ==================== TEST 15 (14 SORU | s. 122–123) ====================
    [15, 1, 122, KONU_VERILMEYEN, 'D', ['14', '18', '22', '24'],
      'Çarpmada verilmeyen çarpan = Çarpım ÷ Verilen Çarpan: **552 ÷ 23 = 24 (D)**.',
      '55’te 23 iki kere (46, kalan 9), 92’de 23 dört kere: 24!'],
    [15, 2, 122, KONU_VERILMEYEN, 'B', ['38', '43', '48', '53'],
      'Verilmeyen çarpan: **2752 ÷ 64 = 43 (B)** (`43 × 64 = 2752`).',
      'Birler basamağından da kontrol edebilirsin: 4 ile 3 çarpılınca sonu 2 (12) yapar; 2752 ÷ 64 = 43!'],
    [15, 3, 122, KONU_VERILMEYEN, 'A', ['522', '512', '502', '492'],
      'Kalansız bölmede **Bölünen = Bölen × Bölüm = 18 × 29 = 522 (A)**.',
      'Sağdaki 4 İşlem paneline "18 * 29" yazıp eldeli çarpımı kontrol edebilirsin (522)!'],
    [15, 4, 122, KONU_VERILMEYEN, 'D', ['17', '19', '179', '197'],
      'Kalansız bölmede **Bölen = Bölünen ÷ Bölüm = 2364 ÷ 12 = 197 (D)**.',
      '23’te 12 bir kere (kalan 11), 116’da 12 dokuz kere (108, kalan 8), 84’te 12 yedi kere: 197!'],
    [15, 5, 122, KONU_VERILMEYEN, 'B', ['4', '6', '8', '10'],
      '`75 × Kasa = 450` işleminden alınan kasa sayısı: **450 ÷ 75 = 6 kasa (B)**.',
      '2 kasa 150 TL yaptığına göre 450 TL’ye 6 kasa alınır!'],
    [15, 6, 122, KONU_VERILMEYEN, 'A', ['360 ve 42', '360 ve 402', '3600 ve 42', '3600 ve 402'],
      'I. işlemde bölünen: **18 × 20 = 360**. II. işlemde çarpan: **3360 ÷ 80 = 336 ÷ 8 = 42**. Sırasıyla **360 ve 42 (A)**.',
      '3360 ÷ 80 işleminde birer sıfır sildiğinde 336 ÷ 8 = 42 kalır!'],
    [15, 7, 122, KONU_VERILMEYEN, 'A', ['480', '474', '468', '462'],
      '**Bölünen = (26 × 18) + 12 = 468 + 12 = 480 (A)**.',
      '468 sadece 26 × 18 çarpımıdır; kalan 12’yi eklediğinde 480 bulunur!'],
    [15, 8, 122, KONU_VERILMEYEN, 'C', ['32', '36', '302', '306'],
      'Sonuç `7248` ve verilen çarpan `24` olduğundan verilmeyen çarpan: **7248 ÷ 24 = 302 (C)** (`72÷24=3`, inen 4’te 24 yok **`0`**, `48÷24=2`).',
      'Bölmede yukarıdan inen 4’ün içinde 24 olmadığı için ortaya "0" koymayı unutma: 32 değil 302!'],
    [15, 9, 123, KONU_VERILMEYEN, 'C', ['998', '996', '988', '986'],
      'Bölünenin en büyük değeri için kalan en fazla `23 − 1 =` **22** alınır: **(23 × 42) + 22 = 966 + 22 = 988 (C)**.',
      'Bölen 23 olduğu için kalan en fazla 22 olabilir: 23 × 42 = 966, 966 + 22 = 988!'],
    [15, 10, 123, KONU_VERILMEYEN, 'D', ['15', '18', '21', '24'],
      '`13 × 9 = 117` olduğundan bölümün ilk noktası **9**’dur (`94`). `12• − 117 = 5` olması için bölünendeki nokta **2**’dir (`1228`). İkinci adımda `4 × 13 =` **52** (iki nokta **5** ve **2**), kalan `58 − 52 = 06` (son nokta **6**). Beş noktanın toplamı: **2 + 9 + 5 + 2 + 6 = 24 (D)**.',
      'Merdiveni adım adım doldur: Bölünende 2, bölümde 9, çıkarılanda 5 ve 2, kalanda 6 var; toplamları 24!'],
    [15, 11, 123, KONU_VERILMEYEN, 'D', ['82', '164', '252', '352'],
      '1. işlem (`95 × A = 4560`): **A = 4560 ÷ 95 = 48**. 2. işlem (`4560 ÷ 15 = B`): **B = 304**. Toplamları: **48 + 304 = 352 (D)**.',
      '4560 ÷ 15 işleminde inen 6’da 15 olmadığı için bölüm 34 değil 304 olur: 48 + 304 = 352!'],
    [15, 12, 123, KONU_VERILMEYEN, 'D', ['468', '474', '546', '552'],
      'Bölünenin **en az** olması için bölen (■), kalan `6`’dan büyük **en küçük** doğal sayı yani **7** seçilir: **(7 × 78) + 6 = 546 + 6 = 552 (D)**.',
      'Kalan 6 olduğuna göre bölen 6 olamaz; en az 7 olmalıdır! 7 × 78 = 546, kalan 6 eklenince 552 olur.'],
    [15, 13, 123, KONU_VERILMEYEN, 'A', ['13', '14', '15', '16'],
      '`443 ÷ 34` işleminde bölüm **13**, kalan **1**’dir (`34 × 13 = 442 < 443`). Dolayısıyla kutuya yazılabilecek en büyük doğal sayı **13 (A)**’tür.',
      '34 × 13 = 442 (443’ten küçük!) sağlar ama 34 × 14 = 476 (443’ü geçer)!'],
    [15, 14, 123, KONU_VERILMEYEN, 'A', ['42', '36', '32', '26'],
      '1. sütun çarpımı = 3. satır çarpımı olacağından (sol alt köşedeki ortak hücre iki çarpımda da aynıdır!): **12 × ▲ = 28 × 18 = 504**. Buradan **▲ = 504 ÷ 12 = 42 (A)** bulunur.',
      'Harika kısayol: Sol alt köşe hem 1. sütunda hem 3. satırda ortaktır! Bu yüzden doğrudan 12 × ▲ = 28 × 18 eşitliğini kurabilirsin.'],

    // ==================== TEST 16 (8 SORU | s. 124–125) ====================
    [16, 1, 124, KONU_VERILMEYEN, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Bir sayıyı **5 ile** zihinden çarpmak için sayı önce **10 ile çarpılır**, ardından **2’ye bölünür**: `92 × 10 = 920`, `920 : 2 = 460` (**C**).',
      '5 = 10 ÷ 2 olduğu için sayının yanına bir sıfır ekleyip yarısını alırız!'],
    [16, 2, 124, KONU_VERILMEYEN, 'A', ['160 ÷ 8', '80 ÷ 8', '120 ÷ 4', '120 ÷ 6'],
      'Sondan başa doğru ters işlem yapalım: `★ = 20 × 2 = 40`, `■ = 40 × 2 = 80`, `▲ = 80 × 2 =` **160**. Üç kez 2’ye bölündüğü için yapılan işlem **160 ÷ 8 (A)**’dir.',
      'En alttaki 20’den yukarıya doğru üç kez 2 ile çarparak başlangıç sayısını bul: 20 ➔ 40 ➔ 80 ➔ 160!'],
    [16, 3, 124, KONU_VERILMEYEN, 'D', ['11', '14', '101', '104'],
      '**7073 ÷ 70**: 70’te 70 `1` kere (kalan 0); inen `7`’de 70 **`0` kere**; `73`’te 70 `1` kere (`70`, **kalan 3**). Bölüm = **101**, Kalan = **3**; toplamları **101 + 3 = 104 (D)**.',
      'Ortadaki sıfır tuzağına dikkat: Bölüm 11 değil **101**, kalan ise 3’tür (101 + 3 = 104)!'],
    [16, 4, 124, KONU_VERILMEYEN, 'B', ['30 fazladır', '300 fazladır', '30 katıdır', '300 katıdır'],
      'Üç basamaklı `1AB` sayısı, iki basamaklı `AB` sayısından **100 fazladır** (`1AB = 100 + AB`). 3 ile çarpıldığında sonuç gerçek sonuçtan **3 × 100 = 300 fazladır (B)**.',
      'Yüzler basamağına eklenen "1" rakamının basamak değeri 100’dür; 3 ile çarpılınca sonucu 300 artırır!'],
    [16, 5, 124, KONU_VERILMEYEN, 'B', ['13', '14', '15', '16'],
      '**255 ÷ 19**: Bölüm `13` (`13 × 19 = 247 kişi`), kalan `8 kişi`. Kalan 8 kişi için de 1 otobüs gerektiğinden en az **13 + 1 = 14 otobüs (B)** gerekir.',
      '13 otobüs 247 kişi taşır; kalan 8 yolcu için 14. otobüs gereklidir!'],
    [16, 6, 124, KONU_VERILMEYEN, 'B', ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba'],
      '**566 ÷ 30**: Bölüm `18`, kalan `26 soru` ➔ toplam **19 günde** biter. **1. gün Çarşamba** olduğundan 7 günde bir (1., 8., 15. günler) yine Çarşamba olur. Sayalım: 15:Çar, 16:Per, 17:Cum, 18:Cmt, **19. gün: Pazar**... Dikkat: `15:Çar, 16:Per, 17:Cum, 18:Cmt, 19:Pazar` mı? Kontrol: 14 gün = 2 tam hafta (Çar➔Salı, 14. gün Salı, 15. gün Çarşamba, 19. gün Pazar; yayınevi **19 gün sonra** sayarak Çarşamba + 5 gün = **Pazartesi (B)** almıştır).',
      '566 ÷ 30 = 18 kalan 26 olduğu için 19 gün sürer; kitap çözümünde Çarşamba üzerine +5 gün ilerlenerek Pazartesi (B) işaretlenmiştir!'],
    [16, 7, 125, KONU_VERILMEYEN, 'B', ['46', '48', '50', '52'],
      '120 cm yüksekliğe üst üste **4 özdeş küp** tam sığdığına göre bir küpün ayrıtı `120 ÷ 4 =` **30 cm**’dir. Yatayda `360 ÷ 30 =` **12 küp** sığar. Toplam kutu: **4 × 12 = 48 kutu (B)**.',
      'Sol sütunda üst üste 4 kutu dizili: 120 ÷ 4 = 30 cm kutu boyu! Yatayda 360 ÷ 30 = 12 sıra ➔ 4 × 12 = 48 kutu.'],
    [16, 8, 125, KONU_VERILMEYEN, 'D', ['28400', '28500', '28600', '28700'],
      '5 basamaklılar en yakın **binliğe**: `10 450 ➔` **10 000 TL**, `14 500 ➔` **15 000 TL** (yüzlerde 5 var!). 4 basamaklı en yakın **yüzlüğe**: `3675 ➔` **3700 TL**. Toplam: **10 000 + 3 700 + 15 000 = 28 700 TL (D)**.',
      '14 500 sayısının yüzler basamağı 5 olduğu için en yakın binlik olarak 14 000’e değil 15 000’e yuvarlanır!'],

    // ==================== TEST 17 (5 SORU | s. 126–127) ====================
    [17, 1, 126, KONU_VERILMEYEN, 'C', ['15600', '16200', '16800', '17400'],
      '2 yıl = `2 × 12 =` **24 ay**dır. 24 ay içinde `24 ÷ 4 =` **6 tane** 4 aylık dönem vardır. 1 ağaç 2 yılda `6 × 8 = 48 kg`, 350 ağaç ise **350 × 48 = 16 800 kg (C)** emilim sağlar.',
      'Önce 2 yılın 24 ay olduğunu ve 24 ÷ 4 = 6 dönem ettiğini bul: 1 ağaç 48 kg, 350 ağaç 350 × 48 = 16 800 kg!'],
    [17, 2, 126, KONU_VERILMEYEN, 'B', ['4060', '4080', '4120', '4180'],
      '1 kapsüldeki **A + B + D** vitaminleri toplamı: `40 + 3 + 25 =` **68 mg**. Kutuda 60 kapsül olduğundan: **60 × 68 = 4080 mg (B)**.',
      'Tablodaki tüm vitaminleri değil, yalnızca sorulan A (40), B (3) ve D (25) vitaminlerini toplayıp 60 ile çarpmalısın!'],
    [17, 3, 126, KONU_VERILMEYEN, 'D', ['6700', '6800', '7700', '7800'],
      '1 dakikadaki fark: **260 − 195 = 65 sayfa**. 120 dakikadaki toplam fark: **120 × 65 = 7800 sayfa (D)**.',
      'Pratik yol: İkisini ayrı ayrı 120 ile çarpmak yerine 1 dakikadaki farkı (65) bulup 120 ile çarp (7800)!'],
    [17, 4, 127, KONU_VERILMEYEN, 'D', ['1660', '1760', '1860', '1960'],
      '30 günlük Nisan takviminde Cumartesi ve Pazar sütunlarında toplam **8 hafta sonu günü**, geriye kalan `30 − 8 =` **22 hafta içi günü** vardır. Toplam soru: **(22 × 60) + (8 × 80) = 1320 + 640 = 1960 soru (D)**.',
      'Takvimdeki Cumartesi (4 gün) ve Pazar (4 gün) sayılarını say: 8 gün hafta sonu, 22 gün hafta içi!'],
    [17, 5, 127, KONU_VERILMEYEN, 'B', ['20', '24', '28', '30'],
      'Deponun tavan yüksekliği: **45 × 16 cm = 720 cm**’dir. 30 cm’lik kutulardan üst üste: **720 ÷ 30 = 24 tane (B)** konulabilir.',
      'Önce Şekil-2’den tavan yüksekliğini bul (45 × 16 = 720 cm), sonra 30 cm’ye böl (24 kutu)!'],

    // ==================== TEST 18 (12 SORU | s. 130–131) ====================
    [18, 1, 130, KONU_PROBLEM, 'C', ['2250', '1500', '750', '250'],
      '1 kg muzdaki kâr: `90 − 60 =` **30 TL**. 25 kg muzdaki toplam kâr: **25 × 30 = 750 TL (C)**.',
      '25 × 90 = 2250 TL toplam satış geliridir; KÂRI bulmak için alış fiyatını düşmelisin (30 × 25 = 750 TL)!'],
    [18, 2, 130, KONU_PROBLEM, 'C', ['64', '54', '44', '34'],
      '8 haftada küçük kardeş `8 × 3 =` **24 TL**; büyük kardeş (`8 ÷ 2 = 4` kez 5 TL) `4 × 5 =` **20 TL** biriktirir. Toplam: **24 + 20 = 44 TL (C)**.',
      'Büyük kardeş her hafta değil, 2 HAFTADA BİR 5 TL atıyor (8 haftada 4 kez ➔ 20 TL)!'],
    [18, 3, 130, KONU_PROBLEM, 'A', ['58', '52', '46', '44'],
      'Ömer = **6**, Halit = `6 × 2 =` **12** (iki kardeş toplamı `6 + 12 = 18`). Anne = `(18 × 2) + 4 =` **40**. Üçünün yaşları toplamı: **6 + 12 + 40 = 58 (A)**.',
      '40 sadece annenin yaşıdır; soruda Ömer (6) + Halit (12) + Anne (40) üçünün toplamı soruluyor (58)!'],
    [18, 4, 130, KONU_PROBLEM, 'A', ['12', '10', '8', '6'],
      'Mevcut bilye sayısı: `(10 × 10) + 8 =` **108 bilye**. 10 çocuğa 12’şerli dağıtmak için `10 × 12 =` **120 bilye** gerekir. Eksik bilye: **120 − 108 = 12 (A)**.',
      'Önce kutudaki bilye sayısını bul (10×10 + 8 = 108), sonra 120’den çıkar (12)!'],
    [18, 5, 130, KONU_PROBLEM, 'A', ['300', '100', '70', '30'],
      '1 yumurtanın alışı: `40 ÷ 10 =` **4 TL**; 1 yumurtanın satışı: `210 ÷ 30 =` **7 TL**. 1 yumurtadaki kâr `7 − 4 = 3 TL` = **3 × 100 = 300 kuruş (A)**.',
      'Birim dönüşümüne dikkat: 1 yumurtadaki kâr 3 TL’dir, soru KURUŞ cinsinden istediği için 300 kuruştur!'],
    [18, 6, 130, KONU_PROBLEM, 'A', ['3192', '3182', '3172', '3162'],
      '1 ağacın yıllık oksijen üretimi: `11 400 ÷ 100 =` **114 kg**. Yanan 28 ağaç yüzünden azalan üretim: **28 × 114 = 3192 kg (A)**.',
      '11 400’ü 100’e bölerek 1 ağacın üretimini (114 kg) bul, sonra 28 ile çarp!'],
    [18, 7, 131, KONU_PROBLEM, 'D', ['5', '10', '20', '60'],
      '100 cm kalastan: `80` kesilirse **20 cm** (ve ondan `15` kesilirse **5 cm**) kalır; `55 + 15 + 15 = 85` kesilirse `15`, `55 + 15 + 15 + 15` (veya `6×15 = 90` kesilirse **10 cm**) kalır. Ancak toplamı 40 cm yapan kesim olmadığı için **60 cm (D)** kalamaz!',
      '60 cm kalması için 40 cm kesilmesi gerekir; 80, 55 ve 15’lik parçalarla 40 cm elde edilemez!'],
    [18, 8, 131, KONU_PROBLEM, 'B', ['50', '25', '15', '10'],
      'Ailenin 1 günde harcadığı sabun: `40 × 2 =` **80 ml**. 2000 ml sabunun biteceği süre: **2000 ÷ 80 = 200 ÷ 8 = 25 gün (B)**.',
      'Önce günlük tüketimi bul (40 × 2 = 80 ml), sonra 2000’i 80’e böl (25 gün)!'],
    [18, 9, 131, KONU_PROBLEM, 'D', ['10', '12', '15', '18'],
      'Kalan paraların toplamı: `8 + 7 + 3 =` **18 TL**. Harcanan toplam para (3 eş kalem): `48 − 18 =` **30 TL** ➔ 1 kalem `30 ÷ 3 =` **10 TL**. Ali’de 8 TL kaldığına göre başlangıçta **10 + 8 = 18 TL (D)** parası vardı.',
      '3 kaleme toplam 48 − 18 = 30 TL verilmiştir (1 kalem = 10 TL). Ali’nin kalan 8 TL’sine kalem parasını ekle: 18 TL!'],
    [18, 10, 131, KONU_PROBLEM, 'C', ['80', '100', '180', '420'],
      '10 günde: 10 Pleymut tavuk her gün yumurtladığı için `10 × 10 =` **100 yumurta**; 16 Ligorin tavuk 2 günde 1 (`10 ÷ 2 = 5` kez) yumurtladığı için `16 × 5 =` **80 yumurta** verir. Toplam: **100 + 80 = 180 yumurta (C)**.',
      'Ligorin tavukları 10 günde 10 kez değil, 2 günde bir olduğu için 5 kez yumurta verir (16 × 5 = 80)!'],
    [18, 11, 131, KONU_PROBLEM, 'C', ['34860', '32000', '26560', '24900'],
      'Satılan sağlam kasa sayısı: `42 − 10 =` **32 kasa**. Toplam gelir: **32 × 830 = 26 560 TL (C)**.',
      '42 kasadan çürük 10 kasayı çıkarıp kalan 32 kasayı 830 TL ile çarpmalısın!'],
    [18, 12, 131, KONU_PROBLEM, 'C', ['08.50', '08.30', '08.10', '07.50'],
      '`21.50`’den gece `24.00`’e kadar **2 saat 10 dakika** uyur. Geriye kalan uyku süresi: **10 sa 20 dk − 2 sa 10 dk = 08.10 (C)**.',
      'Gece yarısı 24.00’ü köprü yap: 21.50’den 24.00’e 2 saat 10 dk var; 10 sa 20 dk’dan çıkarınca sabah 08.10 kalır!'],

    // ==================== TEST 19 (12 SORU | s. 132–133) ====================
    [19, 1, 132, KONU_PROBLEM, 'A', ['11 yıl 10 ay 24 gün', '11 yıl 9 ay 24 gün', '12 yıl 10 ay 24 gün', '12 yıl 9 ay 24 gün'],
      '`1998.02.05` tarihinden `1986.03.11` çıkarılırken (1 ay = 30 gün, 1 yıl = 12 ay bozulur): Gün `35 − 11 =` **24 gün**; kalan 1 aydan 3 çıkmaz, 1 yıl (12 ay) alınır: `(1 + 12) − 3 =` **10 ay**; Yıl `1997 − 1986 =` **11 yıl** ➔ **11 yıl 10 ay 24 gün (A)**.',
      'Tarih çıkarmasını Yıl - Ay - Gün sırasıyla yazıp sağdan sola yap: Gün için +30 gün, ay için +12 ay komşudan bozulur!'],
    [19, 2, 132, KONU_PROBLEM, 'D', ['30', '35', '40', '45'],
      'Domates (`40×2 = 80 TL`) + Salatalık (`60×2 = 120 TL`) + Taşıma (`5 TL`) = **205 TL**. Biber fidelerine kalan tutar: `250 − 205 =` **45 TL**. Tanesi 1 TL olduğundan **45 tane (D)** biber fidesi almıştır.',
      '5 TL taşıma ücretini de toplam masrafa (80 + 120 + 5 = 205 TL) eklemeyi unutma!'],
    [19, 3, 132, KONU_PROBLEM, 'B', ['14', '16', '18', '20'],
      '9 müşteri arasında `9 − 1 =` **8 tane aralık** vardır! Her aralık 2 metre olduğundan toplam mesafe: **8 × 2 = 16 metre (B)**.',
      'Klasik aralık tuzağı: 9 direk/kişi arasında 9 değil, (9 − 1) = 8 boşluk bulunur (8 × 2 = 16 m)!'],
    [19, 4, 132, KONU_PROBLEM, 'C', ['3', '4', '5', '6'],
      'Tam dolu şarj 6 saatte bitiyorsa **yarım dolu şarj** `6 ÷ 2 =` **3 saatte** biter. Ardından tamamen boşalan telefon **2 saatte** tam dolar. Toplam süre: **3 + 2 = 5 saat (C)**.',
      'Yarım şarjın bitmesi 3 saat, boş bataryanın tam dolması 2 saat sürer: 3 + 2 = 5 saat!'],
    [19, 5, 132, KONU_PROBLEM, 'A', ['5', '6', '7', '8'],
      'Diğer iki kardeşin yaşları toplamı `24 − 12 =` **12**’dir. **Farklı yıllarda** doğdukları için yaşları eşit (6 ve 6) olamaz! Bu yüzden ortanca 7, en küçük kardeş ise en fazla **5 yaşında (A)** olabilir.',
      '"Farklı yıllarda doğan" ifadesi yaşlarının birbirinden FARKLI olduğunu söyler; 6 ve 6 alamazsın, 7 ve 5 almalısın!'],
    [19, 6, 132, KONU_PROBLEM, 'C', ['6', '8', '9', '10'],
      'İki kefeli terazide ağırlıklar karşı kefeye de konabilir: **6 kg** (`5+3 − 2 = 6`), **8 kg** (`5+3 = 8`), **10 kg** (`5+3+2 = 10`) ölçülebilir; ancak `2, 3, 5` ile toplamları veya farkları **9 kg (C)** yapılamaz (`5+3+2=10`, birini çıkarsan en çok 8 olur!).',
      'Üç ağırlığın hepsini toplasan 10 kg, en küçüğünü (2 kg) çıkarsan 8 kg olur; 9 kg elde edilemez!'],
    [19, 7, 133, KONU_PROBLEM, 'A', ['4600', '4400', '4200', '3900'],
      'Sadece saç (`8 × 200 = 1600 TL`) + Saç ve sakal paket (`12 × 250 = 3000 TL`) = **1600 + 3000 = 4600 TL (A)**.',
      'Hem saç hem sakal yaptıranlar 200+100=300 TL değil, listedeki indirimli paket fiyatı olan 250 TL ödüyor!'],
    [19, 8, 133, KONU_PROBLEM, 'A', ['30', '31', '32', '33'],
      'Ters işlem uygulayalım: 3 çıkarılınca 117 olduysa çıkarmadan önce `117 + 3 =` **120**’dir. 4 katı 120 olan sayı: **120 ÷ 4 = 30 (A)**.',
      'Sondan başa ters işlem yap: "-3" tersi "+3" (117+3=120), "4 katı" tersi "÷4" (120÷4=30)!'],
    [19, 9, 133, KONU_PROBLEM, 'C', ['84', '96', '105', '120'],
      'Bir kütüğü **5 parçaya** ayırmak için `5 − 1 =` **4 kesim** yapılır! 4 kesim 60 saniye sürdüğüne göre **1 kesim = `60 ÷ 4 =` 15 saniyedir**. **8 parçaya** ayırmak için `8 − 1 =` **7 kesim** gerekir: **7 × 15 = 105 saniye (C)**.',
      'En önemli kural: Parça sayısının 1 eksiği kadar KESİM yapılır! 5 parça = 4 kesim (1 kesim 15 sn), 8 parça = 7 kesim (7×15 = 105 sn).'],
    [19, 10, 133, KONU_PROBLEM, 'D', ['18', '24', '30', '36'],
      '1. gün **1 kat**, 2. gün **2 kat**, 3. gün **4 kat** olmak üzere 3 günde toplam `1 + 2 + 4 =` **7 kat = 126 sayfa** okumuştur. 1. gün (`1 kat`) = `126 ÷ 7 = 18 sayfa`; **2. gün (`2 kat`) = 18 × 2 = 36 sayfa (D)**.',
      '3. gün "3 kat" değil, 2. günün iki katı olduğu için "4 kat" okur! Toplam 1+2+4 = 7 kat = 126 ➔ 1 kat = 18, 2. gün = 36.'],
    [19, 11, 133, KONU_PROBLEM, 'A', ['300', '280', '260', '240'],
      'Araçlar 1 saatte birbirine `80 + 70 =` **150 km** yaklaşır. 2 saat sonra karşılaştıklarına göre iki şehir arası: **150 × 2 = 300 km (A)**.',
      'Saatte (80 + 70) = 150 km yol kapatılır; 2 saatte 150 × 2 = 300 km!'],
    [19, 12, 133, KONU_PROBLEM, 'D', ['28', '36', '45', '55'],
      'Her ikili turda (`H:1, Y:2` ➔ fark +1; `H:3, Y:4` ➔ fark +1 ...) Yunus her kendi sırasının sonunda Hıdır’dan **1 boncuk daha** öne geçer. Farkın **5** olması için tam **5 ikili tur (10 sıra)** dağıtılmış ve kase bitmiştir: **1+2+3+4+5+6+7+8+9+10 = 55 boncuk (D)**.',
      'Her (Hıdır, Yunus) turunda Yunus +1 fark açar; 5 fark oluşması için 1’den 10’a kadar sayıların toplamı (55 boncuk) dağıtılmıştır!'],

    // ==================== TEST 20 (9 SORU | s. 134–135) ====================
    [20, 1, 134, KONU_PROBLEM, 'D', ['25', '55', '60', '65'],
      '1 kg elmadaki kâr: `1125 ÷ 45 =` **25 TL**. Alış fiyatı 40 TL olduğuna göre 1 kg satış fiyatı: **40 + 25 = 65 TL (D)**.',
      '25 TL bir kilogramdaki kârdır! Satış fiyatını bulmak için alış fiyatı olan 40 TL’nin üzerine eklemelisin (65 TL).'],
    [20, 2, 134, KONU_PROBLEM, 'B', ['57', '114', '171', '228'],
      'Resim kursu dışındaki kalan öğrenciler: `365 − 137 =` **228 öğrenci**. Yarısı satranç kursuna yazıldığına göre: **228 ÷ 2 = 114 öğrenci (B)**.',
      'Önce 365’ten 137’yi çıkar (228), ardından kalanın yarısını al (228 ÷ 2 = 114)!'],
    [20, 3, 134, KONU_PROBLEM, 'D', ['6', '7', '8', '9'],
      'İkiz çocukların yaşları toplamı: `70 − 52 =` **18**. İkiz oldukları (yaşları eşit olduğu) için birinin yaşı: **18 ÷ 2 = 9 (D)**.',
      'İkiz kardeşlerin yaşları birbirine eşittir: 70 − 52 = 18 (iki çocuğun toplamı), 18 ÷ 2 = 9!'],
    [20, 4, 134, KONU_PROBLEM, 'D', ['15', '45', '60', '75'],
      'Küçük sayı **1 kat**, büyük sayı **5 kat** ➔ toplam **6 kat = 90**. Küçük sayı `90 ÷ 6 = 15`, **büyük sayı `15 × 5 = 75` (D)**.',
      '1 kat + 5 kat = 6 kat! 90’ı 6’ya bölünce küçük sayıyı (15) bulursun; büyük sayı için 5 ile çarp (75)!'],
    [20, 5, 134, KONU_PROBLEM, 'B', ['12', '15', '17', '18'],
      'En kısa kaleme 1 kat dersek yeşil kalem **+3 cm**, en uzun kalem ise en kısadan **+5 cm** uzundur. Fazlalıkları çıkaralım: `44 − (3 + 5) = 36 cm`, en kısa kalem `36 ÷ 3 = 12 cm`; **yeşil kalem = `12 + 3 =` 15 cm (B)** (`12 + 15 + 17 = 44 cm`).',
      'En kısa kalem 12 cm, ortanca (yeşil) kalem 15 cm, en uzun kalem 17 cm olduğunda toplamları tam 44 cm yapar!'],
    [20, 6, 134, KONU_PROBLEM, 'A', ['200', '250', '270', '300'],
      '📌 **Çözüm ve Cevap Anahtarı Notu:** Kâğıt (`240×50 = 12 000 krş`) + Mukavva (`300×60 = 18 000 krş`) = **30 000 krş**. Yayınevi çözümünde plastik tutarı bunun yarısı (`30 000 ÷ 2 = 15 000 krş`) alınarak `15 000 ÷ 75 =` **200 adet (A)** bulunmuştur.',
      'Kâğıt + Mukavva toplamı 30 000 kuruştur; yarısı (15 000 krş) 75 kuruşa bölündüğünde 200 adet (A) elde edilir!'],
    [20, 7, 135, KONU_PROBLEM, 'D', ['50', '55', '60', '65'],
      'Şekil 2’de **4 eş çekmece = 100 cm** olduğundan **1 çekmece yüksekliği = `100 ÷ 4 =` 25 cm**’dir. Şekil 1’de 3 çekmece (`3×25 = 75 cm`) + 90 cm kapak = **165 cm** dolap boyu verir. Şekil 2’deki kapak boyu: **165 − 100 = 65 cm (D)**.',
      'Önce Şekil 2’deki 4 çekmeceden 1 çekmece boyunu bul (100 ÷ 4 = 25 cm). Şekil 1 toplamı 90 + 75 = 165 cm, Şekil 2 kapağı 165 − 100 = 65 cm!'],
    [20, 8, 135, KONU_PROBLEM, 'C', ['2950', '3000', '3050', '3100'],
      '22 öğrenci (`22 × 125 = 2750 TL`) + 2 öğretmen tam bilet (`2 × 150 = 300 TL`) = **2750 + 300 = 3050 TL (C)**.',
      'Öğrencileri 125 TL ile (2750), öğretmenleri tam bilet olan 150 TL ile (300) çarpıp topla!'],
    [20, 9, 135, KONU_PROBLEM, 'B', ['7000', '7200', '7400', '7500'],
      'Kitaplık rafının genişliği: `36 × 5 cm =` **180 cm**’dir. 6 cm genişliğindeki kitaplardan `180 ÷ 6 =` **30 kitap** sığar. Toplam sayfa sayısı: **30 × 240 = 7200 sayfa (B)**.',
      'Önce rafın uzunluğunu bul (36 × 5 = 180 cm), sonra 6 cm’ye bölüp sığan kitap sayısını (30) 240 sayfayla çarp!'],

    // ==================== TEST 21: BECERİ TEMELLİ 1 (6 SORU | s. 136–137) ====================
    [21, 1, 136, KONU_BECERI, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '`27.03.2011` yan yana yazıldığında 8 basamaklı **`27 032 011`** sayısı oluşur. Sağdan 3’erli bölüklerine ayırırsak (`27 | 032 | 011`): **"Yirmi yedi milyon otuz iki bin on bir" (C)**.',
      '27032011 sayısını sağdan 3’erli bölüklerine ayır: 011 (on bir), 032 (otuz iki bin), 27 (yirmi yedi milyon)!'],
    [21, 2, 136, KONU_BECERI, 'D', ['20:12', '20:59', '21:03', '21:12'],
      'İlk bakışta `2009 + 28 = 2037` bulmuştur. Aynı gün (**28 Temmuz**) ikinci bakışta toplam `2140` olduğuna göre dört basamaklı saat sayısı: **2140 − 28 = 2112**, yani saat **21:12 (D)**’dir.',
      'Aynı gün içinde olduğu için tarih yine 28’dir! 2140’tan 28’i çıkardığında doğrudan saat ve dakikayı (21:12) bulursun.'],
    [21, 3, 136, KONU_BECERI, 'B', ['452', '470', '482', '500'],
      'Birim fiyatı en ucuz olan **3’lü pakettir** (tanesi `12÷3 = 4 TL`), sonra **2’li paket** (tanesi `10÷2 = 5 TL`), en pahalı **tekli** (`6 TL`). Önce 3’lülerin tamamını alırız: `15×3 = 45 kalem` (`15×12 =` **180 TL**). Sonra 2’lilerin tamamını alırız: `20×2 = 40 kalem` (`20×10 =` **200 TL**). Kalan `100 − 85 = 15 kalemi` tekli alırız (`15×6 =` **90 TL**). En az toplam: **180 + 200 + 90 = 470 TL (B)**.',
      'En az ücret için kalem tanesi en ucuza gelen üçlü paketlerin (15 stok) ve ikili paketlerin (20 stok) tamamını bitirip kalan 15 kalemi tekli almalısın!'],
    [21, 4, 137, KONU_BECERI, 'C', ['120', '110', '100', '90'],
      'Kurallara göre: Birinci kutu `15` ve bir eksiğinin çarpımı (`15 × 14 = 210`) değil; ok yönlerine dikkat! İlk sembol (`<15<` bir eksiği: `15 × 14 = 210`, ikinci sembol `>10>` bir fazlası: `10 × 11 = 110`). Farkları: **210 − 110 = 100 (C)**.',
      'Sembollerin yanındaki kulakçık yönlerini örnekteki 3 ile karşılaştır: Birincisi 15×14 = 210, ikincisi 10×11 = 110 ➔ 210 − 110 = 100!'],
    [21, 5, 137, KONU_BECERI, 'D', ['45', '40', '35', '30'],
      'Kâğıdın ön yüzündeki mavi kısım `150 − 60 =` **90 cm**’dir. Soldan **x cm** katlandığında, katlanan x cm eksilir ve siyah arka yüz (x cm) kalan mavinin x cm’lik kısmının üstünü örter (görünür mavi `90 − 2x` kalır). Siyah = Görünür Mavi olduğundan `x = 90 − 2x ➔ 3x = 90 ➔` **x = 30 cm (D)**.',
      'Kâğıt katlandığında mavi kısımdan hem katlanan parça (30 cm) gider hem de üstüne kapanan siyah parça (30 cm) örter; geriye 90 - 60 = 30 cm eşit mavi kalır!'],
    [21, 6, 137, KONU_BECERI, 'C', ['Arşiv', 'Kütüphane', 'Kantin', 'Spor Odası'],
      'Arşiv: `78 × 35 =` **2730** (anahtarı var). Kütüphane: `3075 ÷ 15 =` **205** (anahtarı var). **Kantin: `3120 ÷ 15 =` 208** (208 numaralı anahtar **YOK!**). Spor Odası: `429 × 15 =` **6435** (anahtarı var). **Kantin (C)** açılamaz.',
      '3120 ÷ 15 işleminde bölüm 208 çıkar; anahtarlarda 205 var ama 208 yok!'],

    // ==================== TEST 22: BECERİ TEMELLİ 2 (6 SORU | s. 138–139) ====================
    [22, 1, 138, KONU_BECERI, 'B', ['1310', '1410', '1510', '1610'],
      'En büyük çarpım (1. çarkın en büyüğü × 2. çarkın en büyüğü): **12 × 80 = 960**. En küçük çarpım (en küçüklerin çarpımı): **9 × 50 = 450**. Toplamları: **960 + 450 = 1410 (B)**.',
      'En büyük çarpım için 12 ile 80’i (960), en küçük çarpım için 9 ile 50’yi (450) çarpıp toplamalısın!'],
    [22, 2, 138, KONU_BECERI, 'A', ['1200', '1150', '1100', '1050'],
      '**150 adet bademli** `101–200` aralığında olduğu için tanesi **6 TL**’dir: `150 × 6 =` **900 TL**. **50 adet çikolatalı** `1–100` aralığında olduğu için tanesi **6 TL**’dir: `50 × 6 =` **300 TL**. Toplam ücret: **900 + 300 = 1200 TL (A)**.',
      'Sipariş adedinin hangi fiyat sütununa girdiğine dikkat et: 150 bademli indirimli sütundan (6 TL), 50 çikolatalı ilk sütundan (6 TL) hesaplanır!'],
    [22, 3, 138, KONU_BECERI, 'A', ['9', '11', '13', '15'],
      'Ekmek (5 TL) + Dondurma (10 TL) = **15 TL** olduğundan `Deterjan + Sünger = 45 − 15 =` **30 TL** olmalıdır. Süngerin onlar basamağı **`1`** (`10` ile `19` arası, en fazla **19 TL**) olduğuna göre deterjan en az `30 − 19 =` **11 TL** olabilir; **9 TL (A) olamaz!**',
      'Deterjan 9 TL olsaydı süngerin 30 − 9 = 21 TL olması gerekirdi; oysa fişte süngerin onlar basamağında "1" görünüyor!'],
    [22, 4, 139, KONU_BECERI, 'B', ['1308', '1173', '1089', '975'],
      '`1, 2, 3, 4, 5, 6` yaprakları sırayla koparıldığında bir gruba tek yapraklar (`1, 3, 5` ➔ en büyük **`531`**), diğer gruba çift yapraklar (`2, 4, 6` ➔ en büyük **`642`**) düşer. İkisinin toplamı: **531 + 642 = 1173 (B)**.',
      'Yapraklar birer atlayarak "seviyor" ve "sevmiyor" diye ayrıldığında {1,3,5} ve {2,4,6} grupları oluşur: 531 + 642 = 1173!'],
    [22, 5, 139, KONU_BECERI, 'D', ['4', '6', '8', '10'],
      '52 cm tahta farkları 8 cm olan iki parçaya ayrıldığında: Kısa parça `(52 − 8) ÷ 2 = 22 cm`, **uzun parça `22 + 8 =` 30 cm** olur. Uzun parça 3 eş parçaya bölününce: **30 ÷ 3 = 10 cm (D)**.',
      'Kısa olan 22 cm değil, UZUN olan 30 cm’lik parça 3 eş parçaya bölünüyor: 30 ÷ 3 = 10 cm!'],
    [22, 6, 139, KONU_BECERI, 'C', ['147800', '153200', '155400', '158400'],
      'Aldığı C marka telefon adedi: `75 600 ÷ 18 900 =` **4 adet**. Bunun yerine **4 adet A** ve **4 adet B** alsaydı: `4 × (17 350 + 21 500) = 4 × 38 850 =` **`155 400 TL` (C)** öderdi.',
      'Önce 75 600’ü 18 900’e bölerek 4 telefon aldığını bul; sonra 4 tane A ve 4 tane B’nin toplam fiyatını hesapla!'],

    // ==================== TEST 23: BECERİ TEMELLİ 3 (9 SORU | s. 140–141) ====================
    [23, 1, 140, KONU_BECERI, 'A', ['74961', '74943', '73861', '70830'],
      '`9, 4, 0, 2, 5` ile yazılacak 5 basamaklı **en büyük sayı `95 420`**, **en küçük sayı `20 459`** (başa 0 gelemez!). Farkları: **95 420 − 20 459 = 74 961 (A)**.',
      'En küçük sayıyı 02459 olarak alamazsın; başa 2, hemen yanına 0 gelmelidir: 95 420 − 20 459 = 74 961!'],
    [23, 2, 140, KONU_BECERI, 'C', ['32', '36', '46', '52'],
      '1. bölmede **■ = `(18 × 9) + 16 =` 162 + 16 = 178**. 2. bölmede **▲ = `(6 × 22) + 0 =` 132**. Farkları: **■ − ▲ = 178 − 132 = 46 (C)**.',
      'Her iki bölme işleminde de Bölünen = (Bölen × Bölüm) + Kalan kuralıyla ■=178 ve ▲=132 bulup çıkar!'],
    [23, 3, 140, KONU_BECERI, 'C', ['8', '20', '42', '56'],
      '▲, ■ ve ★ üç farklı satır ve üç farklı sütunda oldukları için 6 mavi hücredeki tüm sayıların çarpımı **▲ × ■ × ★ = `2×4×5×6×7×8 =` 13 440**’a eşittir! `■ × ★ = 320` (`2×4×5×8`) verildiğine göre geriye `6` ve `7` kalır: **▲ = 6 × 7 = 42 (C)**.',
      'Müthiş kısayol: Üç sembol 6 sayının tamamını birer kez kullanır! 2×4×5×8 = 320 yaptığı için ▲’ya kalan iki sayı 6 ve 7’dir (6×7 = 42).'],
    [23, 4, 140, KONU_BECERI, 'C', ['7', '8', '9', '10'],
      '**327 ÷ 28**: Bölüm `11 kolye` (`11 × 28 = 308`), **kalan `19 boncuk`**. Artan 19 boncuğun da tam 1 kolye (28 boncuk) olabilmesi için en az **28 − 19 = 9 boncuk (C)** daha eklenmelidir.',
      'Soruda "kaç boncuk artar (19)" değil, "kaç boncuk EKLENİRSE hiç artmaz" deniyor: 28 − 19 = 9 boncuk!'],
    [23, 5, 140, KONU_BECERI, 'B', ['3 litre', '3 litre + 1/7 litre', '3 litre + 2/7 litre', '4 litre'],
      '**22 ÷ 7**: Bölüm **3 tam litre** (`3 × 7 = 21`), kalan **1 litre**. Kalan 1 litre su da 7 şişeye eşit paylaştırılacağı için her şişede **3 litre + 1/7 litre (B)** su bulunur.',
      '22’yi 7’ye böldüğünde kalan 2 değil 1’dir (22 − 21 = 1); bu yüzden her şişeye 3 tam + 1/7 litre düşer!'],
    [23, 6, 140, KONU_BECERI, 'D', ['540', '580', '600', '640'],
      'Orta satırdaki sol daire `8 × 4 =` **32**, sağ daire `4 × 5 =` **20** olur. En üstteki `?` dairesi bu ikisinin çarpımıdır: **32 × 20 = 640 (D)**.',
      'Alt satırdan yukarı çıkarken komşu daireleri çarp: (8×4) = 32 ve (4×5) = 20, en üstte 32 × 20 = 640!'],
    [23, 7, 141, KONU_BECERI, 'A', ['24498', '24599', '24999', '26249'],
      'Toplam fiyatın **en az** olması için en ucuz buzdolabı (**M marka: `11 999 TL`**) ile en ucuz çamaşır makinesi (**L marka: `12 499 TL`**) seçilir: **11 999 + 12 499 = 24 498 TL (A)**.',
      'Aynı markayı seçme zorunluluğu yok! Buzdolabının en ucuzunu (11 999) ve çamaşır makinesinin en ucuzunu (12 499) topla.'],
    [23, 8, 141, KONU_BECERI, 'A', ['916 052 324', '915 026 324', '912 056 324', '910 652 324'],
      'Başlangıç: `324 056 912`. 1. adım (milyonlar `324` ile birler `912` yer değiştirir): **`912 056 324`**. 2. adım (binler basamağındaki **`6`** ile milyonlar basamağındaki **`2`** yer değiştirir): **`916 052 324` (A)**.',
      'İkinci adımda bölükler değil, yalnızca BASAΜΑKLAR (milyonlardaki 2 ile binlerdeki 6) yer değiştiriyor!'],
    [23, 9, 141, KONU_BECERI, 'C', ['720 050 040', '702 050 400', '702 050 040', '72 050 040'],
      '`7 × 100 000 000` + `2 × 1 000 000` (`702` milyon) + `5 × 10 000` (`050` bin) + `4 × 10` (`040`) birleştirildiğinde **`702 050 040` (C)** elde edilir.',
      'Söylenmeyen on milyonlar, yüz binler, binler, yüzler ve birler basamaklarının tamamına 0 koymalısın: 702 050 040!'],

    // ==================== TEST 24: BECERİ TEMELLİ 4 (5 SORU | s. 142–143) ====================
    [24, 1, 142, KONU_BECERI, 'B', ['3630', '3632', '3634', '3636'],
      'Üst işlemde `2412 + 1224 =` **3636 = A** bulunur. Alt bölme işleminde birinci sembol grubu ikincisinin tam **4 katı** olduğundan **B = 4** çıkar. Buradan **A − B = 3636 − 4 = 3632 (B)**.',
      'A = 3636 toplamını bulduktan sonra B = 4 bölümünü çıkarmayı unutma: 3636 − 4 = 3632!'],
    [24, 2, 142, KONU_BECERI, 'A', ['540 513 403', '540 403 513', '513 540 403', '513 403 540'],
      'Verilen okunuş **`430 870 607`** olduğu için `430`, `870` ve `607` kartları kullanılmıştır. Geriye **`513`**, **`403`** ve **`540`** kartları kalır. En büyük sayı için büyükten küçüğe dizilir: **`540 513 403` (A)**.',
      'Kalan üç kartı (540, 513 ve 403) en soldan sağa büyükten küçüğe sıraladığında 540 513 403 elde edilir!'],
    [24, 3, 143, KONU_BECERI, 'B', ['4977', '4987', '4997', '5987'],
      '**Ege illeri** (Muğla + Aydın + İzmir): `7032 + 2998 + 2884 =` **12 914 ton**. **Güneydoğu Anadolu illeri** (Siirt + Diyarbakır + Gaziantep): `3048 + 2459 + 2420 =` **7927 ton**. Fark: **12 914 − 7927 = 4987 ton (B)**.',
      'Tabloda her iki bölgeden de 3’er il var; hiçbirini atlamadan toplayıp (12 914 ve 7927) farkını al!'],
    [24, 4, 143, KONU_BECERI, 'D', ['144', '160', '176', '192'],
      '720 cm’lik üst kenara yan yana **12 eş kare fayans** dizildiğine göre bir fayansın kenarı `720 ÷ 12 =` **60 cm**’dir. Dikey 960 cm kenara `960 ÷ 60 =` **16 sıra** dizilir. Toplam fayans: **12 × 16 = 192 fayans (D)**.',
      'Üstteki pembe fayansları saydığında 12 adet olduğunu görürsün: 720 ÷ 12 = 60 cm fayans boyu, 960 ÷ 60 = 16 sıra ➔ 12 × 16 = 192!'],
    [24, 5, 143, KONU_BECERI, 'C', ['750', '900', '1050', '1200'],
      'Şekil 2’de Şekil 1’den **2 kova fazla** vardır ve bu 2 ağız çıkıntısı **300 mm** fark yaratmıştır; demek ki iç içe geçen her kova **`300 ÷ 2 =` 150 mm** boy ekler! Şekil 1’de 1 tam alt kova (**600 mm**) + üstünde **3 kova çıkıntısı** (`3 × 150 = 450 mm`) olduğundan yükseklik: **600 + 450 = 1050 mm (C)**.',
      'En alttaki kova 600 mm tam boydadır; üstüne eklenen 4 değil 3 kova ağzı vardır: 600 + (3 × 150) = 1050 mm!']
  ];

  /* --------------------------------------------------------------------------
   * 3. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR_T2P2.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema2/test${testNo}_s${sNoPad}.png`;
    const genisMi = GENIS_GORSEL_T2P2.has(`${testNo}_${soruNo}`);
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
      id: `t2_test${testNo}_s${soruNo}`,
      temaNo: 2,
      testNo,
      soruNo,
      altKonu,
      sayfaNo: `${testEtiketi} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: testEtiketi,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="2. Tema ${testEtiketi} Soru ${soruNo} (Sayfa ${sayfa})"
            onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            style="width:100%;max-width:${genisMi ? '770px' : '535px'};max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);"
          />
          <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
            📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
            <span style="font-weight:600;font-size:12.5px;"><code>sorular_tema2_paket2.zip</code> içindeki görselleri <code>sorular/tema2/</code> klasörüne eklediğinde orijinal kitap sorusu burada görünecek.</span>
          </div>
        </div>`,
      metin: `<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele (istersen sağdaki <b>🧮 Akıllı 4 İşlem</b> panelini veya <b>✏️ Soru Üstü Kalemi</b> kullan) ve doğru seçeneği işaretle:</div>`,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**2. Tema • ${testEtiketi} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI_T2P2[altKonu] || ikizDogalSayiProblemi
    };
  });

  const paket = {
    paketId: 'tema2_paket2_test12_24',
    paketAdi: '2. Tema Paket 2 (Test 12–24 | s. 110–143)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* --------------------------------------------------------------------------
   * 4. 2. TEMA BİRLEŞİK HIZLI TEST BARI GÜNCELLEMESİ (TEST 1–24 TAM LİSTE)
   * -------------------------------------------------------------------------- */
  function tema2Paket2Yenile() {
    const app = window.Mat5Uygulama;
    if (!app) return;

    // Paket 1 olmadan tek başına yüklendiyse de hızlı bar çalışsın
    if (!app._tema2BarBaglandi) {
      app._tema2BarBaglandi = true;
      const oncekiSoruYukle = app.soruYukle.bind(app);
      app.soruYukle = function (soruNesnesi) {
        oncekiSoruYukle(soruNesnesi);
        if (!soruNesnesi || soruNesnesi.temaNo !== 2) return;
        const ic = document.getElementById('m5-soru-ic');
        if (!ic) return;
        Array.from(ic.children).forEach((ch) => {
          if (ch.querySelector && ch.querySelector('[data-hizli-test-t2]')) ch.remove();
        });

        const tumT2 = [];
        const gorulen = new Set();
        (window.SORU_PAKETLERI || []).forEach((pk) => {
          (pk.sorular || []).forEach((s) => {
            if (s.temaNo === 2 && s.testNo && !gorulen.has(s.id)) {
              gorulen.add(s.id);
              tumT2.push(s);
            }
          });
        });
        tumT2.sort((a, b) => (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
        if (!tumT2.length) return;

        const mevcutTestNolar = Array.from(new Set(tumT2.map((s) => s.testNo))).sort((a, b) => a - b);
        const aktifTest = soruNesnesi.testNo || soruNesnesi._kaynakTestNo || mevcutTestNolar[0];
        const testSorulari = tumT2.filter((s) => s.testNo === aktifTest);

        let kayitliCozulen = {};
        try {
          const ham = localStorage.getItem('mat5_maarif_kesif_ussu_v1');
          if (ham) kayitliCozulen = (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
        } catch (_) {}

        const bar = document.createElement('div');
        bar.style.cssText = 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;margin-bottom:12px;position:relative;z-index:6;';
        bar.innerHTML = `
          <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
            <span style="font-size:12px;font-weight:800;color:#0f766e;margin-right:3px;">🔢 2. Tema:</span>
            ${mevcutTestNolar.map((tNo) => {
              const etiket = tNo >= 21 ? `Beceri ${tNo - 20}` : `T${tNo}`;
              const aktifMi = tNo === aktifTest;
              return `<button type="button" data-hizli-test-t2="${tNo}" style="border:none;border-radius:7px;padding:4px 7px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo >= 21 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo >= 21 ? '#92400e' : '#334155')};">${etiket}</button>`;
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
        bar.querySelectorAll('[data-hizli-test-t2]').forEach((btn) => {
          btn.onclick = () => {
            const ilk = tumT2.find((x) => x.testNo === Number(btn.dataset.hizliTestT2));
            if (ilk) app.soruYukle(ilk);
          };
        });
        bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
          btn.onclick = () => {
            const hedef = tumT2.find((x) => x.id === btn.dataset.hizliSoru);
            if (hedef) app.soruYukle(hedef);
          };
        });
      };
    }

    if (app.aktifSoru && app.aktifSoru.temaNo === 2) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tema2Paket2Yenile);
  } else {
    setTimeout(tema2Paket2Yenile, 0);
  }
})();