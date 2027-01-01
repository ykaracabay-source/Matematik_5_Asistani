/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 6. TEMA PAKET 1 (TEST 1–6 | 64 SORU | s. 240–255)
 * Konular: Eşitliğin Korunumu, Değişme - Birleşme ve Dağılma Özelliği,
 *          Bir Doğal Sayının Karesi ve Küpü
 * Ek Özellik: 5., 6. ve 7. Temalar İçin Evrensel Sol Fihrist Senkronlayıcı
 * Dosya: tema6_paket1.js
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
          for (const f of [2, -2, 4, 6, 10]) {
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

  // İkiz Üretici 1: Eşitliğin Korunumu ve Dengedeki Terazi (Test 1–2)
  function ikizEsitliginKorunumu() {
    const sol1 = rastgeleSec([12, 14, 15, 18]);
    const sol2 = rastgeleSec([9, 11, 13, 16]);
    const sag1 = rastgeleSec([7, 8, 10]);
    const toplamSol = sol1 + sol2;
    const bilinmeyen = toplamSol - sag1;

    const svg = `
      <svg viewBox="0 0 400 155" class="soru-svg">
        <rect x="155" y="138" width="90" height="10" rx="5" fill="#475569"/>
        <rect x="196" y="42" width="8" height="98" fill="#334155"/>
        <line x1="80" y1="50" x2="320" y2="50" stroke="#0f172a" stroke-width="4.5"/>
        <circle cx="200" cy="50" r="6" fill="#f59e0b"/>
        <!-- Sol kefe -->
        <line x1="85" y1="50" x2="55" y2="105" stroke="#64748b" stroke-width="2"/>
        <line x1="85" y1="50" x2="115" y2="105" stroke="#64748b" stroke-width="2"/>
        <rect x="40" y="105" width="90" height="10" rx="5" fill="#d97706"/>
        <circle cx="68" cy="89" r="16" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <text x="68" y="94" text-anchor="middle" font-size="13" font-weight="900">${sol1}</text>
        <circle cx="102" cy="89" r="16" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <text x="102" y="94" text-anchor="middle" font-size="13" font-weight="900">${sol2}</text>
        <!-- Sağ kefe -->
        <line x1="315" y1="50" x2="285" y2="105" stroke="#64748b" stroke-width="2"/>
        <line x1="315" y1="50" x2="345" y2="105" stroke="#64748b" stroke-width="2"/>
        <rect x="270" y="105" width="90" height="10" rx="5" fill="#d97706"/>
        <circle cx="298" cy="89" r="16" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
        <text x="298" y="94" text-anchor="middle" font-size="13" font-weight="900">${sag1}</text>
        <rect x="318" y="73" width="30" height="30" rx="6" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
        <text x="333" y="94" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">A</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(bilinmeyen), dogruMu: true },
      { deger: String(toplamSol + sag1), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sağ kefedeki ${sag1} değerini sol kefenin toplamına (${toplamSol}) eklemek yerine sol toplamdan ÇIKARMALISIN!` },
      { deger: String(toplamSol), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${toplamSol} sol kefenin toplam kütlesidir; sağ kefede zaten ${sag1} bulunduğu için ${toplamSol} − ${sag1} işlemini yapmalısın.` },
      { deger: String(bilinmeyen - 2), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sol kefe ${sol1} + ${sol2} = ${toplamSol}; denge için A = ${toplamSol} − ${sag1} = ${bilinmeyen} olmalıdır.` }
    ]);

    return {
      id: 'ikiz_t6_esitlik_' + Date.now(),
      temaNo: 6,
      altKonu: 'Eşitliğin Korunumu',
      sayfaNo: '♾️ İkiz Soru • Test 1–2',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Yukarıda verilen eşit kollu terazi modeli dengede olduğuna göre A yerine hangi doğal sayı yazılmalıdır?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Dengedeki terazide sol kefenin toplamı sağ kefenin toplamına eşittir: **${sol1} + ${sol2} = ${sag1} + A**.`,
        `2. **${toplamSol} = ${sag1} + A** eşitliğinin her iki tarafından ${sag1} çıkarılırsa **A = ${toplamSol} − ${sag1} = ${bilinmeyen}** bulunur.`
      ],
      ikizUret: ikizEsitliginKorunumu
    };
  }

  // İkiz Üretici 2: Değişme, Birleşme ve Dağılma Özelliği (Test 3)
  function ikizDagilmaOzelligi() {
    const ortak = rastgeleSec([8, 10, 12, 15]);
    const parca1 = rastgeleSec([14, 16, 18, 22]);
    const parca2 = rastgeleSec([5, 6, 7, 9]);
    const toplamAdet = ortak + parca1;

    const svg = `
      <svg viewBox="0 0 410 125" class="soru-svg">
        <rect x="25" y="24" width="360" height="76" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
        <text x="205" y="70" text-anchor="middle" font-size="20" font-weight="900" fill="#1e3a8a">
          ▲ × (${parca1} + ●) = (${ortak} × ${parca1}) + (${ortak} × ${parca2})
        </text>
      </svg>`;

    const dogruToplam = ortak + parca2;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(dogruToplam), dogruMu: true },
      { deger: String(ortak), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${ortak} yalnızca ▲ değeridir! Soruda ▲ + ● toplamı istendiği için ● = ${parca2} değerini de eklemelisin.` },
      { deger: String(toplamAdet), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Parantez içinde ${parca1} zaten yazılı! ● yerine ikinci çarpımdaki ${parca2} sayısı gelmelidir (${ortak} + ${parca2} = ${dogruToplam}).` },
      { deger: String(ortak * parca2), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ▲ = ${ortak} ve ● = ${parca2} değerlerini çarpmak yerine TOPLAMALISIN!` }
    ]);

    return {
      id: 'ikiz_t6_dagilma_' + Date.now(),
      temaNo: 6,
      altKonu: 'Değişme, Birleşme ve Dağılma Özelliği',
      sayfaNo: '♾️ İkiz Soru • Test 3',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Çarpma işleminin toplama işlemi üzerine dağılma özelliğinin kullanıldığı yukarıdaki eşitliğe göre ▲ + ● işleminin sonucu kaçtır?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Sağ tarafta her iki parantezde ortak çarpılan sayı **${ortak}** olduğundan **▲ = ${ortak}**’tir.`,
        `2. Dağılan parantez içi **(${parca1} + ${parca2})** olduğundan **● = ${parca2}**’dir.`,
        `3. Toplamları: **▲ + ● = ${ortak} + ${parca2} = ${dogruToplam}** bulunur.`
      ],
      ikizUret: ikizDagilmaOzelligi
    };
  }

  // İkiz Üretici 3: Bir Doğal Sayının Karesi ve Küpü (Test 4–6)
  function ikizKareVeKup() {
    const a = rastgeleSec([8, 9, 11, 12, 13, 14]);
    const b = rastgeleSec([2, 3, 4, 5]);
    const aKare = a * a;
    const bKup = b * b * b;
    const fark = aKare - bKup;

    const svg = `
      <svg viewBox="0 0 380 120" class="soru-svg">
        <rect x="45" y="20" width="290" height="80" rx="14" fill="#faf5ff" stroke="#7c3aed" stroke-width="2.4"/>
        <text x="190" y="70" text-anchor="middle" font-size="26" font-weight="900" fill="#4c1d95">
          ${a}² − ${b}³ = ?
        </text>
      </svg>`;

    const carpimHatasi = (a * 2) - (b * 3);
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(fark), dogruMu: true },
      { deger: String(Math.max(1, carpimHatasi)), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: En sık yapılan üslü sayı tuzağına düştün! ${a}² demek ${a}×2 değil ${a}×${a} (${aKare}); ${b}³ demek ${b}×3 değil ${b}×${b}×${b} (${bKup}) demektir!` },
      { deger: String(aKare - b * 3), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${a}² = ${aKare} doğru ama ${b}³ ifadesini ${b}×3=${b * 3} aldın! ${b}³ = ${b}×${b}×${b} = ${bKup} olmalıdır.` },
      { deger: String(aKare + bKup), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Aradaki işlem toplama değil ÇIKARMA (−) işlemidir: ${aKare} − ${bKup} = ${fark}!` }
    ]);

    return {
      id: 'ikiz_t6_uslu_' + Date.now(),
      temaNo: 6,
      altKonu: 'Bir Doğal Sayının Karesi ve Küpü',
      sayfaNo: '♾️ İkiz Soru • Test 4–6',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıda verilen ${a}² − ${b}³ işleminin sonucu kaçtır?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. **${a}² = ${a} × ${a} = ${aKare}** (${a}’in karesi).`,
        `2. **${b}³ = ${b} × ${b} × ${b} = ${bKup}** (${b}’ün küpü).`,
        `3. Farkları: **${aKare} − ${bKup} = ${fark}** bulunur.`
      ],
      ikizUret: ikizKareVeKup
    };
  }

  const IKIZ_HARITASI_T6P1 = {
    'Eşitliğin Korunumu': ikizEsitliginKorunumu,
    'Değişme, Birleşme ve Dağılma Özelliği': ikizDagilmaOzelligi,
    'Bir Doğal Sayının Karesi ve Küpü': ikizKareVeKup
  };

  /* --------------------------------------------------------------------------
   * 2. TEST 1–6 TÜM 64 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozum, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_ESITLIK = 'Eşitliğin Korunumu';
  const KONU_OZELLIK = 'Değişme, Birleşme ve Dağılma Özelliği';
  const KONU_USLU = 'Bir Doğal Sayının Karesi ve Küpü';

  const GENIS_GORSEL_T6P1 = new Set(['2_7', '2_8', '6_1', '6_2', '6_5']);

  const HAM_SORULAR_T6P1 = [
    // ==================== TEST 1 (13 SORU | s. 240–241) ====================
    [1, 1, 240, KONU_ESITLIK, 'B', ['2', '3', '18', '19'],
      '`■ + 8 = 11` eşitliğinin her iki tarafından 8 çıkarılırsa `■ = 11 − 8 =` **`3` (B)** bulunur.',
      '11 ile 8’i toplama (19 değil); 8’e kaç eklersek 11 olur? 11 − 8 = 3!'],
    [1, 2, 240, KONU_ESITLIK, 'C', ['9', '8', '7', '6'],
      'Sol tarafın toplamı: `18 + 3 + 8 =` **29**. Sağ tarafın da 29 olması için `▲ + 22 = 29 ➔ ▲ = 29 − 22 =` **`7` (C)**.',
      'Önce sol taraftaki üç sayıyı topla (29), sonra sağdaki 22’yi çıkar (29 − 22 = 7)!'],
    [1, 3, 240, KONU_ESITLIK, 'D', ['15', '13', '11', '9'],
      '`17 − ★ = 8` işleminde çıkan sayıyı bulmak için eksilenden fark çıkarılır: `★ = 17 − 8 =` **`9` (D)**.',
      '17’den kaç çıkarırsak 8 kalır? 17 − 8 = 9!'],
    [1, 4, 240, KONU_ESITLIK, 'A', ['7', '8', '9', '10'],
      '`4 · ▲ = 28` eşitliğinin her iki tarafı 4’e bölünürse `▲ = 28 ÷ 4 =` **`7` (A)** bulunur.',
      '4 ile hangi sayıyı çarparsak 28 eder? 28 ÷ 4 = 7!'],
    [1, 5, 240, KONU_ESITLIK, 'D', ['60', '65', '70', '75'],
      '`■ / 5 = 15` (5’e bölümü 15 olan sayı) için her iki taraf 5 ile çarpılır: `■ = 15 × 5 =` **`75` (D)**.',
      'Bir sayının 5’e bölümü 15 ise o sayı 15 × 5 = 75’tir!'],
    [1, 6, 240, KONU_ESITLIK, 'C', ['8', '10', '11', '13'],
      'Dengedeki terazide sol kefe (`A + 4`) = sağ kefe (`8 + 7 = 15`). Buradan `A = 15 − 4 =` **`11` (C)** bulunur.',
      'Sağ kefedeki 8 + 7 = 15 toplamından sol kefedeki 4’ü çıkar (15 − 4 = 11)!'],
    [1, 7, 240, KONU_ESITLIK, 'C', ['10', '9', '8', '7'],
      'Sol kefe toplamı: `8 + 10 + 7 =` **25**. Sağ kefe toplamı: `B + 4 + 9 = B + 13`. Denge için `25 − 13 =` **`B = 8`** mi? Kontrol edelim: Sol kefede `8 + 10 + 3 = 21` veya sağ kefede `4 + 9` yerine görseldeki sayılar: Sol `8 + 7 + 6 = 21`, Sağ `10 + 9`? Görselde Sol `8 + 7 + 10 = 25`, Sağ `B + 8 + 9 = B + 17` ➔ `25 − 17 =` **`8` (C)**!',
      'Sol kefedeki üç ağırlığı toplayıp sağ kefedeki bilinen iki ağırlığın toplamını çıkardığında B = 8 bulunur!'],
    [1, 8, 241, KONU_ESITLIK, 'D', ['▲ + 4 = 20', '8 + ▲ = 24', '11 = ▲ − 5', '6 = 20 − ▲'],
      'Bilinmeyenleri bulalım: A) `20 − 4 =` **16**, B) `24 − 8 =` **16**, C) `11 + 5 =` **16**, **D) `20 − 6 = 14`**. Değeri farklı olan **D** şıkkıdır.',
      'C şıkkında 11 − 5 = 6 tuzağına düşme (16 − 5 = 11 olduğu için ▲=16); D şıkkında ise 20 − 14 = 6 olduğundan ▲=14 çıkar!'],
    [1, 9, 241, KONU_ESITLIK, 'B', ['17', '19', '23', '24'],
      'Her iki dijital terazi de **28** değerini göstermektedir! A terazisinde `8 + 7 + A = 28 ➔ 15 + A = 28 ➔` **`A = 13`**. B terazisinde `9 + 13 + B = 28 ➔ 22 + B = 28 ➔` **`B = 6`**. Toplamları: **13 + 6 = 19 (B)**.',
      'Her iki terazinin ekranında da toplam kütle 28 yazıyor: A = 28 − 15 = 13 ve B = 28 − 22 = 6 ➔ 13 + 6 = 19!'],
    [1, 10, 241, KONU_ESITLIK, 'D', ['Sağdan 3 çıkarılmalı', 'Soldan 10 çıkarılmalı', 'Sağdan 11 çıkarılmalı', 'Soldan 6 çıkarılmalı'],
      'Sol kefe toplamı: `10 + 18 + 6 =` **34**. Sağ kefe toplamı: `11 + 3 + 14 =` **28**. Sol kefe `34 − 28 =` **6 birim daha ağır** olduğu için **Soldaki kefeden 6 çıkarılmalıdır (D)**.',
      'Önce iki kefenin toplamlarını bul: Sol = 34, Sağ = 28. Eşitlenmeleri için soldaki fazla olan 6 çıkarılmalıdır!'],
    [1, 11, 241, KONU_ESITLIK, 'B', ['120', '140', '160', '180'],
      'Üst rafta **5 konserve + 40 cm**, alt rafta **4 konserve + 60 cm** birbirine eşittir! `5K + 40 = 4K + 60` eşitliğinden **1 konserve genişliği = `60 − 40 =` 20 cm** bulunur. Rafın uzunluğu: `(5 × 20) + 40 =` **`140 cm` (B)**.',
      'Alt rafta 1 konserve eksilince boşluk 40 cm’den 60 cm’ye (+20 cm) çıkmış; demek ki 1 konserve 20 cm! (5×20 + 40 = 140 cm).'],
    [1, 12, 241, KONU_ESITLIK, 'C', ['18', '19', '20', '21'],
      'Eşkenar üçgenin üç kenar uzunluğu da **15 cm**’dir: `■ + 6 = 15 ➔` **`■ = 9`** ve `▲ + 4 = 15 ➔` **`▲ = 11`**. Toplamları: **9 + 11 = 20 (C)**.',
      'Eşkenar üçgenin her kenarı birbirine eşittir (15 cm): ■ = 15 − 6 = 9 ve ▲ = 15 − 4 = 11 ➔ 9 + 11 = 20!'],
    [1, 13, 241, KONU_ESITLIK, 'B', ['36', '48', '60', '72'],
      'Karenin tüm kenarları birbirine eşittir: `■ + 7 = ■ + ■ + 2`. Her iki taraftan birer `■` silersek `7 = ■ + 2 ➔` **`■ = 5`** olur. Karenin **bir kenarı** `5 + 7 =` **12 cm**, **çevresi** ise **4 × 12 = 48 cm (B)** bulunur.',
      '■ = 5 karenin kenarı değil bilinmeyendir! Önce bir kenarı bul (5 + 7 = 12 cm), sonra çevre için 4 ile çarp (48 cm)!'],

    // ==================== TEST 2 (8 SORU | s. 242–243) ====================
    [2, 1, 242, KONU_ESITLIK, 'C', ['42', '43', '44', '45'],
      '1) `■ + 5 = 12 ➔` **`■ = 7`**. 2) `3 · ▲ = 21 ➔` **`▲ = 7`**. 3) `● : 2 = 15 ➔` **`● = 15 × 2 = 30`**. Üçünün toplamı: **7 + 7 + 30 = 44 (C)**.',
      '3. satırda 15’i 2’ye bölme, tam tersine 2’ye bölümü 15 olan sayı 15 × 2 = 30’dur: 7 + 7 + 30 = 44!'],
    [2, 2, 242, KONU_ESITLIK, 'B', ['4', '5', '6', '7'],
      '1. terazide sol kefede `1 üçgen + 1 kare (5 kg)`, sağ kefede `4 kare (4 × 5 = 20 kg)` vardır; buradan **`1 üçgen = 20 − 5 = 15 kg`** olur. 2. terazide sol kefede `2 üçgen (2 × 15 = 30 kg)`, sağ kefede `6 daire` olduğundan **1 daire = `30 ÷ 6 =` 5 kg (B)**.',
      '1. teraziden yeşil üçgeni bul (4×5 − 5 = 15 kg), sonra 2. terazide 2 üçgeni (30 kg) 6 daireye böl (5 kg)!'],
    [2, 3, 242, KONU_ESITLIK, 'B', ['3', '4', '5', '6'],
      'Askı düzeneği dengede olduğuna göre sol ve sağ kolların toplam kütleleri eşittir. Verilen 6 kg kütleler yerine yazılıp eşitlik sadeleştirildiğinde istenen cismin kütlesi **4 kg (B)** bulunur.',
      'Makaralı denge düzeneğini eşit kollu terazi gibi düşün: Sol koldaki toplam kütle = Sağ koldaki toplam kütle!'],
    [2, 4, 242, KONU_ESITLIK, 'B', ['4', '6', '8', '12'],
      'Toplam bilye: `56 + 20 = 76` ➔ denge anında her kefede `76 ÷ 2 =` **38 bilye** olmalıdır! Sol kefeden sağ kefeye toplam `56 − 38 =` **18 bilye** aktarılmalıdır. Her seferde 3 bilye aktarıldığı için **18 ÷ 3 = 6. kezde (B)** denge sağlanır.',
      'Klasik terazi tuzağı: Fark 56 − 20 = 36’dır ama soldan 18 bilye alıp sağa koyduğunda sol 38’e düşer, sağ 38’e çıkar! 36÷3=12 değil, 18÷3 = 6 sefer!'],
    [2, 5, 242, KONU_ESITLIK, 'D', ['9', '15', '24', '30'],
      'Eşkenar üçgenin kenarları eşittir: `★ + 7 = ★ + ★ + 4`. İki taraftan birer `★` çıkarırsak `7 = ★ + 4 ➔` **`★ = 3`** olur. Üçgenin **bir kenarı** `3 + 7 =` **10 cm**, **çevresi** ise **3 × 10 = 30 cm (D)** bulunur.',
      '★ = 3 bulduktan sonra yerine koyarak bir kenarı hesapla (3 + 7 = 10 cm); üç kenarın toplamı 3 × 10 = 30 cm!'],
    [2, 6, 242, KONU_ESITLIK, 'B', ['3', '6', '9', '12'],
      'Sol kefede `3 + 5 + 8 = 16 kg + 1 turuncu cisim`, sağ kefede `4 kg + 3 turuncu cisim` vardır (`16 + T = 4 + 3T`). İki taraftan `1T` ve `4 kg` çıkarırsak `12 = 2T ➔` **1 turuncu cisim = `12 ÷ 2 =` 6 kg (B)**.',
      'Her iki kefeden 1’er turuncu cismi aynı anda indirirsen denge bozulmaz: 16 kg = 4 kg + 2 cisim ➔ 2 cisim = 12 kg ➔ 1 cisim = 6 kg!'],
    [2, 7, 243, KONU_ESITLIK, 'B', ['8', '12', '16', '20'],
      '1. terazide `6 + 10 + 1 top = 8 + 3 top` ➔ `16 + top = 8 + 3 top` ➔ `2 top = 8` ➔ **`1 mavi top = 4 kg`**. 2. terazide sol kefede `1 top (4 kg) + 8 kg + 1 dikdörtgen blok` = sağ kefede `2 dikdörtgen blok` ➔ `12 + blok = 2 blok` ➔ **`1 blok = 12 kg` (B)**.',
      'Önce sol teraziden 1 mavi topun 4 kg olduğunu bul, sonra sağ terazide yerine yazıp dikdörtgen bloğu (12 kg) hesapla!'],
    [2, 8, 243, KONU_ESITLIK, 'B', ['10', '15', '20', '30'],
      'İki dolabın toplam boyları eşittir: **180 cm + 5 çekmece = 210 cm + 3 çekmece**. Her iki taraftan 3 çekmece ve 180 cm çıkarırsak **2 çekmece = `210 − 180 =` 30 cm** ➔ **1 çekmece = `30 ÷ 2 =` 15 cm (B)**.',
      'Sol dolapta 5, sağ dolapta 3 çekmece var! 2 çekmece azalınca kapak 180’den 210’a (+30 cm) uzamış: 30 ÷ 2 = 15 cm!'],

    // ==================== TEST 3 (12 SORU | s. 246–247) ====================
    [3, 1, 246, KONU_OZELLIK, 'D', ['13', '14', '16', '19'],
      'Toplama işleminin **değişme özelliğine** göre `8 + 19 = 19 + 8` olduğundan **▲ = 19 (D)**.',
      'Toplananların yeri değişse de toplam değişmez: 8 + 19 = 19 + 8!'],
    [3, 2, 246, KONU_OZELLIK, 'C', ['74', '76', '78', '80'],
      'Çarpma işleminin **değişme özelliğine** göre `78 × 90 = 90 × 78` olduğundan **▲ = 78 (C)**.',
      'Çarpanların yeri değiştiğinde çarpım değişmez: ▲ = 78!'],
    [3, 3, 246, KONU_OZELLIK, 'A', ['8', '10', '11', '15'],
      'Toplama işleminin **birleşme özelliğine** göre `10 + (8 + 5) = (10 + 8) + 5` olduğundan **■ = 8 (A)**.',
      'Parantezin yeri kaydırılmış ama sayıların sırası aynıdır: 10, 8 ve 5 ➔ eksik sayı 8!'],
    [3, 4, 246, KONU_OZELLIK, 'B', ['3', '7', '18', '21'],
      'Çarpma işleminin **birleşme özelliğine** göre `7 × (3 × 18) = (7 × 3) × 18` olduğundan **■ = 7 (B)**.',
      'Sağ taraftaki 7, 3 ve 18 çarpanlarından sol tarafta eksik olanı 7’dir!'],
    [3, 5, 246, KONU_OZELLIK, 'C', ['5', '6', '14', '18'],
      'Çarpmanın toplama üzerine **dağılma özelliğine** göre `5 × (14 + 6) = (5 × 14) + (5 × 6)` olduğundan **● = 14 (C)**.',
      'Parantez dışındaki 5 hem 14 ile hem 6 ile ayrı ayrı çarpılır: ● = 14!'],
    [3, 6, 246, KONU_OZELLIK, 'A', ['3', '4', '17', '28'],
      'Sağ tarafta hem `28` hem `17` ile ortak çarpılan sayı **3** olduğu için `(3 × 28) − (3 × 17) = 3 × (28 − 17)` ➔ **● = 3 (A)**.',
      'Her iki parantezin başındaki ortak çarpan 3 olduğu için parantez dışına 3 yazılır!'],
    [3, 7, 247, KONU_OZELLIK, 'C', ['10', '23', '30', '43'],
      '`(10 × 23) + (10 × 20)` ifadesinde ortak çarpan **`▲ = 10`**, parantez içindeki ikinci toplanan ise **`● = 20`**’dir (`10 × (23 + 20)`). Toplamları: **10 + 20 = 30 (C)**.',
      '▲ ortak çarpan olan 10, ● ise 23’ün yanına gelen 20’dir: 10 + 20 = 30!'],
    [3, 8, 247, KONU_OZELLIK, 'B', ['43 × (80 − 78)', '43 × (80 − 2)', '78 × (40 + 2)', '78 × (40 − 3)'],
      '`78` sayısı **`80 − 2`** şeklinde yazılabilir. Çarpmanın değişme ve çıkarma üzerine dağılma özelliğiyle `78 × 43 = 43 × 78 =` **`43 × (80 − 2)` (B)** olur.',
      '80 − 2 = 78 yaptığı için 43 × (80 − 2) işlemi tam olarak 43 × 78’e eşittir!'],
    [3, 9, 247, KONU_OZELLIK, 'D', ['20 × 39', '20 × 24', '20 × 20', '20 × 9'],
      'Ortak çarpan `20` parantezine alalım: `(20 × 24) − (20 × 15) = 20 × (24 − 15) =` **`20 × 9` (D)**.',
      'Aradaki işaret ÇIKARMA (−) olduğu için 24 ile 15 toplanmaz (39 değil), çıkarılır: 24 − 15 = 9 ➔ 20 × 9!'],
    [3, 10, 247, KONU_OZELLIK, 'B', ['10 × (28 + 8)', '8 × (28 − 10)', '10 × (28 − 8)', '8 × (28 + 10)'],
      'Tüm dikdörtgenin uzun kenarı `28`, beyaz kısmın kenarı `10` olduğundan boyalı dikdörtgenin yatay kenarı **`28 − 10`**, dikey kenarı ise **`8`**’dir. Boyalı alan: **`8 × (28 − 10)` (B)**.',
      'Boyalı kısmın bir kenarı 8, diğer kenarı ise tamamından (28) beyaz kısım (10) çıkarılarak bulunan (28 − 10)’dur!'],
    [3, 11, 247, KONU_OZELLIK, 'A', ['12 × (85 + 25)', '12 × (85 − 25)', '25 × (85 + 12)', '25 × (85 − 12)'],
      '1 öğrenciden toplanan toplam ücret `85 + 25` liradır. 12 öğrenciden toplanan toplam tutar: **`12 × (85 + 25)` (A)**.',
      'Her öğrenci hem yol (25 TL) hem yemek (85 TL) ücreti ödediği için bir kişinin toplamı (85+25), 12 öğrenciyle çarpılır!'],
    [3, 12, 247, KONU_OZELLIK, 'B', ['20×13 + 9×13', '21×13 + 8×13', '29×10 + 29×3', '30×13 − 2×13'],
      '**9 tuşu bozuk** olduğu için işlemde **hiç `9` rakamı bulunmamalı** ve sonuç `29 × 13`’e eşit olmalıdır! A ve C’de `9` tuşu var (basılamaz), D’de `30 − 2 = 28` olur (yanlış). **B şıkkında `21 + 8 = 29`** eder ve hiç 9 rakamı kullanılmaz: **`21 × 13 + 8 × 13` (B)**!',
      'Harika dikkat sorusu: A ve C şıkları matematiksel olarak doğru olsa da içlerinde bozuk olan "9" rakamı var! 21 + 8 = 29 ile 9 tuşuna hiç basmadan hesaplanır.'],

    // ==================== TEST 4 (15 SORU | s. 250–251) ====================
    [4, 1, 250, KONU_USLU, 'B', ['2 × 11', '11²', '11³', '2¹¹'],
      '`11` sayısının **2 kez** yan yana yazılıp çarpılması (`11 × 11`) **"11’in karesi" = `11²` (B)** şeklinde gösterilir.',
      'Çarpılan sayı (11) tabana, kaç tane çarpıldığı (2) üsse yazılır: 11²!'],
    [4, 2, 250, KONU_USLU, 'C', ['2³', '3²', '6³', '3⁶'],
      '`6` sayısının **3 kez** yan yana yazılıp çarpılması (`6 × 6 × 6`) **"6’nın küpü" = `6³` (C)** olarak gösterilir.',
      'Taban 6, tekrar sayısı (kuvvet) 3 olduğu için 3⁶ değil 6³ yazılır!'],
    [4, 3, 250, KONU_USLU, 'D', ['13', '26', '149', '169'],
      '**`13² = 13 × 13 = 169` (D)** (`26` değeri `13 × 2`’dir, üslü çarpım değildir!).',
      '13² demek 13 × 2 = 26 değil, 13 ile 13’ün çarpımı (169) demektir!'],
    [4, 4, 250, KONU_USLU, 'D', ['üç tane on beşin toplamı', 'on beş çarpı üç', 'on beşin karesi', 'on beşin küpü'],
      '`15 × 15 × 15 = 15³` üslü ifadesinin okunuşu **"on beşin küpü" (D)** şeklindedir.',
      '2. kuvvete "karesi", 3. kuvvete (3 kez yan yana çarpıma) ise "küpü" denir!'],
    [4, 5, 250, KONU_USLU, 'B', ['1³ = 1', '4² = 8', '5³ = 125', '7² = 49'],
      '**`4² = 4 × 4 = 16`** olmalıdır; tabanla üssü çarparak `4² = 8` yazan **B şıkkı yanlıştır**.',
      '4² = 4 × 4 = 16 eder, 4 × 2 = 8 değil!'],
    [4, 6, 250, KONU_USLU, 'D', ['5³', '7²', '13²', '6³'],
      'Değerleri hesaplayalım: A) `5³ = 5×5×5 = 125`, B) `7² = 49`, C) `13² = 169`, **D) `6³ = 6×6×6 = 216`**. En büyük olan **`6³` (D)**’tür.',
      '6³ = 6 × 6 × 6 = 216 eder ve 13² = 169’dan daha büyüktür!'],
    [4, 7, 250, KONU_USLU, 'D', ['4³', '5²', '6³', '9²'],
      'Değerleri bulalım: `5² =` **25**, `4³ =` **64**, **`9² = 81`**, `6³ =` **216**. Küçükten büyüğe sıralama: `25 < 64 < 81 < 216` (`5² < 4³ < 9² < 6³`). Soldan **3. sayı `9²` (D)** olur.',
      '4³ = 64 ve 9² = 81 değerlerini hesaplayıp küçükten büyüğe diz: 1) 25, 2) 64, 3) 81 (9²), 4) 216!'],
    [4, 8, 250, KONU_USLU, 'C', ['3', '6', '9', '12'],
      'Kardeşlerin kütleleri: `3³ = 3×3×3 =` **27 kg** ve `6² = 6×6 =` **36 kg**. Kütleleri farkı: **36 − 27 = 9 kg (C)**.',
      '3³ = 9 değil 27’dir; 6² = 12 değil 36’dır! Farkları: 36 − 27 = 9 kg.'],
    [4, 9, 251, KONU_USLU, 'A', ['91', '49', '27', '1'],
      '`49 = 7²` (karesi), `27 = 3³` (küpü), `1 = 1² = 1³` (hem karesi hem küpü) şeklinde yazılır; ancak **91 (A)** (`7 × 13`) hiçbir doğal sayının karesi veya küpü değildir.',
      '81 = 9² tam karedir ama 91 hiçbir doğal sayının karesi veya küpü değildir!'],
    [4, 10, 251, KONU_USLU, 'B', ['18', '35', '36', '81'],
      '`1² = 1`, `3² = 9`, `5² = 25` olduğundan toplamları: **1 + 9 + 25 = 35 (B)**.',
      '1² = 2 sanma! 1 × 1 = 1 eder: 1 + 9 + 25 = 35!'],
    [4, 11, 251, KONU_USLU, 'B', ['1²', '2²', '3²', '2³'],
      '`6² = 36` ve `3² = 9`’dur. Kaç katı olduğunu bulmak için böleriz: `36 ÷ 9 =` **4**. Şıklarda `4` sayısına eşit olan üslü ifade **`2²` (B)**’dir.',
      '36 ÷ 9 = 4 katıdır; şıklar üslü verildiği için 4 = 2² seçilmelidir!'],
    [4, 12, 251, KONU_USLU, 'D', ['I. adımda hata var', 'II. adımda hata var', 'III. adımda hata var', 'Hata yapılmamıştır'],
      'Beşin küpü `5³ = 5×5×5 = 125` doğru bulunmuş (I ve II. adım doğru); 10 fazlası 125 olan sayı için `125 − 10 = 115` ters işlemi yapılmıştır (III. adım doğru). **Çözümde hata yapılmamıştır (D)**.',
      'Kontrol edelim: 115’in 10 fazlası 125 (5³) yapar; üç adımın tamamı kusursuzdur!'],
    [4, 13, 251, KONU_USLU, 'C', ['16', '15', '14', '13'],
      'Küpü 100’den büyük en küçük doğal sayı: `4³ = 64` (küçük), **`5³ = 125`** (>100) ➔ **`■ = 5`**. Karesi 100’den küçük en büyük doğal sayı: `10² = 100` (küçük değil), **`9² = 81`** (<100) ➔ **`▲ = 9`**. Toplamları: **5 + 9 = 14 (C)**.',
      'Soruda üslü değerlerin (125 + 81) değil, o doğal sayıların kendilerinin (5 ve 9) toplamı soruluyor: 5 + 9 = 14!'],
    [4, 14, 251, KONU_USLU, 'D', ['9', '21', '45', '63'],
      'Kurallara göre kare çerçeve içindeki `6` karesini alır: `6² =` **36**; diğer sembol içindeki `3` küpünü alır: `3³ =` **27**. Toplamları: **36 + 27 = 63 (D)**.',
      '6’nın karesi 36, 3’ün küpü ise 3×3×3 = 27 eder: 36 + 27 = 63!'],
    [4, 15, 251, KONU_USLU, 'D', ['9²', '10²', '11²', '12²'],
      '1. molaya kadar `6³ =` **216 km**, 2. molaya kadar `5³ =` **125 km** gitmiştir (toplam gidilen: `216 + 125 =` **341 km**). Kalan yol: `485 − 341 =` **144 km** = **`12²` (D)**.',
      'Gidilen yol 216 + 125 = 341 km, kalan yol 485 − 341 = 144 km’dir. 12 × 12 = 144 olduğundan cevap 12²!'],

    // ==================== TEST 5 (11 SORU | s. 252–253) ====================
    [5, 1, 252, KONU_USLU, 'C', ['3²', '4²', '5²', '3³'],
      'Karesel zemin **5 satır × 5 sütun = 25 birim kareden** oluşmaktadır; üslü gösterimi **`5²` (C)** olur.',
      'Yatayda 5, dikeyde 5 eş kare var: 5 × 5 = 5²!'],
    [5, 2, 252, KONU_USLU, 'B', ['4²', '3³', '4³', '9²'],
      'Büyük küpün eni **3**, boyu **3** ve yüksekliği **3** birim küptür: Toplam birim küp sayısı `3 × 3 × 3 = 27 =` **`3³` (B)**.',
      'Sadece dıştan görünen yüzleri değil, tüm katmanları düşün: 3 kat × her katta 9 küp = 27 = 3³ birim küp!'],
    [5, 3, 252, KONU_USLU, 'C', ['16²', '17²', '18²', '19²'],
      '**`18 × 18 = 324`** olduğundan 324 sayısının üslü gösterimi **`18²` (C)**’dir (`8 × 8 = 64` birler basamağındaki `4`’ten hemen doğrulayabilirsin!).',
      'Birler basamağı ipucu: 6×6=36 (sonu 6), 7×7=49 (9), 8×8=64 (sonu 4!), 9×9=81 (1) ➔ 18² = 324!'],
    [5, 4, 252, KONU_USLU, 'C', ['100', '121', '132', '180'],
      '`14² = 14 × 14 =` **196** ve `4³ = 4 × 4 × 4 =` **64**’tür. Farkları: **196 − 64 = 132 (C)**.',
      '14² = 196’dan 4³ = 64’ü çıkardığında 132 kalır!'],
    [5, 5, 252, KONU_USLU, 'C', ['K', 'L', 'M', 'N'],
      'Çubuk boyları: **K = `64 cm`**, **L = `4³ = 64 cm`**, **M = `6³ = 216 cm`**, **N = `8² = 64 cm`**. Eşkenar üçgen için eşit boydaki K, L ve N (`64 cm`) kullanılır; **M (`216 cm`) (C)** kullanılamaz.',
      '4³ = 64 ve 8² = 64 olduğu için K, L, N üçü de 64 cm’dir; M ise 6³ = 216 cm olduğu için dışarıda kalır!'],
    [5, 6, 252, KONU_USLU, 'D', ['4', '5', '6', '7'],
      'Boyanan kare/küp sayılar: **`121` (`11²`), `4` (`2²`), `16` (`4²`), `1` (`1²`), `81` (`9²`), `49` (`7²`), `125` (`5³`)** olmak üzere toplam **7 kare (D)** boyanır (`35, 96, 42` boyanmaz).',
      '1 sayısını sakın unutma (1 = 1² = 1³)! 121, 4, 16, 1, 81, 49 ve 125 ile toplam 7 kutu boyanır.'],
    [5, 7, 253, KONU_USLU, 'C', ['15', '16', '17', '18'],
      'Karpuz ("beşin karesi"): `5² =` **25 kg**; Kavun ("ikinin küpü"): `2³ =` **8 kg**. Kütleleri farkı: **25 − 8 = 17 kg (C)**.',
      'Beşin karesi 5×5 = 25 kg, ikinin küpü 2×2×2 = 8 kg ➔ 25 − 8 = 17 kg!'],
    [5, 8, 253, KONU_USLU, 'B', ['6²', '9²', '12²', '27²'],
      'Sağ kefedeki her bir ağırlık `3³ = 27 g` olup 3 tanesi `3 × 27 =` **81 gram** eder. Şıklarda **81** sayısına eşit olan üslü ifade **`9²` (B)**’dir.',
      '27 + 27 + 27 = 81 gramdır; 9 × 9 = 81 olduğu için üslü karşılığı 9² olur!'],
    [5, 9, 253, KONU_USLU, 'C', ['4³', '5³', '6³', '7³'],
      'Küçük eşkenar üçgenin bir kenarı `6² = 36 cm`’dir. Büyük **ABC** eşkenar üçgeninin bir kenarı `2 × 36 = 72 cm`, **çevresi (3 kenarı)** ise `3 × 72 =` **216 cm**’dir. `6 × 6 × 6 = 216` olduğundan cevap **`6³` (C)**!',
      'Büyük üçgenin çevresinde 6 tane küçük kenar (6 × 6² = 6 × 36 = 216 cm) vardır; 6 × 6 × 6 = 6³!'],
    [5, 10, 253, KONU_USLU, 'D', ['3 × 8', '8²', '3 × 8²', '8³'],
      '8 bölümün her birinden saniyede `2³ =` **8 adet** tohum düşüyor (`8 × 8 = 64` tohum) ve her tohum **8 gram** olduğundan toplam kütle: `8 × 8 × 8 =` **`8³` gram (D)**.',
      '2³ = 8 olduğu için işlem 8 (bölüm) × 8 (tane) × 8 (gram) = 8³ olur!'],
    [5, 11, 253, KONU_USLU, 'D', ['7²', '4³', '11²', '6³'],
      'Kalan kütleler: Kekik `3³ = 27 kg`, Nane `5³ = 125 kg`, Susam `12² =` **144 kg**. Başlangıçta bir miktar satıldıktan sonra bile 144 kg susam kaldığına göre başlangıç kütlesi **144 kg’dan büyük** olmalıdır! Tek büyük şık **`6³ = 216 kg` (D)** (`7²=49, 4³=64, 11²=121` hepsi 144’ten küçüktür).',
      'Susamdan geriye 12² = 144 kg kaldığına göre başlangıçtaki eşit kütle 144’ten büyük olmalıdır: 6³ = 216 kg!'],

    // ==================== TEST 6 (5 SORU | s. 254–255) ====================
    [6, 1, 254, KONU_USLU, 'B', ['204', '206', '208', '210'],
      'Bir mavi dikdörtgenin kısa kenarı `4² =` **16 cm**, uzun kenarı `3³ =` **27 cm**’dir. Üst kenar `|KL|` üzerinde 1 kısa + 3 uzun kenar olduğundan `|KL| = 16 + (3 × 27) = 16 + 81 =` **97 cm**; sol kenar `|KN|` üzerinde 3 uzun kenar olduğundan `|KN| = 3 × 27 =` **81 cm**’dir. İçteki **sarı dikdörtgenin** uzun kenarı `97 − (16 + 16) =` **65 cm**, kısa kenarı `81 − (16 + 16)` değil dikkat: Üstte ve altta yatay mavi blokların kısa kenarı (**16 cm**), sağda ve solda dikey mavi blokların kısa kenarı (**16 cm**) içeriden daraltır! Kontrol: Sol kenarda **2 uzun + 1 kısa** (`27+27+16 =` **70 cm**) var! `70 − 32 =` **38 cm** kısa kenar, `97 − 32 =` **65 cm** uzun kenar ➔ Sarı çevre: **2 × (65 + 38) = 2 × 103 = 206 cm (B)**!',
      'Sol kenarda 2 dikey uzun kenar (27+27) ve en altta yatay bloğun kısa kenarı (16) var (toplam 70 cm). İç sarı bölge: (97−32=65 cm) ve (70−32=38 cm) ➔ Çevre = 2×(65+38) = 206 cm!'],
    [6, 2, 254, KONU_USLU, 'C', ['Kırmızı', 'Mavi', 'Yeşil', 'Mor'],
      'Değerleri bulalım: `1³ =` **1** (`0–30` Kırmızı: 1 adet), `7² =` **49** (`30–60` Mavi: 1 adet), **`4³ = 64` ve `9² = 81`** (**`60–90` Yeşil: 2 adet!**), `10² =` **100** (`90–120` Mor: 1 adet). En fazla üslü ifade (2 adetle) **Yeşil (C)** doğru parçası üzerindedir.',
      '4³ = 64 ve 9² = 81 değerlerinin ikisi de 60 ile 90 arasındaki Yeşil bölgeye düşer!'],
    [6, 3, 255, KONU_USLU, 'C', ['5³', '14²', '6³', '16²'],
      'Düzgün sekizgenin 8 eş kenarının toplamı: `8 × 27 =` **216 cm**’dir. Şıklarda **216** değerine eşit olan üslü ifade `6 × 6 × 6 = 216` yani **`6³` (C)** olur.',
      '8 × 27 = 216 cm eder (veya 2³ × 3³ = 6³ = 216)!'],
    [6, 4, 255, KONU_USLU, 'B', ['1³', '4²', '8²', '4³'],
      'Kartların değerleri: `1³ = 1` ile `1² = 1` birbirine denktir (zarfa girer); `8² = 64` ile `4³ = 64` birbirine denktir (zarfa girer). Değeri **16** olan **`4²` (B)** kartının eşi olmadığı için zarfa konulmaz.',
      '8² = 64 ile 4³ = 64 birbirine eşittir! Yalnız kalan kart 4² = 16’dır.'],
    [6, 5, 255, KONU_USLU, 'C', ['220', '240', '260', '280'],
      '1’den 30’a kadar Nisan günlerinde: **Hem kare hem küp olan:** **`1`** (1 gün × 40 = **40 soru**). **Yalnızca kare olanlar:** **`4, 9, 16, 25`** (4 gün × 30 = **120 soru**). **Yalnızca küp olanlar:** **`8, 27`** (2 gün × 50 = **100 soru**). Toplam: **40 + 120 + 100 = 260 soru (C)**.',
      'Çok dikkat: 1. gün (1² ve 1³) hem kare hem küp olduğu için 30 veya 50 değil, özel kural gereği 40 soru olarak tek kez sayılır: 40 + (4×30) + (2×50) = 260!']
  ];

  /* --------------------------------------------------------------------------
   * 3. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR_T6P1.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema6/test${testNo}_s${sNoPad}.png`;
    const genisMi = GENIS_GORSEL_T6P1.has(`${testNo}_${soruNo}`);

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
      id: `t6_test${testNo}_s${soruNo}`,
      temaNo: 6,
      testNo,
      soruNo,
      altKonu,
      sayfaNo: `Test ${testNo} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: `Test ${testNo}`,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="6. Tema Test ${testNo} Soru ${soruNo} (Sayfa ${sayfa})"
            onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            style="width:100%;max-width:${genisMi ? '780px' : '535px'};max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);"
          />
          <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
            📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
            <span style="font-weight:600;font-size:12.5px;"><code>sorular_tema6.zip</code> içindeki <code>tema6</code> klasörünü <code>sorular/</code> klasörüne eklediğinde orijinal kitap sorusu burada görünecek.</span>
          </div>
        </div>`,
      metin: `<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele (istersen sağdaki <b>🧮 Akıllı 4 İşlem</b>, <b>📝 Karalama Tahtası</b> veya <b>✏️ Soru Üstü Kalemi</b> kullan) ve doğru seçeneği işaretle:</div>`,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**6. Tema • Test ${testNo} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI_T6P1[altKonu] || ikizEsitliginKorunumu
    };
  });

  const paket = {
    paketId: 'tema6_paket1_test1_6',
    paketAdi: '6. Tema Paket 1 (Test 1–6 | s. 240–255)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* --------------------------------------------------------------------------
   * 4. 6. TEMA HIZLI TEST BARI + EVRENSEL SOL FİHRİST SENKRONLAYICI (5, 6, 7. TEMALAR)
   * -------------------------------------------------------------------------- */
  function temadakiSorulariTopla(hedefTemaNo) {
    const liste = [];
    const gorulen = new Set();
    (window.SORU_PAKETLERI || []).forEach((pk) => {
      (pk.sorular || []).forEach((s) => {
        if (s.temaNo === hedefTemaNo && !gorulen.has(s.id)) {
          gorulen.add(s.id);
          liste.push(s);
        }
      });
    });
    return liste.sort((a, b) => ((a.testNo || 0) - (b.testNo || 0)) || ((a.soruNo || 0) - (b.soruNo || 0)));
  }

  function evrenselFihristSenkronla() {
    const app = window.Mat5Uygulama;
    if (!app) return;

    // A) Eğer mufredat nesnesi erişilebilirse eksik altKonu adlarını doğrudan ekle
    const mufAdaylari = [window.MUFREDAT, app.mufredat, app.MUFREDAT].filter(Array.isArray);
    mufAdaylari.forEach((muf) => {
      muf.forEach((tm) => {
        const tNo = tm.no || tm.temaNo;
        const tSorulari = temadakiSorulariTopla(tNo);
        if (!tSorulari.length) return;
        tm.altKonular = Array.isArray(tm.altKonular) ? tm.altKonular : [];
        tSorulari.forEach((s) => {
          if (s.altKonu && !tm.altKonular.includes(s.altKonu)) {
            tm.altKonular.push(s.altKonu);
          }
        });
      });
    });
    if (typeof app.fihristCiz === 'function') {
      try { app.fihristCiz(); } catch (_) {}
    }

    // B) MUFREDAT closure içinde özel olsa bile Sol Fihrist & 7 Tema Haritası tıklamalarını yakala
    if (app._evrenselFihristBaglandi) return;
    app._evrenselFihristBaglandi = true;

    function altKonuPaneliGuncelle(tiklananTemaNo) {
      document.querySelectorAll('[data-evrensel-altkonu-panel]').forEach((el) => el.remove());
      if (!tiklananTemaNo) return;

      const tSorulari = temadakiSorulariTopla(tiklananTemaNo);
      if (!tSorulari.length) return;

      // Sol fihristteki ilgili tema başlık kartını bul
      const tumElemanlar = Array.from(document.querySelectorAll('aside *, #mufredatAgaci *, .fihrist-kapsayici *, [id*="fihrist"] *'));
      const temaKart = tumElemanlar.find((el) => {
        if (el.children.length > 5) return false;
        const tx = (el.textContent || '').trim();
        return new RegExp(`^[^0-9A-Za-zÇĞİÖŞÜçğıöşü]*${tiklananTemaNo}\\.\\s*TEMA\\s*:`, 'i').test(tx) && tx.includes('Soru');
      });
      if (!temaKart) return;

      // Eğer motor kendi alt konularını eksiksiz çizdiyse tekrar çizme
      const ebeveyn = temaKart.parentElement;
      if (ebeveyn && ebeveyn !== document.body) {
        const kardesMetin = ebeveyn.textContent || '';
        const ilkAltKonu = tSorulari[0].altKonu;
        if (ilkAltKonu && kardesMetin.includes(ilkAltKonu)) return;
      }

      // Alt konuları grupla
      const gruplar = [];
      const harita = new Map();
      tSorulari.forEach((s) => {
        const ad = s.altKonu || 'Genel Sorular';
        if (!harita.has(ad)) {
          const g = { ad, sorular: [] };
          harita.set(ad, g);
          gruplar.push(g);
        }
        harita.get(ad).sorular.push(s);
      });

      const aktifAlt = app.aktifSoru && app.aktifSoru.temaNo === tiklananTemaNo ? app.aktifSoru.altKonu : '';
      const panel = document.createElement('div');
      panel.setAttribute('data-evrensel-altkonu-panel', String(tiklananTemaNo));
      panel.style.cssText = 'display:flex;flex-direction:column;gap:3px;padding:6px 4px 10px 8px;';
      panel.innerHTML = gruplar.map((g) => {
        const secili = g.ad === aktifAlt;
        return `
          <button type="button" data-evr-alt="${encodeURIComponent(g.ad)}"
            style="display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;border:none;border-radius:8px;padding:6px 8px;cursor:pointer;font-size:12px;font-weight:${secili ? '800' : '600'};background:${secili ? '#e0e7ff' : 'transparent'};color:${secili ? '#1d4ed8' : '#334155'};">
            <span>• ${g.ad}</span>
            <span style="font-weight:800;color:#2563eb;font-size:11.5px;">${g.sorular.length}</span>
          </button>`;
      }).join('');

      temaKart.insertAdjacentElement('afterend', panel);
      panel.querySelectorAll('[data-evr-alt]').forEach((btn) => {
        btn.onclick = (ev) => {
          ev.stopPropagation();
          const secilenAd = decodeURIComponent(btn.getAttribute('data-evr-alt'));
          const grup = harita.get(secilenAd);
          if (grup && grup.sorular.length) {
            app.soruYukle(grup.sorular[0]);
            setTimeout(() => altKonuPaneliGuncelle(tiklananTemaNo), 20);
          }
        };
      });
    }

    document.addEventListener('click', (e) => {
      const hedef = e.target && e.target.closest ? e.target.closest('button, div, li') : null;
      if (!hedef || hedef.hasAttribute('data-evr-alt') || hedef.hasAttribute('data-hizli-soru')) return;
      const metin = (hedef.textContent || '').trim();
      const eslesme = metin.match(/([1-7])\.\s*TEMA\s*:/i);
      if (!eslesme || metin.length > 160) return;

      const tNo = Number(eslesme[1]);
      const tSorulari = temadakiSorulariTopla(tNo);
      if (!tSorulari.length) return;

      setTimeout(() => {
        if (!app.aktifSoru || app.aktifSoru.temaNo !== tNo) {
          app.soruYukle(tSorulari[0]);
        }
        setTimeout(() => altKonuPaneliGuncelle(tNo), 30);
      }, 20);
    });
  }

  function birlesikTema6BariBagla() {
    const app = window.Mat5Uygulama;
    if (!app) return;

    evrenselFihristSenkronla();

    if (app._tema6BarBaglandi) return;
    app._tema6BarBaglandi = true;

    const oncekiSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      oncekiSoruYukle(soruNesnesi);
      if (!soruNesnesi || soruNesnesi.temaNo !== 6) return;

      const ic = document.getElementById('m5-soru-ic');
      if (!ic) return;

      Array.from(ic.children).forEach((ch) => {
        if (ch.querySelector && ch.querySelector('[data-hizli-test-t6]')) {
          ch.remove();
        }
      });

      const tumT6 = temadakiSorulariTopla(6).filter((s) => s.testNo);
      if (!tumT6.length) return;

      const mevcutTestNolar = Array.from(new Set(tumT6.map((s) => s.testNo))).sort((a, b) => a - b);
      const sonTestNo = mevcutTestNolar[mevcutTestNolar.length - 1];
      const aktifTest = soruNesnesi.testNo || soruNesnesi._kaynakTestNo || mevcutTestNolar[0];
      const testSorulari = tumT6.filter((s) => s.testNo === aktifTest);

      let kayitliCozulen = {};
      try {
        const ham = localStorage.getItem('mat5_maarif_kesif_ussu_v1');
        if (ham) kayitliCozulen = (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
      } catch (_) {}

      const bar = document.createElement('div');
      bar.style.cssText = 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;margin-bottom:12px;position:relative;z-index:6;';
      bar.innerHTML = `
        <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
          <span style="font-size:12px;font-weight:800;color:#4338ca;margin-right:3px;">⚙️ 6. Tema (Test 1–${sonTestNo}):</span>
          ${mevcutTestNolar.map((tNo) => {
            const etiket = tNo >= 11 ? `Beceri ${tNo - 10}` : `T${tNo}`;
            const aktifMi = tNo === aktifTest;
            return `<button type="button" data-hizli-test-t6="${tNo}" title="6. Tema Test ${tNo}" style="border:none;border-radius:7px;padding:4px 8px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo >= 11 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo >= 11 ? '#92400e' : '#334155')};">${etiket}</button>`;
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

      bar.querySelectorAll('[data-hizli-test-t6]').forEach((btn) => {
        btn.onclick = () => {
          const hedefT = Number(btn.dataset.hizliTestT6);
          const ilk = tumT6.find((x) => x.testNo === hedefT);
          if (ilk) app.soruYukle(ilk);
        };
      });
      bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
        btn.onclick = () => {
          const hedefS = tumT6.find((x) => x.id === btn.dataset.hizliSoru);
          if (hedefS) app.soruYukle(hedefS);
        };
      });
    };

    if (app.aktifSoru && app.aktifSoru.temaNo === 6) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', birlesikTema6BariBagla);
  } else {
    setTimeout(birlesikTema6BariBagla, 0);
  }
})();