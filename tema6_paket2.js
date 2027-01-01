/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 6. TEMA PAKET 2 (TEST 7–10 | 50 SORU | s. 258–269)
 * Konular: İşlem Önceliği, Örüntüler, Algoritma + 5. ve 6. Tema Sol Fihrist Onarıcı
 * Dosya: tema6_paket2.js
 * ============================================================================ */

(function () {
  'use strict';

  /* 0. 5. VE 6. TEMA SOL FİHRİST ALT KONU ADLARINI ANA MOTORLA EŞLEŞTİRME */
  function soruAltKonuDuzelt(s) {
    if (!s || typeof s !== 'object') return;
    if (s.temaNo === 5) {
      if (s.altKonu === 'Araştırma Sorusunu Belirleme') s.altKonu = 'İstatistiksel Araştırma Süreci';
      else if (s.altKonu === 'Verileri Toplama ve Analize Hazırlama') s.altKonu = 'Veri Toplama ve Görselleştirme';
      else if (s.altKonu === 'Verileri Yorumlama ve Yanıltıcı Grafikler') {
        s.altKonu = (s.id === 't5_test6_s2') ? 'Yanlış Yorumlamaya Yol Açan Grafikler' : 'Verileri Yorumlama';
      }
    } else if (s.temaNo === 6 && s.altKonu === 'Bir Doğal Sayının Karesi ve Küpü') {
      s.altKonu = 'Bir Sayının Karesi ve Küpü';
    }
  }

  function fihristAltKonulariOnar() {
    if (!document.getElementById('m5-fihrist-onarim-css')) {
      const st = document.createElement('style');
      st.id = 'm5-fihrist-onarim-css';
      st.textContent = '[data-evrensel-altkonu-panel]{display:none !important;}';
      document.head.appendChild(st);
    }
    document.querySelectorAll('[data-evrensel-altkonu-panel]').forEach((el) => el.remove());
    (window.SORU_PAKETLERI || []).forEach((pk) => (pk.sorular || []).forEach(soruAltKonuDuzelt));
    const app = window.Mat5Uygulama;
    if (app && typeof app === 'object') {
      Object.keys(app).forEach((k) => { if (Array.isArray(app[k])) app[k].forEach(soruAltKonuDuzelt); });
      if (app.aktifSoru) soruAltKonuDuzelt(app.aktifSoru);
    }
  }

  fihristAltKonulariOnar();

  /* 1. YARDIMCI FONKSİYONLAR VE 3 ADET VEKTÖREL SVG İKİZ SORU ÜRETİCİSİ */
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
          for (const f of [3, -3, 6, 9, 12]) {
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

  function ikizIslemOnceligi() {
    const u = rastgeleSec([3, 4, 5, 6]);
    const c = rastgeleSec([2, 3, 4]);
    const pA = rastgeleSec([12, 14, 15, 16]);
    const pB = rastgeleSec([5, 6, 7, 8]);
    const usD = u * u, pIci = pA - pB, carp = c * pIci, sonuc = usD + carp;
    const svg = `<svg viewBox="0 0 400 115" class="soru-svg">
      <rect x="30" y="18" width="340" height="78" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>
      <text x="200" y="66" text-anchor="middle" font-size="24" font-weight="900" fill="#92400e">${u}² + ${c} × (${pA} − ${pB}) = ?</text>
    </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(sonuc), dogruMu: true },
      { deger: String((usD + c) * pIci), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çarpma toplamadan öncedir! Önce ${c} × ${pIci} = ${carp} hesaplanmalı, sonra ${usD} eklenmelidir.` },
      { deger: String(u * 2 + carp), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${u}² ifadesi ${u}×2 değil, ${u}×${u} = ${usD} demektir!` },
      { deger: String(sonuc + 4), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${u}²=${usD}, (${pA}−${pB})=${pIci}, ${c}×${pIci}=${carp} ve ${usD}+${carp}=${sonuc}.` }
    ]);
    return {
      id: 'ikiz_t6_onc_' + Date.now(), temaNo: 6, altKonu: 'İşlem Önceliği',
      sayfaNo: '♾️ İkiz Soru • Test 7–8', zorluk: 'İkiz Pekiştirme',
      metin: 'İşlem önceliği kurallarına göre yukarıdaki işlemin sonucu kaçtır?', svg, siklar, dogru, hataAnalizi,
      cozumAdimlari: [`1. Üs ve parantez: **${u}² = ${usD}** ve **(${pA} − ${pB}) = ${pIci}**.`, `2. Çarpma ve toplama: **${c} × ${pIci} = ${carp}**, **${usD} + ${carp} = ${sonuc}**.`],
      ikizUret: ikizIslemOnceligi
    };
  }

  function ikizOruntuler() {
    const bas = rastgeleSec([2, 3, 5, 8]), art = rastgeleSec([4, 6, 7]), adim = rastgeleSec([8, 9, 10, 12]);
    const terimler = [bas, bas + art, bas + 2 * art, bas + 3 * art];
    const hedef = bas + (adim - 1) * art;
    const svg = `<svg viewBox="0 0 410 115" class="soru-svg">
      ${terimler.map((t, i) => `
        <rect x="${22 + i * 78}" y="25" width="64" height="64" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2.4"/>
        <text x="${54 + i * 78}" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">${i + 1}. Adım</text>
        <text x="${54 + i * 78}" y="75" text-anchor="middle" font-size="20" font-weight="900" fill="#0f172a">${t}</text>`).join('')}
      <text x="362" y="65" text-anchor="middle" font-size="24" font-weight="900" fill="#059669">. . .</text>
    </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(hedef), dogruMu: true },
      { deger: String(bas + adim * art), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 1. adımda zaten ${bas} var; ${adim}. adım için (${adim}−1) = ${adim - 1} kez +${art} eklemelisin!` },
      { deger: String(adim * art), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: İlk terim olan ${bas} üzerine ${adim - 1} × ${art} eklemelisin (${hedef}).` },
      { deger: String(hedef - art), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Bu ${adim - 1}. adımdır; bir adım daha (+${art}) eklemelisin!` }
    ]);
    return {
      id: 'ikiz_t6_oru_' + Date.now(), temaNo: 6, altKonu: 'Örüntüler',
      sayfaNo: '♾️ İkiz Soru • Test 9', zorluk: 'İkiz Pekiştirme',
      metin: `İlk dört adımı verilen sabit artışlı sayı örüntüsünün ${adim}. adımındaki sayı kaçtır?`, svg, siklar, dogru, hataAnalizi,
      cozumAdimlari: [`1. Örüntü **${bas}** ile başlayıp her adımda **+${art}** artıyor.`, `2. ${adim}. adım: **${bas} + (${adim - 1} × ${art}) = ${hedef}**.`],
      ikizUret: ikizOruntuler
    };
  }

  function ikizAlgoritma() {
    const s1 = rastgeleSec([14, 16, 18, 24, 25]), s2 = rastgeleSec([12, 15, 20]), ek = rastgeleSec([10, 15, 25]);
    const sonuc = s1 * s2 + ek;
    const svg = `<svg viewBox="0 0 400 170" class="soru-svg">
      <rect x="135" y="8" width="130" height="25" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="200" y="25" text-anchor="middle" font-size="12" font-weight="900" fill="#1e3a8a">1. Başla</text>
      <polygon points="105,44 305,44 292,74 92,74" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="198" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">2. A = ${s1}, B = ${s2} gir</text>
      <rect x="95" y="85" width="210" height="30" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="200" y="104" text-anchor="middle" font-size="12.5" font-weight="900" fill="#166534">3. Sonuç = (A × B) + ${ek}</text>
      <rect x="120" y="126" width="160" height="28" rx="12" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="200" y="144" text-anchor="middle" font-size="12" font-weight="900" fill="#9d174d">4. Sonucu Yaz ve Bitir</text>
    </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(sonuc), dogruMu: true },
      { deger: String(s1 * s2), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${s1}×${s2}=${s1 * s2} çarpımına 3. adımdaki +${ek} sayısını eklemeyi unuttun!` },
      { deger: String(s1 * (s2 + ek)), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Önce parantez içindeki (${s1} × ${s2}) çarpılıp sonra ${ek} eklenmelidir.` },
      { deger: String(s1 + s2 + ek), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: 3. adımda toplama değil (A × B) çarpması vardır!' }
    ]);
    return {
      id: 'ikiz_t6_alg_' + Date.now(), temaNo: 6, altKonu: 'Algoritma',
      sayfaNo: '♾️ İkiz Soru • Test 10', zorluk: 'İkiz Pekiştirme',
      metin: 'Akış şeması verilen algoritma çalıştırıldığında ekrana yazdırılacak "Sonuç" değeri kaçtır?', svg, siklar, dogru, hataAnalizi,
      cozumAdimlari: [`1. **A = ${s1}** ve **B = ${s2}** için **${s1} × ${s2} = ${s1 * s2}**.`, `2. **${s1 * s2} + ${ek} = ${sonuc}** ekrana yazdırılır.`],
      ikizUret: ikizAlgoritma
    };
  }

  const IKIZ_HARITASI_T6P2 = {
    'İşlem Önceliği': ikizIslemOnceligi,
    'Örüntüler': ikizOruntuler,
    'Algoritma': ikizAlgoritma
  };

  /* 2. TEST 7–10 TÜM 50 SORUNUN TAM VERİ TABANI */
  const KONU_ONCELIK = 'İşlem Önceliği';
  const KONU_ORUNTU = 'Örüntüler';
  const KONU_ALGORITMA = 'Algoritma';

  const HAM_SORULAR_T6P2 = [
    // TEST 7 (13 SORU | s. 258–259)
    [7, 1, 258, KONU_ONCELIK, 'A', ['1', '3', '9', '15'],
      'Çarpma çıkarmadan önce yapılır: `2 × 3 = 6`, ardından **7 − 6 = 1 (A)**.',
      'Önce 7 − 2 = 5 yapılmaz; işlem önceliğine göre önce 2 × 3 = 6 hesaplanır!'],
    [7, 2, 258, KONU_ONCELIK, 'C', ['35', '40', '45', '50'],
      'Üs: `5³ = 125`; çarpma: `20 × 4 = 80`; çıkarma: **125 − 80 = 45 (C)**.',
      'Önce 5³ = 125 ve 20 × 4 = 80 bulunur, sonra 125 − 80 = 45!'],
    [7, 3, 258, KONU_ONCELIK, 'C', ['12', '20', '23', '72'],
      'Parantez: `12 − 4 = 8`; çarpma: `2 × 8 = 16`; toplama: **7 + 16 = 23 (C)**.',
      '7 + 2 = 9 toplaması çarpmadan önce yapılamaz; önce 2 × 8 = 16, sonra + 7 = 23!'],
    [7, 4, 258, KONU_ONCELIK, 'B', ['30', '32', '34', '36'],
      '`12 × 3 = 36` ve `12 : 3 = 4` hesaplanır; farkları **36 − 4 = 32 (B)**.',
      'Çarpma (36) ve bölmeyi (4) ayrı ayrı yapıp birbirinden çıkar: 36 − 4 = 32!'],
    [7, 5, 258, KONU_ONCELIK, 'C', ['5', '36', '43', '52'],
      '`18 · 3 = 54` ve `36 : 4 = 9`; soldan sağa çıkarmalar: **54 − 9 − 2 = 45 − 2 = 43 (C)**.',
      'Çıkarmalar soldan sağa sırayla yapılır: 54 − 9 = 45, 45 − 2 = 43!'],
    [7, 6, 258, KONU_ONCELIK, 'B', ['24', '30', '36', '42'],
      'Parantez: `12 − 4 = 8`; bölme ve çarpma: `48 : 8 = 6` ve `8 · 3 = 24`; toplam: **6 + 24 = 30 (B)**.',
      '48 : 8 = 6 ile 8 · 3 = 24 sonuçlarını en son toplamalısın (30)!'],
    [7, 7, 258, KONU_ONCELIK, 'C', ['30', '32', '34', '36'],
      'Parantezler: `(9 − 3) = 6` ve `(4 − 1) = 3`. `60 : 6 = 10` ve `8 × 3 = 24` ➔ **10 + 24 = 34 (C)**.',
      '3²=9 ve 2³=8 değerlerini bulduktan sonra 60:6 = 10 ile 8×3 = 24 toplanır (34)!'],
    [7, 8, 258, KONU_ONCELIK, 'A', ['25', '30', '36', '40'],
      'Parantez: `14 − 2 = 12`; çarpma: `12 × 2 = 24`; üs: `1³ = 1` ➔ **24 + 1 = 25 (A)**.',
      '1³ = 3 değil 1’dir: 12 × 2 + 1 = 25!'],
    [7, 9, 259, KONU_ONCELIK, 'C', ['· ve ÷', '+ ve −', ': ve −', '+ ve ·'],
      '`(36 : 2) − 5 = 18 − 5 = 13` olduğundan sırasıyla **`:` ve `−` (C)** gelmelidir.',
      '36’yı 2’ye bölünce 18, 5 çıkarınca 13 elde edilir!'],
    [7, 10, 259, KONU_ONCELIK, 'B', ['6', '7', '12', '18'],
      '`30 ÷ 5 = 4 + 2` (`6 = 6`) olduğundan `▲ = ÷` ve `■ = +`’dır. `6 + 3 ÷ 3` işleminde önce bölme `3 ÷ 3 = 1`, sonra **6 + 1 = 7 (B)**.',
      '6 + 3 ÷ 3 işleminde önce 6+3=9 yapma; önce bölme (3÷3=1), sonra 6+1 = 7!'],
    [7, 11, 259, KONU_ONCELIK, 'B', ['69', '74', '80', '81'],
      'Parantez içinde önce çarpma yapılır: `5 + (3 × 2) = 5 + 6 = 11`; ardından **85 − 11 = 74 (B)**.',
      'Parantez içinde de çarpma toplamadan öncedir: 5 + 6 = 11, 85 − 11 = 74!'],
    [7, 12, 259, KONU_ONCELIK, 'C', ['1. adım', '2. adım', '3. adım', 'Hata yapılmamıştır'],
      '`44 − 7 + 4` adımında çıkarma ve toplama soldan sağa (`37 + 4 = 41`) yapılmalıydı; `7 + 4 = 11` yapıldığı için ilk hata **3. adımdadır (C)**.',
      'Çıkarma ve toplama eşit önceliklidir; soldan sağa 44 − 7 = 37, sonra 37 + 4 = 41 yapılmalıydı!'],
    [7, 13, 259, KONU_ONCELIK, 'C', ['1200 + 400', '8 × 1200 + 400', '1200 + 400 × 8', '(1200 + 400) × 8'],
      'Peşinat (`1200`) + 8 taksit (`400 × 8`) toplam fiyatı verir: **`1200 + 400 × 8` (C)**.',
      '1200 TL peşinat bir kez ödenir, 400 TL ise 8 ile çarpılır: 1200 + 400 × 8!'],

    // TEST 8 (14 SORU | s. 260–261)
    [8, 1, 260, KONU_ONCELIK, 'B', ['6', '7', '8', '9'],
      'Önce bölme `9 : 3 = 3`, sonra **3 + 4 = 7 (B)**.',
      'Bölme toplamadan önce yapılır: 3 + 4 = 7!'],
    [8, 2, 260, KONU_ONCELIK, 'D', ['37', '38', '39', '40'],
      'Parantez `15 − 5 = 10`, çarpma `2 × 10 = 20`, çıkarma **60 − 20 = 40 (D)**.',
      '60 − (2 × 10) = 60 − 20 = 40!'],
    [8, 3, 260, KONU_ONCELIK, 'C', ['45', '48', '61', '64'],
      '`8² = 64`, `3² = 9`, `(4 − 1) = 3`. Önce bölme `9 : 3 = 3`, sonra **64 − 3 = 61 (C)**.',
      '64’ten 9’u çıkarma! Önce 9 : 3 = 3 bölmesi, sonra 64 − 3 = 61 yapılır.'],
    [8, 4, 260, KONU_ONCELIK, 'D', ['10', '20', '30', '40'],
      '`(4 − 2)² = 2² = 4` ve `(5 + 1)² = 6² = 36`; toplamları **4 + 36 = 40 (D)**.',
      'Önce parantez içlerini bulup karelerini al: 2² + 6² = 4 + 36 = 40!'],
    [8, 5, 260, KONU_ONCELIK, 'C', ['0', '1', '2', '3'],
      'Parantez `14 − 12 = 2`, çarpma `3 × 2 = 6`, soldan sağa **7 − 6 + 1 = 1 + 1 = 2 (C)**.',
      '7 − 6 + 1 işleminde soldan sağa git: 7 − 6 = 1, 1 + 1 = 2!'],
    [8, 6, 260, KONU_ONCELIK, 'B', ['0', '18', '24', '26'],
      '`150 : 10 = 15` ve `5 × 2 = 10`; soldan sağa **15 − 10 + 13 = 5 + 13 = 18 (B)**.',
      '15 − 10 = 5, ardından 5 + 13 = 18 bulunur!'],
    [8, 7, 260, KONU_ONCELIK, 'D', ['120', '124', '128', '129'],
      '`2² = 4` ve `3³ = 27`; çarpma `27 × 5 = 135`; **4 + 135 − 10 = 129 (D)**.',
      '3³ = 27 olduğundan 4 + (27 × 5) − 10 = 139 − 10 = 129!'],
    [8, 8, 260, KONU_ONCELIK, 'A', ['4', '6', '8', '10'],
      'İç parantez `13 − 12 = 1`, köşeli parantez `[1 + 1] = 2`, çarpma **2 × 2 = 4 (A)**.',
      'En içteki çarpmadan başla: 2×6=12, 13−12=1, (1+1)×2 = 4!'],
    [8, 9, 261, KONU_ONCELIK, 'C', ['· , + , −', ': , · , +', '− , · , +', '· , + , :'],
      '`18 − 7 · 2 + 1 = 18 − 14 + 1 = 5` olduğundan **`− , · , +` (C)** doğrudur.',
      'Ortaya çarpma koyunca 7 · 2 = 14 olur; 18 − 14 + 1 = 5 sağlar!'],
    [8, 10, 261, KONU_ONCELIK, 'A', ['25', '30', '35', '40'],
      'Önce çarpma `5 × 5 = 25`; sonra **5 + 25 − 5 = 25 (A)**.',
      'Önce ortadaki 5 × 5 = 25 yapılır; 5 + 25 − 5 = 25!'],
    [8, 11, 261, KONU_ONCELIK, 'A', ['0', '1', '2', '3'],
      '`K = 24 − 20 = 4` ve `L = 10 − 6 = 4` olduğundan **L − K = 4 − 4 = 0 (A)**.',
      'Hem K hem L 4 çıktığı için farkları 0’dır!'],
    [8, 12, 261, KONU_ONCELIK, 'B', ['5', '6', '12', '18'],
      'Parantez `(4 + 8) = 12`, çarpma `3 × 2 = 6` ➔ **12 − 6 = 6 (B)**.',
      '12 − 3 yapılmaz; sağdaki 3 × 2 = 6 çarpması önce yapılır: 12 − 6 = 6!'],
    [8, 13, 261, KONU_ONCELIK, 'C', ['Pembe', 'Yeşil', 'Turuncu', 'Mavi'],
      'Pembe=`2`, Yeşil=`7`, **Turuncu `15 : 5 − 2 = 3 − 2 = 1`**, Mavi=`6`. En küçük **Turuncu (C)**.',
      'Turuncu bölmede 15 : 5 = 3 ve 3 − 2 = 1 ile en küçük sonuç çıkar!'],
    [8, 14, 261, KONU_ONCELIK, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Sol üst bardak (**A**) `45 − 6 + 1 =` **40°C** ile diğerlerinden (`36, 22, 38`) daha sıcaktır.',
      '45 − 3·2 + 1 = 40°C en yüksek sıcaklığı verir (A)!'],

    // TEST 9 (14 SORU | s. 264–265)
    [9, 1, 264, KONU_ORUNTU, 'B', ['25', '26', '27', '28'],
      'Örüntü 7’şer artmaktadır (`5, 12, 19`): **19 + 7 = 26 (B)**.',
      'Her adımda +7 arttığı için 19 + 7 = 26 gelir!'],
    [9, 2, 264, KONU_ORUNTU, 'A', ['40', '42', '44', '46'],
      '1. adım 4 olduğundan 7. adım: **4 + (6 × 6) = 40 (A)**.',
      '1. adımdan 7. adıma 6 kez +6 eklenir: 4 + 36 = 40!'],
    [9, 3, 264, KONU_ORUNTU, 'D', ['41', '49', '57', '63'],
      '4’er artan `33, 37, 41, 45, 49, 53, 57, 61, 65...` örüntüsünde **63 (D)** yer almaz.',
      '57’den sonra +4 ekleyince 61 ve 65 gelir; 63 bu örüntüde yoktur!'],
    [9, 4, 264, KONU_ORUNTU, 'C', ['41', '40', '39', '38'],
      'Örüntü 3’er azalmaktadır (`36, 33, 30`): **42 − 3 = 39 (C)**.',
      'Üçer azaldığı için 42 − 3 = 39 olur!'],
    [9, 5, 264, KONU_ORUNTU, 'B', ['4 katının 2 fazlası', '6 katının 2 eksiği', '3 katının 4 fazlası', '2 katının 2 fazlası'],
      '6’şar arttığı ve 1. adımı `6×1 − 2 = 4` olduğu için kural **adım sayısının 6 katının 2 eksiğidir (B)**.',
      'Artış miktarı +6 olduğundan adım sayısı 6 ile çarpılıp 2 çıkarılır!'],
    [9, 6, 264, KONU_ORUNTU, 'C', ['5, 9, 13, 17, ...', '4, 10, 16, 20, ...', '6, 11, 16, 21, ...', '7, 11, 15, 19, ...'],
      '`5n + 1` kuralında `n = 1, 2, 3, 4` için **`6, 11, 16, 21, ...` (C)** oluşur.',
      '1. adım 5×1 + 1 = 6 ile başlamalı ve 5’er artmalıdır!'],
    [9, 7, 264, KONU_ORUNTU, 'C', ['8', '6', '4', '2'],
      '4’er azalan örüntüde `M = 86` ve `N = 82` olduğundan farkları **86 − 82 = 4 (C)**.',
      'M = 86, N = 82 olup farkları doğrudan azalış miktarı olan 4’tür!'],
    [9, 8, 264, KONU_ORUNTU, 'A', ['15', '13', '11', '9'],
      'Kibrit sayıları `3, 5, 7...` (`2n + 1`) şeklinde gider; 7. adımda **2 × 7 + 1 = 15 (A)** kibrit vardır.',
      'Her yeni üçgen +2 kibrit ekler: 3 + (6 × 2) = 15!'],
    [9, 9, 265, KONU_ORUNTU, 'C', ['9', '8', '7', '6'],
      'Zemin katta `1, 2`; üst katlarda 4’er daire vardır (6. kat `4×6+2 = 26` ile biter). `27` ve **`28`** nolu daireler **7. kattadır (C)**.',
      'Zemindeki 2 daireyi çıkar (26); 26 ÷ 4 = 6 tam kat + 2 daire arttığı için 28 nolu daire 7. kattadır!'],
    [9, 10, 265, KONU_ORUNTU, 'B', ['28', '35', '41', '42'],
      '1. örüntü `41`’i, 2. örüntü `23` ve `28`’i, 3. örüntü `42`’yi içerir; **35 (B)** hiçbirinin adımı değildir.',
      '13, 18, 23, 28, 33, 38... örüntüsü 35’i atlar!'],
    [9, 11, 265, KONU_ORUNTU, 'A', ['22', '20', '18', '16'],
      'Kitap `12 × 6 = 72` sayfadır. 5 günde `5 × 10 = 50` sayfa okuduğundan 6. güne **72 − 50 = 22 sayfa (A)** kalır.',
      'Toplam 72 sayfadan okunan 50 sayfayı çıkarırsan 22 sayfa kalır!'],
    [9, 12, 265, KONU_ORUNTU, 'D', ['47', '35', '27', '15'],
      'Her adımda adım sayısı kadar kare vardır (`1, 2, 3...`); 7. ve 8. adımlar toplamı **7 + 8 = 15 (D)**.',
      '7. adımda 7 kare, 8. adımda 8 kare bulunur: 7 + 8 = 15!'],
    [9, 13, 265, KONU_ORUNTU, 'C', ['70', '80', '90', '100'],
      'Başlangıç boyu 30 cm olan fidan yılda 10 cm uzuyor; 6 yıl sonra **30 + (6 × 10) = 90 cm (C)** olur.',
      'Dikildiğindeki 30 cm boya 6 × 10 = 60 cm eklemeyi unutma (90 cm)!'],
    [9, 14, 265, KONU_ORUNTU, 'C', ['180', '205', '230', '255'],
      'Tek yön 3 km ücreti `25 + (3 × 30) = 115 TL`; sabah gidiş + akşam dönüş **115 × 2 = 230 TL (C)**.',
      'Sabah gidiş (115 TL) ve akşam dönüş (115 TL) olmak üzere iki biniş var: 230 TL!'],

    // TEST 10 (9 SORU | s. 268–269)
    [10, 1, 268, KONU_ALGORITMA, 'C', ['Yazılım', 'Bilişim', 'Algoritma', 'Veri'],
      'Bir problemi çözmek için tasarlanan adım adım yola **Algoritma (C)** denir.',
      'Çözüm adımları dizisine Algoritma adı verilir!'],
    [10, 2, 268, KONU_ALGORITMA, 'A', ['Akış şeması', 'Komut', 'İşlem', 'Problem'],
      'Algoritmanın geometrik şekiller ve oklarla gösterilmesine **Akış şeması (A)** denir.',
      'Şekillerle kurulan görsel algoritma şeması Akış şemasıdır!'],
    [10, 3, 268, KONU_ALGORITMA, 'C', ['Veri girişi - Karar - Başla bitir', 'Karar - İşlem - Veri girişi', 'Karar verme - Başla bitir - İşlem yapma', 'Veri girişi - Başla bitir - Karar'],
      '1) Eşkenar dörtgen: **Karar verme**, 2) Elips: **Başla bitir**, 3) Dikdörtgen: **İşlem yapma (C)**.',
      'Eşkenar dörtgen karar, elips başla-bitir, dikdörtgen işlem kutusudur!'],
    [10, 4, 268, KONU_ALGORITMA, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Robot bulunduğu kareden **1 adım yukarı, 2 adım sağa** ilerlediğinde B noktasına ulaşır (**B**).',
      'Kareleri saydığında B noktası robotun 1 kare yukarısında ve 2 kare sağındadır!'],
    [10, 5, 268, KONU_ALGORITMA, 'B', ['D', 'C', 'B', 'A'],
      'Robot **1 adım aşağı, 4 adım sola** ilerlediğinde sol alttaki **C noktasına (B şıkkı)** ulaşır.',
      'Hedef nokta C noktasıdır ve C harfi B şıkkında yer almaktadır!'],
    [10, 6, 269, KONU_ALGORITMA, 'A', ['420', '380', '340', '320'],
      '4. adımda `28 × 15` çarpımı yapılır: **28 × 15 = 420 (A)**.',
      '28 × 15 = 420 sonucu ekrana yazılır!'],
    [10, 7, 269, KONU_ALGORITMA, 'D', ['1 - 4', '2 - 6', '2 - 3', '5 - 3'],
      'Su ve tuz eklenmeden çırpıldığı için **5. adım (Tuz ekle) ile 3. adım (Çırp)** yer değiştirmelidir (**D**).',
      'Çırpma adımı su ve tuz eklendikten sonra (5. adımda) yapılmalıdır!'],
    [10, 8, 269, KONU_ALGORITMA, 'B', ['II - III - I - IV', 'II - I - IV - III', 'III - IV - I - II', 'III - I - II - IV'],
      'Doğru sıra: **II. Evden çık ➔ I. Markete git ➔ IV. Ekmeği al ➔ III. Parayı öde (B)**.',
      'Önce evden çıkılır (II), markete gidilir (I), ekmek alınır (IV) ve para ödenir (III)!'],
    [10, 9, 269, KONU_ALGORITMA, 'C', ['A (10, 8)', 'B (9, 7)', 'C (11, 10)', 'D (11, 11)'],
      '`2 × (a + b) = 42 ➔ a + b = 21 cm` olduğundan kenarları **11 cm ve 10 cm (C)** olan dikdörtgendir.',
      'Kısa ve uzun kenar toplamı 42 ÷ 2 = 21 cm olan şık 11 + 10 = 21 cm ile C’dir!']
  ];

  /* 3. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME */
  const sorular = HAM_SORULAR_T6P2.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const dosyaYolu = `sorular/tema6/test${testNo}_s${String(soruNo).padStart(2, '0')}.png`;
    const siklar = { A: sikDizi[0], B: sikDizi[1], C: sikDizi[2], D: sikDizi[3] };
    const hataAnalizi = {};
    ['A', 'B', 'C', 'D'].forEach((h) => { if (h !== dogru) hataAnalizi[h] = `🕵️ Hata Dedektifi: ${ozelIpucu}`; });

    return {
      id: `t6_test${testNo}_s${soruNo}`,
      temaNo: 6, testNo, soruNo, altKonu,
      sayfaNo: `Test ${testNo} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: `Test ${testNo}`,
      svg: `<div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
        <img src="${dosyaYolu}" alt="6. Tema Test ${testNo} Soru ${soruNo}"
          onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
          style="width:100%;max-width:535px;max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);" />
        <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
          📂 <b>${dosyaYolu}</b> görseli bekleniyor (<code>sorular_tema6.zip</code> ➔ <code>sorular/tema6/</code>).
        </div>
      </div>`,
      metin: '<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele ve doğru seçeneği işaretle:</div>',
      siklar, dogru, hataAnalizi,
      cozumAdimlari: [`**6. Tema • Test ${testNo} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`, cozumMetni, `✅ Doğru Cevap: **${dogru} Şıkkı**`],
      ikizUret: IKIZ_HARITASI_T6P2[altKonu] || ikizIslemOnceligi
    };
  });

  const paket = {
    paketId: 'tema6_paket2_test7_10',
    paketAdi: '6. Tema Paket 2 (Test 7–10 | s. 258–269)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* 4. FİHRİST VE HIZLI TEST BARINI YENİLEME */
  function tema6Paket2Yenile() {
    fihristAltKonulariOnar();
    const app = window.Mat5Uygulama;
    if (!app) return;
    ['fihristCiz', 'haritaGuncelle', 'mufredatCiz', 'solMenuCiz', 'arayuzGuncelle'].forEach((fn) => {
      if (typeof app[fn] === 'function') { try { app[fn](); } catch (_) {} }
    });
    if (app.aktifSoru && app.aktifSoru.temaNo === 6) app.soruYukle(app.aktifSoru);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tema6Paket2Yenile);
  } else {
    setTimeout(tema6Paket2Yenile, 0);
  }
})();