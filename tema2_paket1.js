/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 2. TEMA PAKET 1 (TEST 1–11 | 121 SORU | s. 76–109)
 * Konular: Doğal Sayıları Okuma/Yazma, Bölükler-Basamaklar-Çözümleme,
 *          Karşılaştırma ve Sıralama, Toplama ve Çıkarma, Zihinden İşlem ve
 *          Tahmin, Çarpma-Tahmin-Zihinden Çarpma, Doğal Sayılarla Bölme
 * Dosya: tema2_paket1.js
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. YARDIMCI FONKSİYONLAR VE 7 ADET VEKTÖREL SVG İKİZ SORU ÜRETİCİSİ
   * -------------------------------------------------------------------------- */
  function rastgeleSec(dizi) {
    return dizi[Math.floor(Math.random() * dizi.length)];
  }

  function binlikBosluklu(sayi) {
    return String(sayi).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function benzersizDegerUret(deger, kullanilan) {
    const ham = String(deger);
    const sayiEslesme = ham.match(/^([^0-9-]*)(\d[\d\s]*)(.*)$/);
    if (sayiEslesme) {
      const onEk = sayiEslesme[1];
      const boslukluMu = /\s/.test(sayiEslesme[2]);
      const temel = Number(sayiEslesme[2].replace(/\s+/g, ''));
      const sonEk = sayiEslesme[3];
      const adim = temel >= 1000 && temel % 100 === 0 ? 200 : 4;
      for (const f of [adim, -adim, adim * 2, -adim * 2, adim * 3, 3, 7, 15]) {
        const yeniSayi = temel + f;
        if (yeniSayi <= 0) continue;
        const formatli = boslukluMu ? String(yeniSayi).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(yeniSayi);
        const aday = `${onEk}${formatli}${sonEk}`;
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

  // İkiz Üretici 1: Doğal Sayıları Okuma ve Yazma
  function ikizOkumaYazma() {
    const sablon = rastgeleSec([
      { okunus: 'Dört yüz on beş milyon yedi bin altmış iki', dogru: '415 007 062', y1: '415 070 062', y2: '415 700 620', y3: '415 007 602' },
      { okunus: 'İki yüz sekiz milyar kırk milyon üç yüz beş bin on dokuz', dogru: '208 040 305 019', y1: '208 400 305 019', y2: '208 004 305 019', y3: '208 040 350 019' },
      { okunus: 'Yetmiş üç milyar altı milyon seksen bin dört yüz beş', dogru: '73 006 080 405', y1: '73 060 080 405', y2: '73 006 800 405', y3: '73 600 080 450' },
      { okunus: 'Dokuz yüz iki milyon elli dört bin yedi', dogru: '902 054 007', y1: '902 540 007', y2: '902 054 070', y3: '920 054 007' }
    ]);

    const svg = `
      <svg viewBox="0 0 420 120" class="soru-svg">
        <rect x="18" y="18" width="384" height="84" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
        <text x="210" y="46" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e40af">📢 OKUNUŞ KARTI</text>
        <text x="210" y="74" text-anchor="middle" font-size="13.2" font-weight="800" fill="#0f172a">"${sablon.okunus}"</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: sablon.dogru, dogruMu: true },
      { deger: sablon.y1, dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Her bölükte 3 basamak bulunmalıdır! Eksik basamakların soluna koyduğun sıfırların yerini kontrol et.' },
      { deger: sablon.y2, dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Binler veya birler bölüğünde yüzler basamağı söylenmediğinde o basamağa 0 yazmalısın!' },
      { deger: sablon.y3, dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Onlar ve yüzler basamağındaki sıfırların sırası kaymış görünüyor; bölükleri sağdan sola 3’erli kontrol et.' }
    ]);

    return {
      id: 'ikiz_t2_okuma_' + Date.now(),
      temaNo: 2,
      altKonu: 'Doğal Sayıları Okuma/Yazma',
      sayfaNo: '♾️ İkiz Soru • Test 1',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Yukarıdaki kartta okunuşu verilen doğal sayının rakamlarla yazılışı aşağıdakilerden hangisidir?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. En soldaki bölük dışında kalan her bölük **3 basamaklı** olmak zorundadır; söylenmeyen basamaklara **0** yazılır.`,
        `2. Bölükler sırayla birleştirildiğinde doğru yazılış **${sablon.dogru}** olur.`
      ],
      ikizUret: ikizOkumaYazma
    };
  }

  // İkiz Üretici 2: Bölükler, Basamak Değeri ve Çözümleme
  function ikizBolukBasamak() {
    const mil = rastgeleSec([34, 52, 68, 83]);
    const mln = rastgeleSec([407, 519, 628, 736]);
    const bin = rastgeleSec([245, 318, 492]);
    const bir = rastgeleSec([164, 527, 839]);
    const tamSayi = `${mil} ${mln} ${bin} ${bir}`;
    const onMilyarRakam = Number(String(mil)[0]);
    const milyonRakam = Number(String(mln)[2]);
    const onMilyarDeger = onMilyarRakam * 10000000000;
    const toplam = onMilyarDeger + milyonRakam;

    const bolukler = [
      { ad: 'Milyarlar', val: mil, renk: '#dbeafe', kenar: '#2563eb' },
      { ad: 'Milyonlar', val: mln, renk: '#fef3c7', kenar: '#d97706' },
      { ad: 'Binler', val: bin, renk: '#dcfce7', kenar: '#16a34a' },
      { ad: 'Birler', val: bir, renk: '#fae8ff', kenar: '#9333ea' }
    ];

    const svg = `
      <svg viewBox="0 0 420 120" class="soru-svg">
        ${bolukler.map((b, i) => `
          <rect x="${16 + i * 99}" y="22" width="91" height="74" rx="10" fill="${b.renk}" stroke="${b.kenar}" stroke-width="2"/>
          <text x="${61 + i * 99}" y="45" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${b.ad}</text>
          <text x="${61 + i * 99}" y="76" text-anchor="middle" font-size="21" font-weight="900" fill="#0f172a">${b.val}</text>
        `).join('')}
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: binlikBosluklu(toplam), dogruMu: true },
      { deger: binlikBosluklu(onMilyarRakam * 1000000000 + milyonRakam), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: On milyarlar basamağında rakamın sağında 9 değil 10 tane sıfır bulunur!' },
      { deger: String(onMilyarRakam + milyonRakam), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: İkisinin de sayı değerini topladın! On milyarlar basamağının BASAMAK DEĞERİ isteniyor.' },
      { deger: binlikBosluklu(onMilyarDeger + milyonRakam * 1000000), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Milyonlar basamağının basamak değeri değil, SAYI DEĞERİ (yalnızca rakamın kendisi) soruluyor!' }
    ]);

    return {
      id: 'ikiz_t2_boluk_' + Date.now(),
      temaNo: 2,
      altKonu: 'Bölükler, Basamaklar, Basamak Değeri ve Çözümleme',
      sayfaNo: '♾️ İkiz Soru • Test 1 & 3',
      zorluk: 'İkiz Pekiştirme',
      metin: `Bölükleri verilen ${tamSayi} sayısının milyonlar basamağındaki rakamın sayı değeri ile on milyarlar basamağındaki rakamın basamak değerinin toplamı kaçtır?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Milyonlar basamağındaki rakam **${milyonRakam}** olduğundan **sayı değeri = ${milyonRakam}** olur.`,
        `2. On milyarlar basamağındaki rakam **${onMilyarRakam}** olduğundan **basamak değeri = ${binlikBosluklu(onMilyarDeger)}** olur.`,
        `3. Toplamları: **${binlikBosluklu(toplam)}** bulunur.`
      ],
      ikizUret: ikizBolukBasamak
    };
  }

  // İkiz Üretici 3: Doğal Sayıları Karşılaştırma ve Sıralama
  function ikizKarsilastirmaSiralama() {
    const sinirRakam = rastgeleSec([4, 5, 6, 7]);
    // 4 628 950 120 > 4 ▲35 100 000 -> ▲ yerine 0..sinirRakam-1 gelebilir!
    const solBas = rastgeleSec([3, 4, 6, 8]);
    const toplam = ((sinirRakam - 1) * sinirRakam) / 2; // 0 + 1 + ... + (sinirRakam - 1)
    const yanlisDahil = toplam + sinirRakam;

    const svg = `
      <svg viewBox="0 0 420 110" class="soru-svg">
        <rect x="18" y="24" width="384" height="64" rx="12" fill="#fefce8" stroke="#eab308" stroke-width="2.4"/>
        <text x="210" y="63" text-anchor="middle" font-size="18.5" font-weight="900" fill="#0f172a">
          ${solBas} ${sinirRakam}24 890 125  &gt;  ${solBas} ▲32 100 400
        </text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(toplam), dogruMu: true },
      { deger: String(yanlisDahil), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ▲ yerine ${sinirRakam} yazarsan yanındaki yüzler/onlar yüzünden (${sinirRakam}24 < ${sinirRakam}32) sağdaki sayı daha büyük olur! ${sinirRakam} yazılamaz.` },
      { deger: String(sinirRakam), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${sinirRakam} kaç farklı rakam yazılabileceğidir (0’dan ${sinirRakam - 1}’e kadar); soruda bu rakamların TOPLAMI soruluyor!` },
      { deger: String(toplam + 2), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 0’dan ${sinirRakam - 1}’e kadar olan rakamları toplamalısın.` }
    ]);

    const liste = Array.from({ length: sinirRakam }, (_, i) => i).join(' + ');
    return {
      id: 'ikiz_t2_sira_' + Date.now(),
      temaNo: 2,
      altKonu: 'Karşılaştırma ve Sıralama',
      sayfaNo: '♾️ İkiz Soru • Test 2',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Yukarıda verilen karşılaştırmanın doğru olması için ▲ yerine yazılabilecek rakamların toplamı kaçtır?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. İki sayı da 10 basamaklıdır ve milyarlar bölüğü (${solBas}) eşittir.`,
        `2. Soldaki milyonlar bölüğü **${sinirRakam}24**, sağdaki **▲32**’dir. ▲ = ${sinirRakam} olursa ${sinirRakam}24 > ${sinirRakam}32 yanlış olacağından ▲ yerine **0’dan ${sinirRakam - 1}’e kadar** rakamlar gelebilir.`,
        `3. Toplamları: **${liste} = ${toplam}** bulunur.`
      ],
      ikizUret: ikizKarsilastirmaSiralama
    };
  }

  // İkiz Üretici 4: Doğal Sayılarla Toplama ve Çıkarma
  function ikizToplamaCikarma() {
    const r1 = rastgeleSec([3450, 4280, 5160]);
    const r2 = rastgeleSec([6120, 7340, 8250]);
    const c1 = rastgeleSec([1890, 2145, 2475]);
    const c2 = rastgeleSec([1230, 1565, 1725]);
    // Çıkarma tablosu: ■ = r1 - c1, ▲ = r2 - c2 -> ▲ - ■
    const kare = r1 - c1;
    const ucgen = r2 - c2;
    const fark = ucgen - kare;

    const svg = `
      <svg viewBox="0 0 380 155" class="soru-svg">
        <rect x="45" y="14" width="290" height="126" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
        <line x1="135" y1="14" x2="135" y2="140" stroke="#93c5fd" stroke-width="1.8"/>
        <line x1="235" y1="14" x2="235" y2="140" stroke="#93c5fd" stroke-width="1.8"/>
        <line x1="45" y1="54" x2="335" y2="54" stroke="#93c5fd" stroke-width="1.8"/>
        <line x1="45" y1="97" x2="335" y2="97" stroke="#93c5fd" stroke-width="1.8"/>
        <text x="90" y="40" text-anchor="middle" font-weight="900" font-size="20" fill="#dc2626">−</text>
        <text x="185" y="40" text-anchor="middle" font-weight="800" font-size="15">${c1}</text>
        <text x="285" y="40" text-anchor="middle" font-weight="800" font-size="15">${c2}</text>
        <text x="90" y="82" text-anchor="middle" font-weight="800" font-size="15">${r1}</text>
        <text x="185" y="82" text-anchor="middle" font-weight="900" font-size="17" fill="#2563eb">■</text>
        <text x="285" y="82" text-anchor="middle" font-weight="700" font-size="14" fill="#64748b">${r1 - c2}</text>
        <text x="90" y="125" text-anchor="middle" font-weight="800" font-size="15">${r2}</text>
        <text x="185" y="125" text-anchor="middle" font-weight="700" font-size="14" fill="#64748b">${r2 - c1}</text>
        <text x="285" y="125" text-anchor="middle" font-weight="900" font-size="17" fill="#d97706">▲</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(fark), dogruMu: true },
      { deger: String(fark + 100), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Komşudan yüzlük/onluk bozarken 100 fark oluşmuş! Sağdaki Akıllı 4 İşlem panelinde alt alta yazarak kontrol et.' },
      { deger: String(ucgen + kare), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: ▲ ile ■ değerlerini topladın; soruda ▲ − ■ FARKI soruluyor!' },
      { deger: String(fark - 10), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Onlar basamağındaki onluk bozmayı kontrol et!' }
    ]);

    return {
      id: 'ikiz_t2_topcik_' + Date.now(),
      temaNo: 2,
      altKonu: 'Toplama ve Çıkarma',
      sayfaNo: '♾️ İkiz Soru • Test 4–6',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Yukarıdaki çıkarma tablosunda satırdaki sayıdan sütundaki sayı çıkarılmaktadır. Buna göre ▲ − ■ işleminin sonucu kaçtır? (Sağdaki Akıllı 4 İşlem kutusunu kullanabilirsin!)',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. **■ = ${r1} − ${c1} = ${kare}** bulunur.`,
        `2. **▲ = ${r2} − ${c2} = ${ucgen}** bulunur.`,
        `3. Farkları: **▲ − ■ = ${ucgen} − ${kare} = ${fark}** olur.`
      ],
      ikizUret: ikizToplamaCikarma
    };
  }

  // İkiz Üretici 5: Zihinden Toplama/Çıkarma ve Tahmin
  function ikizZihindenTahmin() {
    const a = rastgeleSec([2485, 3674, 4891, 5368]);
    const b = rastgeleSec([1918, 2436, 3129]);
    const c = rastgeleSec([1582, 2265, 2714]);
    const yuvarla100 = (x) => Math.round(x / 100) * 100;
    const tahA = yuvarla100(a), tahB = yuvarla100(b), tahC = yuvarla100(c);
    const toplamTahmin = tahA + tahB + tahC;
    const binlikTahmin = Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000 + Math.round(c / 1000) * 1000;

    const svg = `
      <svg viewBox="0 0 400 155" class="soru-svg">
        <rect x="35" y="14" width="105" height="36" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="87" y="37" text-anchor="middle" font-weight="800" font-size="15">${a}</text>
        <rect x="175" y="14" width="105" height="36" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="227" y="37" text-anchor="middle" font-weight="800" font-size="15">${b}</text>
        <line x1="95" y1="50" x2="150" y2="75" stroke="#475569" stroke-width="2"/>
        <line x1="220" y1="50" x2="165" y2="75" stroke="#475569" stroke-width="2"/>
        <circle cx="157" cy="78" r="13" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
        <text x="157" y="83" text-anchor="middle" font-weight="900" font-size="16">+</text>
        <rect x="275" y="64" width="100" height="36" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="325" y="87" text-anchor="middle" font-weight="800" font-size="15">${c}</text>
        <line x1="168" y1="88" x2="235" y2="122" stroke="#475569" stroke-width="2"/>
        <line x1="315" y1="100" x2="252" y2="122" stroke="#475569" stroke-width="2"/>
        <rect x="195" y="114" width="100" height="32" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="245" y="135" text-anchor="middle" font-weight="900" font-size="15" fill="#b45309">Tahmin = ?</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(toplamTahmin), dogruMu: true },
      { deger: String(toplamTahmin - 100), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Onlar basamağı 5 veya 5’ten büyük olan sayıyı üst yüzlüğe yuvarlamayı unuttuğun için 100 eksik çıktı!' },
      { deger: String(toplamTahmin + 100), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Onlar basamağı 5’ten küçük olan sayıyı bir üst yüzlüğe yuvarladın; 5’ten küçükse kendi yüzlüğünde kalır!' },
      { deger: String(binlikTahmin === toplamTahmin ? toplamTahmin + 200 : binlikTahmin), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Sayıları binliğe değil, EN YAKIN YÜZLÜĞE yuvarlamalısın!' }
    ]);

    return {
      id: 'ikiz_t2_tahmin_' + Date.now(),
      temaNo: 2,
      altKonu: 'Zihinden Toplama/Çıkarma ve Tahmin',
      sayfaNo: '♾️ İkiz Soru • Test 7',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Şemadaki toplama işlemlerini sayıları en yakın yüzlüğe yuvarlayarak tahmin eden bir öğrencinin bulacağı sonuç kaçtır?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Sayıları en yakın yüzlüğe yuvarlayalım: **${a} ➔ ${tahA}**, **${b} ➔ ${tahB}**, **${c} ➔ ${tahC}**.`,
        `2. Yuvarlanmış sayıları toplayalım: **${tahA} + ${tahB} + ${tahC} = ${toplamTahmin}** bulunur.`
      ],
      ikizUret: ikizZihindenTahmin
    };
  }

  // İkiz Üretici 6: Çarpma, Tahmin ve Zihinden Çarpma
  function ikizCarpmaVeTahmin() {
    const s1 = rastgeleSec([135, 146, 164, 175, 215]);
    const bOnlar = rastgeleSec([2, 3, 4]);
    const bBirler = rastgeleSec([2, 3, 4]);
    const s2 = bOnlar * 10 + bBirler;
    const ara1 = s1 * bBirler;
    const ara2 = s1 * bOnlar;
    const yanlisSonuc = ara1 + ara2; // Sola kaydırmadan toplama hatası!
    const gercekSonuc = s1 * s2;
    const fark = gercekSonuc - yanlisSonuc;

    const svg = `
      <svg viewBox="0 0 360 165" class="soru-svg">
        <rect x="75" y="10" width="210" height="145" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
        <text x="215" y="36" text-anchor="end" font-family="monospace" font-size="18" font-weight="900">${s1}</text>
        <text x="215" y="58" text-anchor="end" font-family="monospace" font-size="18" font-weight="900">${s2}</text>
        <text x="135" y="58" font-family="monospace" font-size="17" font-weight="900">×</text>
        <line x1="130" y1="66" x2="225" y2="66" stroke="#0f172a" stroke-width="2"/>
        <text x="215" y="88" text-anchor="end" font-family="monospace" font-size="17" font-weight="800" fill="#1e3a8a">${ara1}</text>
        <text x="215" y="110" text-anchor="end" font-family="monospace" font-size="17" font-weight="800" fill="#dc2626">${ara2}</text>
        <text x="130" y="110" font-family="monospace" font-size="17" font-weight="900">+</text>
        <line x1="130" y1="118" x2="225" y2="118" stroke="#0f172a" stroke-width="2"/>
        <text x="215" y="142" text-anchor="end" font-family="monospace" font-size="18" font-weight="900" fill="#dc2626">${yanlisSonuc}</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(fark), dogruMu: true },
      { deger: String(gercekSonuc), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${gercekSonuc} işlemin gerçek sonucudur! Soruda hatalı sonucun (${yanlisSonuc}) gerçek sonuçtan KAÇ EKSİK olduğu soruluyor.` },
      { deger: String(fark + 100), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çıkarma işleminde yüzler basamağında 100 kayma oluştu; sağ panelde "${gercekSonuc} - ${yanlisSonuc}" işlemini kontrol et!` },
      { deger: String(ara2 * 10), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Gerçek sonuç (${gercekSonuc}) ile defterdeki hatalı sonucun (${yanlisSonuc}) farkını almalısın!` }
    ]);

    return {
      id: 'ikiz_t2_carpma_' + Date.now(),
      temaNo: 2,
      altKonu: 'Çarpma, Tahmin ve Zihinden Çarpma',
      sayfaNo: '♾️ İkiz Soru • Test 8–10',
      zorluk: 'İkiz Pekiştirme',
      metin: `Defterde ${s1} × ${s2} işlemi yapılırken ikinci ara çarpım (${ara2}) bir basamak sola kaydırılmadan toplanmış ve ${yanlisSonuc} bulunmuştur. Buna göre bulunan sonuç gerçek sonuçtan kaç eksiktir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. İkinci ara çarpım bir basamak sola kaydırıldığında gerçek sonuç: **${s1} × ${s2} = ${gercekSonuc}** olur.`,
        `2. Hatalı sonuç ile gerçek sonuç arasındaki fark: **${gercekSonuc} − ${yanlisSonuc} = ${fark}** eksiktir.`
      ],
      ikizUret: ikizCarpmaVeTahmin
    };
  }

  // İkiz Üretici 7: Doğal Sayılarla Bölme İşlemi
  function ikizBolme() {
    const bolen = rastgeleSec([12, 14, 15, 16, 18]);
    const bolum = rastgeleSec([114, 123, 128, 132, 145]);
    const kalan = rastgeleSec([3, 5, 7, 9, 11]);
    const bolunen = bolen * bolum + kalan;
    const toplam = bolum + kalan;

    const svg = `
      <svg viewBox="0 0 340 135" class="soru-svg">
        <text x="145" y="45" text-anchor="end" font-family="monospace" font-size="22" font-weight="900" fill="#0f172a">${bolunen}</text>
        <line x1="160" y1="18" x2="160" y2="115" stroke="#0f172a" stroke-width="3"/>
        <line x1="160" y1="56" x2="255" y2="56" stroke="#0f172a" stroke-width="3"/>
        <text x="178" y="45" font-family="monospace" font-size="22" font-weight="900" fill="#1d4ed8">${bolen}</text>
        <text x="178" y="88" font-family="monospace" font-size="18" font-weight="900" fill="#d97706">▲ (Bölüm)</text>
        <text x="80" y="108" font-family="monospace" font-size="17" font-weight="900" fill="#059669">■ (Kalan)</text>
      </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: String(toplam), dogruMu: true },
      { deger: String(bolum), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${bolum} sadece bölümdür (▲)! Kalanı (■ = ${kalan}) bölüme eklemeyi unuttun.` },
      { deger: String(toplam - 10), dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sağ paneldeki Akıllı 4 İşlem kutusuna "${bolunen} / ${bolen}" yazarak bölme merdiveninde adım adım kontrol edebilirsin!` },
      { deger: String(bolum - kalan), dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Bölüm ile kalanın farkını değil, TOPLAMINI bulmalısın!' }
    ]);

    return {
      id: 'ikiz_t2_bolme_' + Date.now(),
      temaNo: 2,
      altKonu: 'Bölme, Tahmin, Zihinden Bölme ve Kalanı Yorumlama',
      sayfaNo: '♾️ İkiz Soru • Test 11',
      zorluk: 'İkiz Pekiştirme',
      metin: `Yukarıda verilen bölme işleminde bölüm (▲) ile kalanın (■) toplamı kaçtır? (Sağdaki Akıllı 4 İşlem kutusuna "${bolunen} / ${bolen}" yazarak merdivende çözebilirsin!)`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. **${bolunen} ÷ ${bolen}** bölme işlemi yapıldığında **Bölüm (▲) = ${bolum}** ve **Kalan (■) = ${kalan}** bulunur (${bolen} × ${bolum} = ${bolen * bolum}, ${bolunen} − ${bolen * bolum} = ${kalan}).`,
        `2. Bölüm ile kalanın toplamı: **${bolum} + ${kalan} = ${toplam}** olur.`
      ],
      ikizUret: ikizBolme
    };
  }

  const IKIZ_HARITASI_T2P1 = {
    'Doğal Sayıları Okuma/Yazma': ikizOkumaYazma,
    'Bölükler, Basamaklar, Basamak Değeri ve Çözümleme': ikizBolukBasamak,
    'Karşılaştırma ve Sıralama': ikizKarsilastirmaSiralama,
    'Toplama ve Çıkarma': ikizToplamaCikarma,
    'Zihinden Toplama/Çıkarma ve Tahmin': ikizZihindenTahmin,
    'Çarpma, Tahmin ve Zihinden Çarpma': ikizCarpmaVeTahmin,
    'Bölme, Tahmin, Zihinden Bölme ve Kalanı Yorumlama': ikizBolme
  };

  /* --------------------------------------------------------------------------
   * 2. TEST 1–11 TÜM 121 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozum, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_OKUMA = 'Doğal Sayıları Okuma/Yazma';
  const KONU_BOLUK = 'Bölükler, Basamaklar, Basamak Değeri ve Çözümleme';
  const KONU_SIRA = 'Karşılaştırma ve Sıralama';
  const KONU_TOPCIK = 'Toplama ve Çıkarma';
  const KONU_ZIHIN_TC = 'Zihinden Toplama/Çıkarma ve Tahmin';
  const KONU_CARPMA = 'Çarpma, Tahmin ve Zihinden Çarpma';
  const KONU_BOLME = 'Bölme, Tahmin, Zihinden Bölme ve Kalanı Yorumlama';

  const GENIS_GORSEL_T2P1 = new Set([
    '3_1', '3_2', '3_3', '5_13', '6_9', '9_4', '9_5', '9_6'
  ]);

  const HAM_SORULAR_T2P1 = [
    // ==================== TEST 1 (13 SORU | s. 76–77) ====================
    [1, 1, 76, KONU_OKUMA, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Bölükler soldan sağa: **181** (yüz seksen bir milyar), **007** (yedi milyon), **435** (dört yüz otuz beş bin), **040** (kırk). Birleştirildiğinde **B şıkkı** elde edilir.',
      'Milyonlar bölüğündeki "007" yetmiş milyon değil, **yedi milyon** olarak okunur; birler bölüğündeki "040" ise unutulmamalıdır!'],
    [1, 2, 76, KONU_OKUMA, 'C', ['312 414 518', '312 441 508', '312 144 508', '312 144 518'],
      'Milyonlar bölüğü **312**, binler bölüğü **144** (yüz kırk dört bin) ve birler bölüğü **508** (beş yüz sekiz, onlar basamağı 0!) olduğundan sayı **312 144 508 (C)** olur.',
      '"Beş yüz sekiz" ifadesinde onluk olmadığı için birler bölüğü 518 değil **508** yazılmalıdır!'],
    [1, 3, 76, KONU_BOLUK, 'D', ['7', '12', '15', '18'],
      '`25 387 309` sayısının sağdan ikinci üçlü grubu olan **binler bölüğünde `387`** vardır. Rakamları toplamı: **3 + 8 + 7 = 18 (D)**.',
      'Sağdan 3’erli ayır: 309 (birler), **387 (binler)**, 25 (milyonlar). Binler bölüğündeki 3, 8 ve 7’yi toplamalısın!'],
    [1, 4, 76, KONU_BOLUK, 'A', ['7', '8', '6', '9'],
      '`708 645 387 199` sayısının en solundaki **yüz milyarlar basamağında `7`** rakamı vardır. Bir rakamın **sayı değeri** rakamın kendisidir: **7 (A)**.',
      'Sayı değeri basamağa göre sıfır almaz; doğrudan o basamaktaki rakamın kendisidir (yüz milyarlarda 7 var)!'],
    [1, 5, 76, KONU_OKUMA, 'C', ['798', '916', '184', '173'],
      '`184916` sayısının sağına `798173` yazıldığında 12 basamaklı **`184 916 798 173`** oluşur. Sağdan 3’erli ayrıldığında en soldaki **milyarlar bölüğü `184` (C)** olur.',
      '12 basamaklı sayıyı sağdan sola 3’erli ayır: 173 (birler), 798 (binler), 916 (milyonlar), **184 (milyarlar)**!'],
    [1, 6, 76, KONU_OKUMA, 'A', ['15', '12', '9', '6'],
      '"İki yüz yetmiş altı milyon..." diye başlayan sayının **milyonlar bölüğü `276`**’dır. Rakamları toplamı: **2 + 7 + 6 = 15 (A)**.',
      'Sadece "milyon" kelimesinden önce söylenen 276 sayısının rakamlarını toplamalısın: 2 + 7 + 6 = 15!'],
    [1, 7, 76, KONU_BOLUK, 'B', ['3', '4', '5', '6'],
      '`12 507 9▲1 902` sayısındaki bilinen rakamları toplayalım: **1+2+5+0+7+9+1+9+0+2 = 36**. Toplamın 40 olması için **▲ = 40 − 36 = 4 (B)** olmalıdır.',
      'Bilinen tüm rakamları dikkatle topla (toplamı 36 yapıyor), sonra 40’tan 36’yı çıkar!'],
    [1, 8, 77, KONU_BOLUK, 'D', ['80 000 000', '70 000 000', '700 000 000', '80 000 000 000'],
      '`785 372 691 281` sayısının milyarlar bölüğü `785` olup **on milyarlar basamağında `8`** vardır. Basamak değeri **8 × 10 000 000 000 = 80 000 000 000 (D)** olur.',
      'On milyonlar (80 000 000) ile ON MİLYARLAR (10 sıfırlı: 80 000 000 000) basamağını karıştırma!'],
    [1, 9, 77, KONU_BOLUK, 'B', ['4000', '3000', '2000', '1000'],
      'Bölükler karışık sırada verilmiş! Sıraya dizelim: **`76 103 485`**. Binler bölüğündeki `103`’ün en sağındaki rakam **binler basamağıdır (`3`)**; basamak değeri **3000 (B)**’dir.',
      'Bölüklerin veriliş sırasına kanma! Önce Milyonlar (76) - Binler (103) - Birler (485) şeklinde diz; binler basamağında 3 var!'],
    [1, 10, 77, KONU_BOLUK, 'A', ['60 006 000', '60 006 600', '60 006 060', '60 000 660'],
      'Sayı **`168 526 027`**’dir. 6 rakamlarından biri **on milyonlar** basamağında (**60 000 000**), diğeri **binler** basamağındadır (**6 000**). Toplamları: **60 006 000 (A)**.',
      'Sayıyı rakamla yaz: 168 526 027. İki tane 6 rakamı var: 60 000 000 + 6 000 = 60 006 000!'],
    [1, 11, 77, KONU_BOLUK, 'D', ['20 000 000 003', '7', '80 003', '40 000 000 003'],
      '`42 073 981 137` sayısında milyonlar basamağındaki `3`’ün **sayı değeri ▲ = 3**, on milyarlar basamağındaki `4`’ün **basamak değeri ■ = 40 000 000 000**’dir. Toplamları: **40 000 000 003 (D)**.',
      'Milyarlar bölüğündeki "42" iki basamaklıdır: 2 milyarlar, **4 ise on milyarlar** basamağındadır!'],
    [1, 12, 77, KONU_OKUMA, 'B', ['7', '6', '5', '4'],
      'Hedef sayı **`204 102 310 223`** olup rakamları (gereken toplam boncuk sayısı) toplamı **2+0+4+1+0+2+3+1+0+2+2+3 = 20**’dir. Abaküste mevcut olan **14** boncuğa **20 − 14 = 6 boncuk (B)** daha eklenmelidir.',
      'Hedef sayıyı 204 102 310 223 olarak yazıp her çubukta eksik kalan boncuk sayısını tek tek topla!'],
    [1, 13, 77, KONU_SIRA, 'A', ['2 185 442', '2 194 363', '2 197 302', '2 542 486'],
      '7 basamaklı `2 19_ 363` sayısında silinen binler basamağı en küçük rakam olan **0** bile olsa nüfus en az **`2 190 363`** olur. Bu değer **`2 185 442` (A)** sayısından **kesinlikle büyüktür**.',
      '"Kesinlikle büyüktür" sorularında silinen basamağa olabilecek EN KÜÇÜK rakamı (0) vererek karşılaştır: 2 190 363 > 2 185 442!'],

    // ==================== TEST 2 (11 SORU | s. 80–81) ====================
    [2, 1, 80, KONU_SIRA, 'D', ['234 673 211 053', '245 123 567 235', '238 672 991 895', '24 158 191 238'],
      'Önce **basamak sayılarını** saymalıyız! A, B ve C şıkları **12 basamaklı**, D şıkkındaki `24 158 191 238` ise **11 basamaklı** olduğu için en küçüktür (**D**).',
      'En soldaki rakama bakmadan önce BASAMAK SAYISINI say! 11 basamaklı sayı, 12 basamaklı sayıdan her zaman küçüktür.'],
    [2, 2, 80, KONU_SIRA, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'D şıkkında `26 657 004` ile `26 675 004` karşılaştırılırken on binler basamağında **5 < 7** olduğu için `26 657 004` daha küçüktür; `>` yazılması **yanlıştır (D)**.',
      'Binler bölüğüne dikkatli bak: Solda 657, sağda 675 yazıyor; 657 > 675 yanlıştır!'],
    [2, 3, 80, KONU_SIRA, 'B', ['I < II < III', 'II < III < I', 'II < I < III', 'III < II < I'],
      'Milyonlar bölüklerini karşılaştıralım: **199 < 200 < 201** olduğundan küçükten büyüğe doğru sıralama **II < III < I (B)** olur.',
      'Üçü de 9 basamaklı olduğu için milyonlar bölüklerine bakman yeterli: 199 milyon (II) < 200 milyon (III) < 201 milyon (I)!'],
    [2, 4, 80, KONU_SIRA, 'A', ['98 765 431', '98 765 432', '99 888 777', '99 999 999'],
      '8 basamaklı, **rakamları farklı** en büyük sayıda soldan sağa `9, 8, 7, 6, 5, 4, 3` dizilir; sayı **tek** olacağı için birler basamağına 2 yerine **1** yazılır: **`98 765 431` (A)**.',
      'B şıkkındaki 98 765 432 çift sayıdır! Soru hem "rakamları farklı" hem de "TEK" doğal sayı istiyor.'],
    [2, 5, 80, KONU_SIRA, 'C', ['999 020 999', '987 020 654', '964 875 321', '965 875 321'],
      'D şıkkında **5** rakamı iki kez kullanılmıştır (rakamları farklı değil!). Rakamları farklı, binler bölüğü toplamı **8 + 7 + 5 = 20** olan en büyük 9 basamaklı sayı **`964 875 321` (C)**’dir.',
      'Süper tuzak: D şıkkındaki 965 875 321 sayısında "5" rakamı iki kere kullanılmış! Rakamları farklı olan C şıkkıdır.'],
    [2, 6, 80, KONU_SIRA, 'C', ['325 857 010', '326 367 328', '326 592 987', '326 589 415'],
      'En büyük milyonlar bölüğü `326` (B, C, D); binler bölüklerinde ise **592 > 589 > 367** olduğundan en büyük sayı **`326 592 987` (C)**’dir.',
      'Soldan sağa basamak basamak ilerle: 326’lar eşit, yüz binlerde 5’ler eşit, on binlerde 9 > 8 olduğu için C en büyüktür!'],
    [2, 7, 81, KONU_SIRA, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '`999 999 999 998` sayısı 12 basamaklıdır, rakamları aynı kullanılmıştır (rakamları farklı değil) ve sonu **8** ile bittiği için **12 basamaklı en büyük çift sayıdır (C)**.',
      '12 basamaklı en büyük sayı 999 999 999 999’dur; birler basamağı 8 yapıldığı için en büyük ÇİFT sayı sorulmuştur!'],
    [2, 8, 81, KONU_SIRA, 'D', ['110 131 649', '109 113 164', '101 316 149', '101 131 649'],
      'En küçük 9 basamaklı sayı için en sola **`10`** boncuğu konur; ardından **`1`**, **`13`**, **`16`**, **`4`**, **`9`** dizildiğinde **`10-1-13-16-4-9` ➔ `101 131 649` (D)** elde edilir.',
      'C şıkkında 1 sayısı iki kez kullanılıp toplam 10 basamak/yanlış boncuk dizilmiş; boncukları 10 - 1 - 13 - 16 - 4 - 9 sırasıyla dizmelisin!'],
    [2, 9, 81, KONU_SIRA, 'D', ['Rusya', 'Hindistan', 'Türkiye', 'ABD'],
      'Tablodaki sayılar arasında **28 650 925** (8 basamaklı, 28 milyon) ile en büyük vaka sayısı **ABD (D)**’ye aittir.',
      'Basamak sayılarına bak: ABD (28 milyon) ve Hindistan (11 milyon) 8 basamaklıdır; 28 > 11 olduğu için ABD en büyüktür!'],
    [2, 10, 81, KONU_SIRA, 'A', ['5', '3', '2', '1'],
      'Büyükten küçüğe sıralama: 1. ABD (`28 650 925`) > 2. Hindistan (`11 108 157`) > 3. Rusya (`4 277 847`) > 4. İtalya (`2 964 511`) > **5. Türkiye (`2 737 239`)**. Baştan **5. sırada (A)** yer alır.',
      'İtalya (2 964 511) ile Türkiye’yi (2 737 239) karşılaştırırken yüz binler basamağında 9 > 7 olduğuna dikkat et!'],
    [2, 11, 81, KONU_SIRA, 'B', ['9', '10', '11', '12'],
      '`2 518 998 135 > 2 ▲19 981 850` ifadesinde **▲ = 5** yazılırsa milyonlar bölüğünde `518 > 519` **yanlış** olur! Bu yüzden ▲ yerine yalnızca **0, 1, 2, 3, 4** gelebilir. Toplamları: **0+1+2+3+4 = 10 (B)**.',
      'Çok dikkat: ▲ yerine 5 koyarsan sağdaki milyonlar bölüğü 519 olur ve 518’i geçer! En fazla 4 yazabilirsin (1+2+3+4 = 10).'],

    // ==================== TEST 3 (7 SORU | s. 82–83) ====================
    [3, 1, 82, KONU_BOLUK, 'A', ['A) 2 | 130 | 400 | 502', 'B) 21 | 030 | 400 | 502', 'C) 2 | 103 | 400 | 502', 'D) 21 | 304 | 000 | 502'],
      '10 çubuklu abaküste sağdan 3’erli bölükler ayrıldığında: Birler **`502`**, Binler **`400`**, Milyonlar **`130`** ve en soldaki Milyarlar **`2`** boncuktur (**A**).',
      'Bölükleri soldan değil, SAĞDAN SOLA 3’er çubuk sayarak ayırmalısın!'],
    [3, 2, 82, KONU_BOLUK, 'B', ['131 513 014', '131 413 114', '130 413 124', '131 513 024'],
      'Başlangıçtaki **`230 514 004`** sayısında: yüz milyonlar (2➔1), milyonlar (0➔1), yüz binler (5➔4), binler (4➔3), yüzler (0➔1), onlar (0➔1) değiştiğinde son durum **`131 413 114` (B)** olur.',
      'Boncuk alınan basamaktan 1 azaltmayı unutma: Yüz binlerdeki 5 boncuktan 1’i alınınca 4 kalır (131 413 114)!'],
    [3, 3, 83, KONU_OKUMA, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Harf karşılıkları `A=6, T=4, Ü=0, R=7, K=9` olduğundan **A-T-A-T-Ü-R-K** dizilimi **`6 464 079`** sayısını verir. Okunuşu: **"Altı milyon dört yüz altmış dört bin yetmiş dokuz" (C)**.',
      'ATATÜRK kelimesi 7 harflidir (7 basamak = milyonlar!): 6 464 079 sayısında binler basamağı 4, yüzler basamağı 0’dır!'],
    [3, 4, 83, KONU_SIRA, 'D', ['49200', '43206', '41208', '40038'],
      '40 000’den büyük **en küçük** sayı için büyük basamaklara mümkün olduğunca **0** koyarız: `40 0_ _` (kalan rakam toplamı 15 − 4 = 11). Birler basamağı çift ve en büyük (**8**), onlar basamağı **3** seçilirse **`40 038` (D)** en küçüktür.',
      'Sayıyı küçültmek için binler ve yüzler basamağını 0 yapıp rakam toplamını en sağdaki basamaklara (3 ve 8) toplamalısın!'],
    [3, 5, 83, KONU_SIRA, 'C', ['1', '2', '3', '4'],
      '`67 345 < 6■ 347` karşılaştırmasında son üç basamakta **345 < 347** olduğu için **■ = 7** de yazılabilir (`67 345 < 67 347` doğrudur!). Böylece ■ yerine **7, 8, 9** olmak üzere **3 farklı rakam (C)** yazılır.',
      'Son üç basamağa dikkat: 345 < 347 olduğu için ■ yerine sadece 8 ve 9 değil, 7 de yazılabilir (toplam 3 rakam)!'],
    [3, 6, 83, KONU_BOLUK, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '`65 048 013` sayısında `6` on milyonlar (`10 000 000`), `5` milyonlar (`1 000 000`), `4` on binler (`10 000`), `8` binler (`1000`), `1` onlar (`10`) ve `3` birler (`1`) basamağındadır (**A**).',
      '0 olan yüz binler ve yüzler basamağı atlandığında 4’ün basamak değeri 100 000 değil **4 × 10 000**, 1’inki ise **1 × 10** olur!'],
    [3, 7, 83, KONU_SIRA, 'B', ['8', '9', '10', '11'],
      '`0, 1, 2, 3, 4, 5, 6, 8` (8 rakam) ile yazılacak en küçük 8 basamaklı sayı (başa 0 gelemez!): **`10 234 568`**. Binler bölüğündeki `234`’ün rakamları toplamı **2 + 3 + 4 = 9 (B)** bulunur.',
      'En başa 0 yazamayacağın için sayı "10 234 568" olur; sağdan ikinci üçlü grup (binler bölüğü) 234’tür: 2+3+4 = 9!'],

    // ==================== TEST 4 (12 SORU | s. 86–87) ====================
    [4, 1, 86, KONU_TOPCIK, 'C', ['8807', '8709', '8708', '8070'],
      'Birler: 7+1=8, Onlar: 1+9=10 (0, elde 1), Yüzler: 8+8+1=17 (7, elde 1), Binler: 3+4+1=8 ➔ **`8708` (C)**.',
      'Onlar basamağındaki 1+9=10 işleminden yüzler basamağına gelen 1 eldeyi eklemeyi unutma!'],
    [4, 2, 86, KONU_TOPCIK, 'D', ['5797', '5935', '5399', '5593'],
      '`7391 − 1798`: Komşudan onluk bozarak sağdan sola çıkardığımızda **11−8=3**, **18−9=9**, **12−7=5**, **6−1=5** ➔ **`5593` (D)** bulunur.',
      'Sağdaki Akıllı 4 İşlem paneline "7391 - 1798" yazarak her basamaktaki onluk bozmayı adım adım görebilirsin!'],
    [4, 3, 86, KONU_TOPCIK, 'D', ['3401', '3404', '3407', '3411'],
      'Toplama tablosunda 1. sembol **2803 + 7089 = 9892**, 2. sembol **5247 + 1234 = 6481**’dir. Farkları: **9892 − 6481 = 3411 (D)**.',
      'Tabloda satır ve sütunun kesiştiği kutuları topla (9892 ve 6481), ardından ikisinin farkını al!'],
    [4, 4, 86, KONU_TOPCIK, 'A', ['14116', '14109', '13111', '13109'],
      'Verilmeyen toplananı bulmak için toplamdan verilen toplanan çıkarılır: **31 799 − 17 683 = 14 116 (A)**.',
      'Toplama işleminde verilmeyen toplanan = Toplam − Verilen Toplanan (31 799 − 17 683 = 14 116)!'],
    [4, 5, 86, KONU_TOPCIK, 'C', ['4828', '5299', '5829', '5992'],
      'Önce ilk iki sayıyı toplayalım: **2345 + 1489 = 3834**. Üçüncüyü ekleyelim: **3834 + 1995 = 5829 (C)**.',
      'Üçlü toplamada birler basamağı 5+9+5 = 19 (sonu 9 ve elde 1 değil, onlar basamağına **elde 1** dikkat; onlar toplamı 4+8+9+1=22 yani **elde 2** geçer)!'],
    [4, 6, 86, KONU_TOPCIK, 'B', ['18', '16', '15', '13'],
      '`2[7]387 + 52[3]2 = 32[6]19` işleminde: Onlar `8 + 3 = 11` (kutu=**3**, elde 1); Yüzler `3 + 2 + 1 = 6` (sonuç kutusu=**6**); Binler `7 + 5 = 12` (üst kutu=**7**, elde 1). Kutuların toplamı: **7 + 3 + 6 = 16 (B)**.',
      'Onlar basamağında 8 + □ = 11 (□=3) işleminden yüzler basamağına gelen 1 eldeyi eklemeyi unutma!'],
    [4, 7, 87, KONU_TOPCIK, 'B', ['1176', '1166', '1076', '1066'],
      'İlk iki gün gidilen yol: **1103 + 1205 = 2308 km**. 3. gün gitmesi gereken yol: **3474 − 2308 = 1166 km (B)**.',
      '3474’ten 2308 çıkarırken onlar basamağında 7’den 1 onluk bozulduğu için 6 kalır (1176 değil 1166)!'],
    [4, 8, 87, KONU_TOPCIK, 'A', ['490', '480', '390', '380'],
      'Çıkarma işleminde **Çıkan = Eksilen − Fark** olduğundan: **1789 − 1299 = 490 (A)** bulunur.',
      'Onlar basamağında 8’den 9 çıkmaz; 7 yüzlükten 1 yüzlük bozunca 18 − 9 = 9 ve 6 − 2 = 4 olur (490)!'],
    [4, 9, 87, KONU_TOPCIK, 'B', ['180 artar', '180 azalır', '66 artar', '66 azalır'],
      'Eksilenin 123 azalması farkı **123 azaltır**; çıkanın 57 artması (daha çok sayı çıkarılması!) farkı **57 daha azaltır**. Toplamda fark **123 + 57 = 180 azalır (B)**.',
      'Çıkan sayının artması farkı artırmaz, AZALTIR! İkisi de farkı azalttığı için 123 + 57 = 180 azalır.'],
    [4, 10, 87, KONU_TOPCIK, 'A', ['350', '450', '600', '700'],
      'Her çıkarmada **Eksilen = Çıkan + Fark** yani **Eksilen = 250 + Fark**’tır. `Eksilen + Fark = 950` verildiğine göre `(250 + Fark) + Fark = 950 ➔ 2 × Fark = 700 ➔ Fark = 350` (**A**).',
      'Eksilen yerine "Çıkan + Fark" (250 + Fark) yazdığında 950 − 250 = 700 iki tane farka eşittir; 700 ÷ 2 = 350!'],
    [4, 11, 87, KONU_TOPCIK, 'B', ['2507', '2607', '5090', '5190'],
      '10 basamaklı şerit iki yerden kesilince basamak sayıları **3 - 4 - 3** seçilmeli ve 4 basamaklı sayı **1 ile** başlamalıdır: **`817` + `1574` + `216` = `2607` (B)**.',
      'Toplamın en az olması için 4 basamaklı sayının binler basamağına şeritteki en küçük rakam olan "1" denk gelecek şekilde (817 | 1574 | 216) kesmelisin!'],
    [4, 12, 87, KONU_TOPCIK, 'C', ['10', '20', '30', '60'],
      '3 tahta uç uca eklenseydi **3 × 120 = 360 cm** olurdu. Toplam boy 300 cm olduğuna göre üst üste binen **2 bölgenin** toplamı **360 − 300 = 60 cm**, bir tanesi ise **60 ÷ 2 = 30 cm (C)**’dir.',
      '60 cm üst üste binen İKİ bölgenin toplamıdır; bir tanesini bulmak için 60’ı 2’ye bölmelisin (30 cm)!'],

    // ==================== TEST 5 (13 SORU | s. 88–89) ====================
    [5, 1, 88, KONU_TOPCIK, 'A', ['65831', '65821', '65731', '55831'],
      '**26 342 + 39 489 = 65 831 (A)** (Birler: 11➔1 elde 1; Onlar: 4+8+1=13➔3 elde 1; Yüzler: 3+4+1=8; Binler: 6+9=15➔5 elde 1; On binler: 2+3+1=6).',
      'Her basamaktaki eldeleri sırayla ekle: Onlardan yüzlere ve binlerden on binlere 1’er elde geçiyor!'],
    [5, 2, 88, KONU_TOPCIK, 'B', ['99664', '98664', '98564', '98554'],
      '**88 888 + 8 888 + 888**: Birler `24` (4, elde 2), Onlar `26` (6, elde 2), Yüzler `26` (6, elde 2), Binler `8+8+2=18` (8, elde 1), On binler `8+1=9` ➔ **`98 664` (B)**.',
      'Binler basamağında iki tane 8 (8+8) ve yüzlerden gelen 2 elde var: 16 + 2 = 18 (8 yazılır, elde 1)!'],
    [5, 3, 88, KONU_TOPCIK, 'C', ['81703', '81603', '80603', '80503'],
      '**42 128 + 38 475 = 80 603 (C)**.',
      'Binler basamağında 2 + 8 = 10 yaptığı için binler basamağı 0, on binler basamağı 4+3+1 = 8 olur (80 603)!'],
    [5, 4, 88, KONU_TOPCIK, 'D', ['32556', '31666', '31566', '31556'],
      'Verilmeyen toplanan: **75 042 − 43 486 = 31 556 (D)**.',
      '75 042’deki 0 yüzlükten komşuya onluk bozulurken komşudan alınan binliği düşmeyi unutma!'],
    [5, 5, 88, KONU_TOPCIK, 'D', ['20001', '11111', '10011', '10001'],
      '**20 000 − 9 999**: Pratik olarak `9 999`, `10 000`’den 1 eksiktir; `20 000 − 10 000 + 1 =` **`10 001` (D)**.',
      'Sıfırlı çıkarmalarda ardışık bozulan sıfırlar 9’a dönüşür: 20 000 − 9 999 = 10 001!'],
    [5, 6, 88, KONU_TOPCIK, 'B', ['2', '3', '4', '5'],
      '`83▲6 − 4■34 = 4192` işleminde eksileni bulmak için çıkan ile farkı toplayabiliriz: `4192 + 4■34 = 83▲6`. Onlar: `9 + 3 = 12` (**▲ = 2**, elde 1). Yüzler: `1 + ■ + 1 (elde) = 3 ➔` **■ = 1**. Toplamları: **2 + 1 = 3 (B)**.',
      'Çıkarmayı toplamaya çevirirsen çok kolaylaşır: 4192 + 4■34 = 83▲6! Onlardan gelen 1 eldeye dikkat et.'],
    [5, 7, 88, KONU_TOPCIK, 'C', ['1577', '587', '577', '567'],
      'Fark = Eksilen − Çıkan = **1345 − 768 = 577 (C)**.',
      'Sağdaki Akıllı 4 İşlem kutusuna "1345 - 768" yazıp onluk bozmaları kontrol edebilirsin!'],
    [5, 8, 88, KONU_TOPCIK, 'A', ['6260', '6250', '6160', '6150'],
      'Çıkarma işleminde **Eksilen = Çıkan + Fark** olduğundan: **1672 + 4588 = 6260 (A)** bulunur.',
      'Eksilen en büyük sayıdır; fark ile çıkanı çıkarmak yerine TOPLAMALISIN (1672 + 4588 = 6260)!'],
    [5, 9, 89, KONU_TOPCIK, 'D', ['2284', '2384', '3269', '4269'],
      'Mustafa’nın çözdüğü soru sayısı: **1985 + 299 = 2284**. İkisinin **toplam** çözdüğü soru sayısı: **1985 + 2284 = 4269 (D)**.',
      '2284 sadece Mustafa’nın çözdüğü soru sayısıdır! Soruda Osman + Mustafa TOPLAMI isteniyor.'],
    [5, 10, 89, KONU_TOPCIK, 'B', ['9 ile 7', '8 ile 6', '6 ile 4', '4 ile 2'],
      '`97 864 231` sayısında `8` yüz binler (`800 000`), `6` on binler (`60 000`) basamağındadır (`860 000`). **8 ile 6 yer değiştirirse** `680 000` olur ve sayı **860 000 − 680 000 = 180 000 (yüz seksen bin)** azalır (**B**).',
      'Yüz seksen bin (180 000) fark oluşması için yüz binler ve on binler basamağındaki 8 ile 6 yer değiştirmelidir!'],
    [5, 11, 89, KONU_TOPCIK, 'B', ['K = 15243', 'L = 14857', 'M = 14165', 'N = 15296'],
      'Sütunlar: **K = 8679 + 6546 = 15 225**, **L = 5478 + 9379 = 14 857**. Satırlar: **M = 8679 + 5478 = 14 157**, **N = 6546 + 9379 = 15 925**. Doğru olan **L = 14 857 (B)**’dir.',
      'Sağ sütundaki 5478 ile 9379’u topladığında L = 14 857 tam olarak doğru çıkıyor!'],
    [5, 12, 89, KONU_TOPCIK, 'A', ['95677', '95667', '94677', '94677'],
      '`0, 2, 3, 5, 7` ile 5 basamaklı rakamları farklı **en küçük tek sayı `20 357`** (başa 0 gelemez!) ve **en büyük çift sayı `75 320`**’dir. Toplamları: **20 357 + 75 320 = 95 677 (A)**.',
      'En küçük tek sayı yazarken başa 0 koyamazsın (20 357); en büyük çift sayıda ise birler basamağı 0 olmalıdır (75 320)!'],
    [5, 13, 89, KONU_TOPCIK, 'C', ['140', '144', '148', '152'],
      'Odanın tavan yüksekliği = Eymen’in boyu + 150 cm = **160 + 150 = 310 cm**’dir. Eslem’in boyu = **310 − 162 = 148 cm (C)** bulunur.',
      'Tavan yüksekliği ikisi için de aynıdır: Önce 160 + 150 = 310 cm oda yüksekliğini bul, sonra 162’yi çıkar!'],

    // ==================== TEST 6 (9 SORU | s. 90–91) ====================
    [6, 1, 90, KONU_TOPCIK, 'C', ['6', '7', '8', '9'],
      '1. denklem `■ + ● = 12`’yi 2. denklemde (`■ + ● + ▲ = 18`) yerine koyarsak `12 + ▲ = 18 ➔` **▲ = 6** bulunur. 3. denklemde `6 + ● + ● = 14 ➔ 2×● = 8 ➔` **● = 4**. Buradan `■ + 4 = 12 ➔` **■ = 8 (C)**.',
      'İlk iki satırı karşılaştır: ■ + ● = 12 ise üzerine ▲ eklenince 18 olduğuna göre ▲ = 6’dır!'],
    [6, 2, 90, KONU_TOPCIK, 'A', ['2993', '2983', '2893', '2883'],
      'Tabloda satırdan sütun çıkarılıyor (`5100 − 2598 = 2502`): **■ = 5100 − 3479 = 1621** ve **▲ = 7212 − 2598 = 4614**. Farkları: **▲ − ■ = 4614 − 1621 = 2993 (A)**.',
      'Önce ■ = 1621 ve ▲ = 4614 değerlerini ayrı ayrı bul, sonra 4614’ten 1621’i çıkar!'],
    [6, 3, 90, KONU_TOPCIK, 'D', ['6389', '6489', '7389', '7489'],
      'Üst satır: **8796 − 3249 = 5547**. Sağdan aşağıya: **5547 − 2375 = 3172**. Alt satırda `?`’ne doğru toplama: **3172 + 4317 = 7489 (D)**.',
      'Labirentteki ok yönlerini ve işlem işaretlerini (-, -, +) sırayla takip et: 8796 - 3249 = 5547, 5547 - 2375 = 3172, 3172 + 4317 = 7489!'],
    [6, 4, 90, KONU_TOPCIK, 'D', ['13483', '13493', '14483', '14493'],
      'Matematik = **3146**, Türkçe = **4289**, Sosyal = `3146 − 576 =` **2570**, Fen = `4289 + 199 =` **4488**. Dördünün toplamı: **3146 + 4289 + 2570 + 4488 = 14 493 (D)**.',
      'Sosyal ve Fen kitaplarını bulduktan sonra sadece ikisini değil, DÖRT dersin tamamını toplamalısın!'],
    [6, 5, 90, KONU_TOPCIK, 'C', ['3785', '3795', '3895', '4895'],
      'İki bisiklet birbirine doğru toplam **2382 + 3599 = 5981 m** yaklaşmıştır. Kalan mesafe: **9876 − 5981 = 3895 m (C)**.',
      'Önce iki bisikletin aldığı yolları topla (5981 m), sonra toplam yoldan (9876 m) çıkar!'],
    [6, 6, 90, KONU_TOPCIK, 'B', ['3181', '3182', '3183', '3184'],
      'Sağ taraf: **4217 + 2583 = 6800**. Eşit olsaydı `6800 − 3619 = 3181` olurdu; ancak **`>` (büyüktür)** işareti olduğu için ■ en az **3181 + 1 = 3182 (B)** olmalıdır.',
      'Çok dikkat: 3181 yazarsan iki taraf EŞİT (6800 = 6800) olur! Büyüktür (>) olması için 1 fazlası olan 3182 seçilmelidir.'],
    [6, 7, 91, KONU_TOPCIK, 'A', ['2362', '2562', '5034', '16608'],
      'Sağdaki makinede üst ve alt rakam satırları ile `+` ve `−` yer değiştirmiştir! Özlem `3425 + 1789 =` tuşladığında aynı konumlardaki Barış **`9485 − 7123 =`** tuşlamış olur: **9485 − 7123 = 2362 (A)**.',
      'Sadece rakamların değil, sağ alt köşedeki "+" tuşunun da Barış’ın makinesinde "−" (çıkarma) tuşuna denk geldiğine dikkat et!'],
    [6, 8, 91, KONU_TOPCIK, 'B', ['1064', '1054', '964', '954'],
      'Birinci terazi (`3205 gr`) ile ikinci terazi (`2151 gr`) arasındaki fark fazladan konulan kare cismin kütlesini verir: **3205 − 2151 = 1054 gr (B)**.',
      '3205’ten 2151 çıkarırken onlar basamağında 10 − 5 = 5 ve yüzler basamağında 1 − 1 = 0 kalır (1054 gr)!'],
    [6, 9, 91, KONU_TOPCIK, 'A', ['317', '327', '417', '427'],
      'Satılan kurşun kalem sayısı: **1050 − 378 = 672 adet**. Tükenmez kalemden de eşit sayıda (**672 adet**) satıldığına göre kalan tükenmez kalem: **989 − 672 = 317 (A)** bulunur.',
      'Önce başlangıç ve bitiş kurşun kalem farkından kaç kalem satıldığını bul (1050 - 378 = 672), sonra 989’dan 672’yi çıkar!'],

    // ==================== TEST 7 (11 SORU | s. 94–95) ====================
    [7, 1, 94, KONU_ZIHIN_TC, 'C', ['80 + 24', '76 + 28', '76 + 24', '78 + 72'],
      '**76** sayısının üzerine sırasıyla `10 + 10 + 4 =` **24** eklendiği için yapılan işlem **76 + 24 (C)**’tür.',
      'Başlangıç sayısı ilk satırın başındaki 76, eklenen sayı ise +10, +10 ve +4’ün toplamı olan 24’tür!'],
    [7, 2, 94, KONU_ZIHIN_TC, 'B', ['88 - 20', '88 - 25', '88 - 35', '88 - 60'],
      '**88** sayısından sırasıyla `10`, `10` ve `5` (toplam **25**) çıkarıldığı için yapılan işlem **88 − 25 (B)**’tir.',
      'Eksilen sayı 88, parça parça çıkarılanların toplamı ise 10 + 10 + 5 = 25’tir!'],
    [7, 3, 94, KONU_ZIHIN_TC, 'C', ['69 + 25', '25 + 11', '69 + 11', '80 + 25'],
      'Zihinden kolay toplama için birler basamağı birbirini **10’a (tam onluğa) tamamlayan** sayılar önce toplanır: `9 + 1 = 10` olduğu için önce **69 + 11 = 80 (C)** toplanmalıdır.',
      'Birler basamağı toplamı 10 yapan ikiliyi seçmelisin: 69 ile 11 hemen tam 80 yapar!'],
    [7, 4, 94, KONU_ZIHIN_TC, 'C', ['64 + 43', '76 + 14', '46 + 34', '36 + 64'],
      'Onluklar `40 + 30` ve birlikler `6 + 4` olarak ayrıldığına göre toplanan sayılar `40+6 =` **46** ile `30+4 =` **34**’tür: **46 + 34 (C)**.',
      'Birinci satırdaki onluklarla (40 ve 30) ikinci satırdaki birlikleri (6 ve 4) eşleştir: 46 + 34!'],
    [7, 5, 94, KONU_ZIHIN_TC, 'A', ['68 - 35', '68 - 38', '68 - 45', '68 - 48'],
      '**68** sayısından önce **30**, sonra **5** (toplam **35**) çıkarıldığı için işlem **68 − 35 (A)**’tir.',
      'Çıkarılan 30 ve 5 parçalarını birleştirirsen çıkan sayı 35 olur: 68 − 35!'],
    [7, 6, 94, KONU_ZIHIN_TC, 'B', ['16', '26', '36', '45'],
      '80 liradan kalan parayı (54 TL) bulmak için sırasıyla **10 + 10 + 6 = 26 lira (B)** çıkarmıştır; yani harcadığı tutar **26 TL**’dir.',
      '54 lira kalan parasıdır; çıkardığı 10, 10 ve 6 liranın toplamı (26 TL) harcadığı paradır!'],
    [7, 7, 95, KONU_ZIHIN_TC, 'D', ['4000', '4100', '4200', '4300'],
      'En yakın yüzlüğe yuvarlama: `1370` (onlarda 7≥5) ➔ **1400**, `2926` (onlarda 2<5) ➔ **2900**. Toplamları: **1400 + 2900 = 4300 (D)**.',
      '1370 sayısının onlar basamağı 7 olduğu için 1300’e değil üst yüzlük olan 1400’e yuvarlanır!'],
    [7, 8, 95, KONU_ZIHIN_TC, 'A', ['500', '400', '50', '40'],
      '`7549` en yakın **yüzlüğe** yuvarlanırsa (onlarda 4<5) **A = 7500**; en yakın **binliğe** yuvarlanırsa (yüzlerde 5≥5) **B = 8000** olur. **B − A = 8000 − 7500 = 500 (A)**.',
      'En yakın yüzlük için onlar basamağındaki 4’e (7500), en yakın binlik için yüzler basamağındaki 5’e (8000) bakılır!'],
    [7, 9, 95, KONU_ZIHIN_TC, 'A', ['Binler basamağına yuvarlamak', 'Yüzler basamağına yuvarlamak', 'Onlar basamağına yuvarlamak', 'Gerçek sonuçtur'],
      '`18 740 ➔ 19 000` ve `7 135 ➔ 7 000` yapıldığı için sayılar **binler basamağına (en yakın binliğe)** yuvarlanmıştır (**A**).',
      'Son üç basamak sıfırlandığına (000) göre yuvarlama binler basamağına yapılmıştır!'],
    [7, 10, 95, KONU_ZIHIN_TC, 'D', ['11000', '10900', '10800', '10700'],
      'En yakın yüzlüğe yuvarlayalım: `3892 ➔` **3900**, `3487 ➔` **3500**, `3258 ➔` **3300**. İlk toplam `3900 + 3500 = 7400`, son toplam `7400 + 3300 =` **`10 700` (D)**.',
      'Üç sayının da onlar basamağı 5’ten büyük (9, 8 ve 5) olduğu için üçü de bir üst yüzlüğe (3900, 3500, 3300) yuvarlanır!'],
    [7, 11, 95, KONU_ZIHIN_TC, 'B', ['Onlar basamağına yuvarlamak', 'Yüzler basamağına yuvarlamak', 'Binler basamağına yuvarlamak', '30 TL arttırmak'],
      '`1259 TL` en yakın onluğa yuvarlanırsa `1260 TL` (+1 TL kâr), **yüzlüğe yuvarlanırsa `1300 TL` (+41 TL kâr)**, binliğe yuvarlanırsa `1000 TL` (zarar!), 30 TL artırılırsa `1289 TL` (+30 TL kâr) olur. En fazla kâr **B (41 TL)** seçeneğindedir.',
      'Hepsinin satış fiyatını hesapla: Yüzlüğe yuvarlayınca 1300 TL oluyor ve 41 TL kâr ile D şıkkındaki 30 TL kârı geçiyor!'],

    // ==================== TEST 8 (15 SORU | s. 98–99) ====================
    [8, 1, 98, KONU_CARPMA, 'B', ['1704', '1701', '1604', '1601'],
      '**243 × 7**: `7×3=21` (1, elde 2), `7×4+2=30` (0, elde 3), `7×2+3=17` ➔ **`1701` (B)**.',
      '7 × 3 = 21 olduğu için birler basamağı 4 değil 1 olmalıdır; onlar basamağında 28 + 2 = 30 (elde 3) gelir!'],
    [8, 2, 98, KONU_CARPMA, 'B', ['5892', '5852', '5792', '5782'],
      '**308 × 19**: `308 × 9 = 2772` ve `308 × 10 = 3080`. Toplamları: **2772 + 3080 = 5852 (B)**.',
      '308’in ortasındaki 0’a dikkat: 9 × 8 = 72 olduğu için onlar basamağına doğrudan elde olan 7 yazılır (2772 + 3080 = 5852)!'],
    [8, 3, 98, KONU_CARPMA, 'C', ['Yalnız I', 'Yalnız II', 'I ve II', 'I ve III'],
      'I. `42 × 25 = 1050` (**Doğru**), II. `14 × 75 = 1050` (**Doğru**), III. `15 × 22 = 330` eder, 369 değil (Yanlış). Doğru olanlar **I ve II (C)**.',
      'III. işlemde 15 × 2 = 30 olduğu için birler basamağı 0 olmalıdır (330); 369 kesinlikle yanlıştır!'],
    [8, 4, 98, KONU_CARPMA, 'C', ['278 × 5 = 1390', '305 × 9 = 2745', '364 × 12 = 4268', '423 × 11 = 4653'],
      'C şıkkında `364 × 12 = 728 + 3640 =` **`4368`** olmalıdır; eldeli toplamada yüzler basamağı eksik toplanıp `4268` yazıldığı için **yanlıştır (C)**.',
      '728 + 3640 toplamasında yüzler basamağı 7 + 6 = 13 (3 yazılır, elde 1) olduğundan sonuç 4268 değil 4368’dir!'],
    [8, 5, 98, KONU_CARPMA, 'B', ['0', '1', '2', '3'],
      '**542 × 207**: `542 × 7 = 3794`, `542 × 200 = 108 400` (2 basamak sola kayar!). Toplamları **`112 194`** olur. Bu sayının **on binler basamağındaki rakam `1` (B)**’dir.',
      '207’nin ortasında 0 olduğu için 542 × 2 = 1084 çarpımını 1 değil 2 basamak sola kaydırmalısın (112 194)!'],
    [8, 6, 98, KONU_CARPMA, 'A', ['3', '2', '1', '0'],
      'Sayı **`21 005 643`**’tür. Milyonlar basamağında **`1`**, birler basamağında **`3`** vardır. Çarpımları: **1 × 3 = 3 (A)**.',
      '"Yirmi bir milyon" ifadesinde 2 on milyonlar, **1 ise milyonlar** basamağındadır: 1 × 3 = 3!'],
    [8, 7, 98, KONU_CARPMA, 'A', ['6500', '6400', '6300', '6200'],
      'Üst çarpım: **13 × 4 = 52**. Alt çarpım: **52 × 125 = 6500 (A)** (veya kolay yoldan `4 × 125 = 500`, `13 × 500 = 6500`!).',
      'Pratik ipucu: Çarpmada birleşme özelliğinden önce 4 × 125 = 500 çarpıp sonra 13 × 500 = 6500 bulmak çok hızlıdır!'],
    [8, 8, 98, KONU_CARPMA, 'D', ['4', '5', '6', '7'],
      'En fazla sayıda farklı rakam kullanmak için en küçük rakamlardan başlarız: `1 × 2 × 3 × 4 × 5 × 6 = 720` (6 rakamda hâlâ 3 basamaklı). **7. rakamla** çarpınca `720 × 7 = 5040` ilk kez 4 basamaklı olur (**7 rakam - D**).',
      '"En fazla kaç farklı rakam" dediği için 1’den başlayarak sırayla çarpmalısın: 6 rakam 720 yapar, 7. rakamda 5040 olur!'],
    [8, 9, 99, KONU_CARPMA, 'D', ['2924', '2954', '2984', '3024'],
      'Tabloda **A = 9 × 8 = 72** ve **B = 7 × 6 = 42**’dir. İkisinin çarpımı: **72 × 42 = 3024 (D)**.',
      'Önce tablodaki kesişimlerden A = 72 ve B = 42’yi bul, sonra 72 ile 42’yi alt alta çarp!'],
    [8, 10, 99, KONU_CARPMA, 'B', ['5162', '5152', '5062', '5052'],
      'Toplam yolcu sayısı: **112 × 46 = 672 + 4480 = 5152 (B)**.',
      'Sağdaki Akıllı 4 İşlem kutusuna "112 * 46" yazarak basamak kaydırmalı çarpımı kontrol edebilirsin!'],
    [8, 11, 99, KONU_CARPMA, 'D', ['4000', '4250', '4750', '5000'],
      'Toplam soru sayısı: **125 × 40 = 5000 (D)** (`125 × 4 = 500`, yanına bir sıfır eklenir: `5000`).',
      '125 × 4 = 500 eder; 40’ın sıfırını da eklediğinde 5000 bulunur!'],
    [8, 12, 99, KONU_CARPMA, 'A', ['5616', '5716', '6608', '6708'],
      'Hilal `624` ara çarpımını sola kaydırmayı unutup `1092` bulmuştur. Gerçek sonuç **156 × 43 = 468 + 6240 = 6708**’dir. Eksik miktar: **6708 − 1092 = 5616 (A)**.',
      '6708 işlemin gerçek sonucudur! Soruda Hilal’in bulduğu 1092’nin gerçek sonuçtan KAÇ EKSİK olduğu soruluyor: 6708 - 1092 = 5616.'],
    [8, 13, 99, KONU_CARPMA, 'C', ['1126', '1127', '1128', '1129'],
      '**49 × 23 = 1127**’dir. `1127 < ★` eşitsizliğini sağlayan en küçük doğal sayı 1127’nin 1 fazlası olan **1128 (C)** olur.',
      '49 × 23 = 1127 çıkar; küçüktür (<) işareti olduğu için 1127 değil, 1 büyüğü olan 1128 gelmelidir!'],
    [8, 14, 99, KONU_CARPMA, 'B', ['4420', '4320', '4220', '4120'],
      'Bir kutuda `6 × 30 = 180` yumurta, 24 kutuda ise **24 × 180 = 4320 yumurta (B)** vardır.',
      'Üç sayıyı sırayla çarp: 30 × 6 = 180, 180 × 24 = 4320!'],
    [8, 15, 99, KONU_CARPMA, 'D', ['224', '256', '272', '288'],
      '4×4 Sudoku tamamlandığında satırlar: 1. satır `2, 3, [1], [4]`, 2. satır `4, 1, 3, [2]`, 3. satır `[1], [2], 4, [3]`, 4. satır `[3], 4, [2], 1` olur. Boş 8 kutudaki sayıların çarpımı: **1×4 × 2 × 1×2×3 × 3×2 = 288 (D)**.',
      'Önce en çok rakam bulunan 2. satırdan (eksik olan 2) ve 2. sütundan (eksik olan 2) başlayarak tüm boş kutuları doldurup çarp!'],

    // ==================== TEST 9 (6 SORU | s. 100–101) ====================
    [9, 1, 100, KONU_CARPMA, 'D', ['9300', '9400', '10300', '10400'],
      'Boyalı (dolu) koltuk sayıları satır satır sayıldığında: `A:8, B:5, C:4, D:3, E:4, F:6, G:7, H:6, K:2, L:10, M:10` olmak üzere toplam **65 dolu koltuk** vardır. Gelir: **65 × 160 = 10 400 TL (D)**.',
      'En alttaki L ve M sıralarının 10’ar koltuk tam dolu olduğuna dikkat et: Toplam 65 koltuk × 160 TL = 10 400 TL!'],
    [9, 2, 100, KONU_CARPMA, 'A', ['1', '2', '3', '4'],
      'Çarpımın birler basamağını bulmak için sadece çarpanların birler basamaklarını çarpmak yeterlidir: **9 × 9 = 81** olduğundan birler basamağı **1 (A)** olur.',
      'Uzun uzun 999 × 99 yapmana hiç gerek yok! Birler basamaklarının çarpımı 9 × 9 = 81 olduğu için son rakam 1’dir.'],
    [9, 3, 100, KONU_CARPMA, 'C', ['24920', '25820', '25920', '26020'],
      '6 raftaki toplam kutu sayısı `6 × 18 = 108 kutu`; toplam kalem sayısı **108 × 240 = 25 920 (C)** bulunur.',
      'Önce 6 × 18 = 108 kutuyu bul, ardından 108 ile 240’ı çarp (25 920)!'],
    [9, 4, 100, KONU_CARPMA, 'B', ['2000', '2010', '2020', '2030'],
      'Çay `6×20 = 120`, Tost `5×95 = 475`, Gözleme `7×85 = 595`, Limonata `6×45 = 270`, Kahve `11×50 = 550`. Toplam ücret: **120 + 475 + 595 + 270 + 550 = 2010 TL (B)**.',
      'Her ürünün adediyle birim fiyatını çarpıp 5 tutarı alt alta dikkatle topla (toplamı 2010 TL yapıyor)!'],
    [9, 5, 101, KONU_CARPMA, 'C', ['372', '1116', '2232', '4464'],
      '`62` dairesinden `A` dairesine ulaşmak için temas eden daireler üzerinden **2 kez sola** (`×3 × 3 = ×9`) ve **2 kez yukarıya** (`×2 × 2 = ×4`) ilerlenir: **62 × 3 × 3 × 2 × 2 = 62 × 36 = 2232 (C)**.',
      'Sola giderken 3 ile, yukarı çıkarken 2 ile çarparak dairelerin içini 62’den A’ya doğru adım adım doldur!'],
    [9, 6, 101, KONU_CARPMA, 'D', ['24000', '28000', '32000', '36000'],
      '31 günlük Mart 2024 takviminde **10 gün hafta sonu** (Cumartesi-Pazar) kapalıdır. Bayram tatili `29-30-31 Mart`’ın 29 ve 30’u zaten hafta sonudur; ek olarak `31 Mart Pazartesi` kapalıdır (**31 − 10 − 1 = 20 çalışma günü**). Günde `45 × 40 = 1800 sayfa`, 20 günde **20 × 1800 = 36 000 sayfa (D)** basılır.',
      'Takvim tuzağına dikkat: 29 ve 30 Mart zaten Cumartesi-Pazar! Onları iki kere çıkarma; matbaa tam 20 iş günü çalışıyor.'],

    // ==================== TEST 10 (12 SORU | s. 104–105) ====================
    [10, 1, 104, KONU_CARPMA, 'C', ['8400', '9000', '9600', '10400'],
      'En yakın onluğa yuvarlama: `124 ➔` **120** ve `76 ➔` **80**. Tahmini sonuç: **120 × 80 = 9600 (C)**.',
      '76 sayısının birler basamağı 6 olduğu için 70’e değil 80’e yuvarlanır: 120 × 80 = 9600!'],
    [10, 2, 104, KONU_CARPMA, 'B', ['80 000', '100 000', '120 000', '160 000'],
      'En yakın yüzlüğe yuvarlama: `214 ➔` **200** ve `496 ➔` **500**. Tahmini sonuç: **200 × 500 = 100 000 (B)**.',
      '200 × 500 çarpımında 2 × 5 = 10’dan gelen sıfırla birlikte toplam 5 tane sıfır olur (100 000)!'],
    [10, 3, 104, KONU_CARPMA, 'A', ['15000', '16000', '18000', '20000'],
      '1. çarpan en yakın yüzlüğe: `537 ➔` **500**; 2. çarpan en yakın onluğa: `28 ➔` **30**. Tahmini sonuç: **500 × 30 = 15 000 (A)**.',
      '537’nin onlar basamağı 3 (<5) olduğu için 600’e değil 500’e yuvarlanır: 500 × 30 = 15 000!'],
    [10, 4, 104, KONU_CARPMA, 'A', ['142 × 28', '148 × 22', '138 × 22', '152 × 28'],
      '**`142 × 28` (A)** işleminde sayılar en yakın onluğa yuvarlandığında `142 ➔ 140` ve `28 ➔ 30` olur (`140 × 30 = 4200`).',
      'B ve C şıklarında 22 sayısı 20’ye, D şıkkında 152 sayısı 150’ye yuvarlanır; 140 × 30 veren yalnızca 142 × 28’dir!'],
    [10, 5, 104, KONU_CARPMA, 'C', ['160', '180', '200', '220'],
      'En yakın onluğa yuvarlama: `16 ➔` **20** ve `12 ➔` **10**. Tahmini öğrenci sayısı: **20 × 10 = 200 (C)**.',
      'Gerçek sonucu (16 × 12 = 192) bulup yuvarlama; ÇARPMA YAPMADAN ÖNCE sayıları onluğa yuvarla (20 × 10 = 200)!'],
    [10, 6, 104, KONU_CARPMA, 'C', ['1800', '2015', '2145', '2360'],
      'Alara (gerçek sonuç): **315 × 83 = 26 145**. Cemre (tahmin): `300 × 80 =` **24 000**. Aralarındaki fark: **26 145 − 24 000 = 2145 (C)**.',
      '315 × 83 = 945 + 25 200 = 26 145 eder; bundan 300 × 80 = 24 000 tahminini çıkardığında 2145 kalır!'],
    [10, 7, 105, KONU_CARPMA, 'D', ['34 × 20 = 680', '56 × 100 = 5600', '48 × 10 = 480', '13 × 30 = 3900'],
      '**13 × 30** işleminde `13 × 3 = 39`’un yanına **bir sıfır** eklenerek **`390`** bulunmalıdır; `3900` yazıldığı için **yanlıştır (D)**.',
      'Çarpanlarda toplam sadece 1 tane sıfır var; bu yüzden sonuç 3900 değil 390 olmalıdır!'],
    [10, 8, 105, KONU_CARPMA, 'D', ['5', '4', '3', '2'],
      'Yalnızca **`36 × 20 = 720`** ve **`17 × 10 = 170`** doğrudur (**2 tanesi - D**). (`75×20=1500`, `40×30=1200`, `23×10=230`, `420×20=8400` olmalıydı).',
      'Sıfır sayılarına ve bölme/toplama tuzaklarına dikkat et: Altı işlemden sadece ikisi (720 ve 170) doğru!'],
    [10, 9, 105, KONU_CARPMA, 'C', ['48 × 11', '48 × 10', '48 × 9', '48 × 8'],
      'Bir sayıyı **10 ile çarpıp kendisini (1 katını) çıkarmak**, o sayıyı **9 ile çarpmak** demektir: **48 × 9 (C)**.',
      '10 tane 48’den 1 tane 48 çıkarılınca geriye 9 tane 48 (48 × 9) kalır!'],
    [10, 10, 105, KONU_CARPMA, 'A', ['32 × 4', '64 × 4', '32 × 8', '64 × 8'],
      '32 sayısı art arda **iki kez 2 ile** çarpıldığı (`×2 × 2 = ×4`) için bu zihinden işlem **32 × 4 (A)**’e aittir (3 kez 2 ile çarpılsaydı ×8 olurdu).',
      'İki defa 2 ile çarpmak ×4, üç defa 2 ile çarpmak ×8 demektir! Burada 2 adım var: 32 × 4.'],
    [10, 11, 105, KONU_CARPMA, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Bir sayıyı **8 ile** zihinden çarpmak için sayı art arda **3 kez 2 ile çarpılır**: `25×2=50`, `50×2=100`, `100×2=200` (**C**).',
      '8 = 2 × 2 × 2 olduğu için sayının art arda 3 kez iki katı alınır!'],
    [10, 12, 105, KONU_CARPMA, 'C', ['35 × 9', '35 × 10', '35 × 11', '35 × 15'],
      'Bir sayıyı **10 ile çarpıp kendisine eklemek** (`10 kat + 1 kat = 11 kat`), o sayıyı **11 ile çarpmak** demektir: **35 × 11 (C)**.',
      'Kendisi çıkarılsaydı ×9 olurdu; kendisi EKLENDİĞİ (+35) için ×11 kuralıdır!'],

    // ==================== TEST 11 (12 SORU | s. 108–109) ====================
    [11, 1, 108, KONU_BOLME, 'C', ['31', '33', '35', '37'],
      '**245 ÷ 7**: 24’te 7 **3 kere** (`3×7=21`, kalan 3); 35’te 7 **5 kere** (`5×7=35`, kalan 0) ➔ **`35` (C)**.',
      '7 × 35 = 245 sağlamasıyla hemen doğrulayabilirsin!'],
    [11, 2, 108, KONU_BOLME, 'B', ['129', '130', '139', '140'],
      '**1549 ÷ 12**: 15’te 12 `1` kere (kalan 3), 34’te 12 `2` kere (kalan 10), 109’da 12 `9` kere (`9×12=108`, **kalan 1**). **Bölüm = 129**, **Kalan = 1**; toplamları **129 + 1 = 130 (B)**.',
      '129 sadece bölümdür! Soruda Bölüm + Kalan toplamı istendiği için kalan 1’i eklemelisin (129 + 1 = 130).'],
    [11, 3, 108, KONU_BOLME, 'C', ['I ve II', 'I ve III', 'II ve III', 'I, II ve III'],
      'I. `428 ÷ 4 = 107` olmalıdır! (2’nin içinde 4 olmadığı için ortaya **0** konması unutulup 17 yazılmış, Yanlış). **II.** (`625÷25=25`) ve **III.** (`909÷9=101`) doğrudur (**II ve III - C**).',
      'Klasik bölme tuzağı: 428 ÷ 4 işleminde yukarıdan inen 2’de 4 olmadığı için bölüme 0 yazılır (17 değil 107)!'],
    [11, 4, 108, KONU_BOLME, 'B', ['200', '180', '160', '140'],
      'Gerçek sonuç: **3150 ÷ 5 = 630**. Ayşe’nin bulduğu sonuç: **3150 ÷ 7 = 450**. Aradaki fark: **630 − 450 = 180 (B)**.',
      'Her iki bölmeyi de yapıp farkını al: 630 − 450 = 180 eksiktir!'],
    [11, 5, 108, KONU_BOLME, 'A', ['115', '113', '111', '109'],
      '**1245 ÷ 11**: 12’de 11 `1` kere (kalan 1), 14’te 11 `1` kere (kalan 3), 35’te 11 `3` kere (`33`, **kalan 2**). Bölüm = **113**, Kalan = **2**; toplamları **113 + 2 = 115 (A)**.',
      '113 sadece bölümdür; 35 − 33 = 2 kalanını bölüme eklediğinde 113 + 2 = 115 olur!'],
    [11, 6, 108, KONU_BOLME, 'A', ['32', '33', '34', '35'],
      'Günlük okunacak sayfa sayısı: **384 ÷ 12 = 32 sayfa (A)** (`3×12=36`, kalan 2 ➔ `24÷12=2`).',
      '38’de 12 üç kere (36), kalan 24’te 12 iki kere: 32 sayfa!'],
    [11, 7, 108, KONU_BOLME, 'D', ['237', '461', '789', '945'],
      'Bir doğal sayının **5 ile kalansız** bölünebilmesi için birler basamağı **0 veya 5** olmalıdır. Sonu 5 olan **`945` (D)** kalansız bölünür.',
      '5’e kalansız bölünen sayıların birler basamağı daima 0 ya da 5’tir!'],
    [11, 8, 109, KONU_BOLME, 'C', ['37', '38', '39', '40'],
      'Toplam öğrenci sayısı: **126 + 108 = 234**. Gereken 6 kişilik çadır sayısı: **234 ÷ 6 = 39 çadır (C)**.',
      'Önce kız ve erkek öğrencileri topla (126 + 108 = 234), sonra 6’ya böl (39)!'],
    [11, 9, 109, KONU_BOLME, 'C', ['1500', '1400', '1300', '1200'],
      'Buzdolabının bir taksiti: **4900 ÷ 7 = 700 TL**. Çamaşır makinesinin bir taksiti: **2400 ÷ 4 = 600 TL**. İlk taksitler toplamı: **700 + 600 = 1300 TL (C)**.',
      '49 ÷ 7 = 7 (700 TL) ve 24 ÷ 4 = 6 (600 TL) taksitlerini topla: 700 + 600 = 1300 TL!'],
    [11, 10, 109, KONU_BOLME, 'D', ['245', '275', '305', '335'],
      '3 günde biriken toplam yumurta: **1340 × 3 = 4020**. Gereken 12’li paket sayısı: **4020 ÷ 12 = 335 paket (D)**.',
      '1340 bir günlük yumurtadır! Önce 3 ile çarpıp 3 günlük toplamı (4020) bul, sonra 12’ye böl (335).'],
    [11, 11, 109, KONU_BOLME, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '1) `4284 ÷ 42 = 102`, kalan `0` ➔ **Kalansız bölme** (üstteki düz eşleşir). 2) `2550 ÷ 20 = 127`, kalan `10` (toplam 137≠125) ➔ **Bölüm üç basamaklıdır** (en alta gider). 3) `4589 ÷ 37 = 124`, kalan `1` ➔ `124+1=125` **Bölüm+kalan 125** (ortaya gider). Üst düz, alt ikisi çapraz: **A**.',
      '4284 ÷ 42 = 102 kalansızdır; 4589 ÷ 37 işleminde bölüm 124 ve kalan 1 olduğundan toplamları tam 125’tir!'],
    [11, 12, 109, KONU_BOLME, 'B', ['6', '5', '4', '3'],
      'Sırayla 3’e bölelim: **1. kez:** `1458 ÷ 3 = 486` ➔ **2. kez:** `486 ÷ 3 = 162` ➔ **3. kez:** `162 ÷ 3 = 54` ➔ **4. kez:** `54 ÷ 3 = 18` (hâlâ iki basamaklı) ➔ **5. kez:** `18 ÷ 3 = 6` (ilk kez bir basamaklı!). Cevap **5 (B)**.',
      'Başlangıçtaki 1458’i adım sayma; her "÷ 3" işlemini saydığında 5. bölmede 6’ya (tek basamağa) ulaşılır!']
  ];

  /* --------------------------------------------------------------------------
   * 3. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR_T2P1.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema2/test${testNo}_s${sNoPad}.png`;
    const genisMi = GENIS_GORSEL_T2P1.has(`${testNo}_${soruNo}`);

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
      sayfaNo: `Test ${testNo} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: `Test ${testNo}`,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="2. Tema Test ${testNo} Soru ${soruNo} (Sayfa ${sayfa})"
            onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            style="width:100%;max-width:${genisMi ? '770px' : '535px'};max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);"
          />
          <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
            📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
            <span style="font-weight:600;font-size:12.5px;"><code>sorular_tema2_paket1.zip</code> içindeki <code>tema2</code> klasörünü <code>sorular/</code> klasörüne eklediğinde orijinal kitap sorusu burada görünecek.</span>
          </div>
        </div>`,
      metin: `<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele (istersen sağdaki <b>🧮 Akıllı 4 İşlem</b> panelini veya <b>✏️ Soru Üstü Kalemi</b> kullan) ve doğru seçeneği işaretle:</div>`,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**2. Tema • Test ${testNo} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI_T2P1[altKonu] || ikizToplamaCikarma
    };
  });

  const paket = {
    paketId: 'tema2_paket1_test1_11',
    paketAdi: '2. Tema Paket 1 (Test 1–11 | s. 76–109)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  /* --------------------------------------------------------------------------
   * 4. 2. TEMA BİRLEŞİK HIZLI TEST BARI (PAKET 2 GELDİĞİNDE T1–T24 OTOMATİK BİRLEŞİR)
   * -------------------------------------------------------------------------- */
  function tema2TumSorulariTopla() {
    const liste = [];
    const gorulen = new Set();
    (window.SORU_PAKETLERI || []).forEach((pk) => {
      (pk.sorular || []).forEach((s) => {
        if (s.temaNo === 2 && s.testNo && !gorulen.has(s.id)) {
          gorulen.add(s.id);
          liste.push(s);
        }
      });
    });
    return liste.sort((a, b) => (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
  }

  function birlesikTema2BariBagla() {
    const app = window.Mat5Uygulama;
    if (!app || app._tema2BarBaglandi) return;
    app._tema2BarBaglandi = true;

    const oncekiSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      oncekiSoruYukle(soruNesnesi);
      if (!soruNesnesi || soruNesnesi.temaNo !== 2) return;

      const ic = document.getElementById('m5-soru-ic');
      if (!ic) return;

      Array.from(ic.children).forEach((ch) => {
        if (ch.querySelector && ch.querySelector('[data-hizli-test-t2]')) {
          ch.remove();
        }
      });

      const tumT2 = tema2TumSorulariTopla();
      if (!tumT2.length) return;

      const mevcutTestNolar = Array.from(new Set(tumT2.map((s) => s.testNo))).sort((a, b) => a - b);
      const sonTestNo = mevcutTestNolar[mevcutTestNolar.length - 1];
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
          <span style="font-size:12px;font-weight:800;color:#0f766e;margin-right:3px;">🔢 2. Tema (Test 1–${sonTestNo}):</span>
          ${mevcutTestNolar.map((tNo) => {
            const etiket = tNo >= 21 ? `Beceri ${tNo - 20}` : `T${tNo}`;
            const aktifMi = tNo === aktifTest;
            return `<button type="button" data-hizli-test-t2="${tNo}" title="2. Tema Test ${tNo}" style="border:none;border-radius:7px;padding:4px 7px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo >= 21 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo >= 21 ? '#92400e' : '#334155')};">${etiket}</button>`;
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

      bar.querySelectorAll('[data-hizli-test-t2]').forEach((btn) => {
        btn.onclick = () => {
          const hedefT = Number(btn.dataset.hizliTestT2);
          const ilk = tumT2.find((x) => x.testNo === hedefT);
          if (ilk) app.soruYukle(ilk);
        };
      });
      bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
        btn.onclick = () => {
          const hedefS = tumT2.find((x) => x.id === btn.dataset.hizliSoru);
          if (hedefS) app.soruYukle(hedefS);
        };
      });
    };

    if (app.aktifSoru && app.aktifSoru.id === 'ornek_t2_s1' && sorular.length > 0) {
      app.soruYukle(sorular[0]);
    } else if (app.aktifSoru && app.aktifSoru.temaNo === 2) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', birlesikTema2BariBagla);
  } else {
    setTimeout(birlesikTema2BariBagla, 0);
  }
})();