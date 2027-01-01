/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - FİNAL PAKETİ (s. 270–287 | TOPLAM 52 SORU)
 * İçerik:
 *   1) 6. Tema Beceri - Bağlam Temelli Test 1–2 (Test 11–12 | 12 Soru | s. 270–273)
 *   2) 7. Tema: Veriden Olasılığa Tamamı (Test 1–5 | 40 Soru | s. 276–287)
 * Dosya: tema7_paket1.js
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. YARDIMCI FONKSİYONLAR VE 4 ADET VEKTÖREL SVG İKİZ SORU ÜRETİCİSİ
   * -------------------------------------------------------------------------- */
  function rastgeleSec(dizi) {
    return dizi[Math.floor(Math.random() * dizi.length)];
  }

  function ebob(a, b) {
    let x = Math.abs(a), y = Math.abs(b);
    while (y) { const t = y; y = x % y; x = t; }
    return x || 1;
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
          for (const f of [5, -5, 10, 15, 20]) {
            if (temel + f > 0 && (!m[1].includes('%') || temel + f <= 100) && !kullanilan.has(`${m[1]}${temel + f}${m[3]}`)) {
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

  // İkiz Üretici 1: 6. Tema Beceri Temelli (Üst Üste Küp Kulesi & İki Farklı Hesap Makinesi)
  function ikizTema6Beceri() {
    const enAlt = rastgeleSec([35, 40, 45, 50]);
    const azalis = rastgeleSec([4, 5, 6]);
    const k1 = enAlt, k2 = enAlt - azalis, k3 = enAlt - 2 * azalis, k4 = enAlt - 3 * azalis;
    const toplamBoy = k1 + k2 + k3 + k4;

    const svg = `<svg viewBox="0 0 390 160" class="soru-svg">
      <rect x="85" y="102" width="76" height="46" fill="#fef08a" stroke="#ca8a04" stroke-width="2.2"/>
      <rect x="95" y="66" width="56" height="36" fill="#fde047" stroke="#ca8a04" stroke-width="2.2"/>
      <rect x="104" y="38" width="38" height="28" fill="#facc15" stroke="#ca8a04" stroke-width="2.2"/>
      <rect x="112" y="16" width="22" height="22" fill="#eab308" stroke="#a16207" stroke-width="2.2"/>
      <line x1="68" y1="102" x2="68" y2="148" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="63" y1="102" x2="73" y2="102" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="63" y1="148" x2="73" y2="148" stroke="#dc2626" stroke-width="2.2"/>
      <text x="58" y="129" text-anchor="end" font-size="13" font-weight="900" fill="#dc2626">${enAlt} cm</text>
      <line x1="138" y1="16" x2="295" y2="16" stroke="#475569" stroke-width="1.6" stroke-dasharray="4,4"/>
      <line x1="165" y1="148" x2="295" y2="148" stroke="#475569" stroke-width="1.6" stroke-dasharray="4,4"/>
      <rect x="215" y="56" width="145" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="287" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Her küp bir altındakinden</text>
      <text x="287" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">${azalis} cm daha kısadır</text>
    </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${toplamBoy} cm`, dogruMu: true },
      { deger: `${enAlt * 4} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Küpler özdeş değil! Her üstteki küp bir altındakinden ${azalis} cm daha kısadır (${k1}, ${k2}, ${k3}, ${k4}).` },
      { deger: `${toplamBoy - azalis} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Dört küpün ayrıtlarını sırayla yazıp topla: ${k1} + ${k2} + ${k3} + ${k4} = ${toplamBoy} cm!` },
      { deger: `${toplamBoy + azalis} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 2. küp ${k2} cm, 3. küp ${k3} cm, 4. küp ${k4} cm’dir; toplamları ${toplamBoy} cm eder.` }
    ]);

    return {
      id: 'ikiz_t6_beceri_' + Date.now(), temaNo: 6, altKonu: 'Beceri - Bağlam Temelli Test 1–2',
      sayfaNo: '♾️ İkiz Soru • 6. Tema Beceri', zorluk: 'İkiz Pekiştirme',
      metin: `En alttaki küpün ayrıt uzunluğu ${enAlt} cm olmak üzere üst üste dizilen 4 küpten her birinin ayrıtı bir altındaki küpten ${azalis} cm kısadır. Buna göre kulenin toplam yüksekliği kaç santimetredir?`,
      svg, siklar, dogru, hataAnalizi,
      cozumAdimlari: [
        `1. Aşağıdan yukarıya küplerin kenarları örüntü oluşturur: **${k1} cm, ${k2} cm, ${k3} cm ve ${k4} cm**.`,
        `2. Kulenin yüksekliği: **${k1} + ${k2} + ${k3} + ${k4} = ${toplamBoy} cm** bulunur.`
      ],
      ikizUret: ikizTema6Beceri
    };
  }

  // İkiz Üretici 2: Olasılık Spektrumu ve Kavanozdan Bilye Çekme (7. Tema Test 1–2)
  function ikizOlasilikSpektrumu() {
    const mavi = rastgeleSec([3, 4, 5]);
    const yesil = mavi;
    const sari = rastgeleSec([1, 2]);
    const kirmizi = mavi + rastgeleSec([2, 3]);
    const toplam = mavi + yesil + sari + kirmizi;

    const svg = `<svg viewBox="0 0 410 135" class="soru-svg">
      <rect x="20" y="18" width="370" height="96" rx="16" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.4"/>
      <text x="205" y="42" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">🫙 KAVANOZDAKİ ÖZDEŞ BİLYELER (Toplam ${toplam} Adet)</text>
      <circle cx="72" cy="80" r="18" fill="#ef4444"/><text x="72" y="85" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">${kirmizi}</text>
      <text x="72" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">Kırmızı</text>
      <circle cx="160" cy="80" r="18" fill="#3b82f6"/><text x="160" y="85" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">${mavi}</text>
      <text x="160" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Mavi</text>
      <circle cx="248" cy="80" r="18" fill="#22c55e"/><text x="248" y="85" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">${yesil}</text>
      <text x="248" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Yeşil</text>
      <circle cx="336" cy="80" r="18" fill="#eab308"/><text x="336" y="85" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">${sari}</text>
      <text x="336" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">Sarı</text>
    </svg>`;

    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: 'Mavi ile yeşil çekilme olasılığı eşittir.', dogruMu: true },
      { deger: 'En fazla olasılığa sahip renk sarıdır.', dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sarı bilye sayısı (${sari}) en az olduğu için sarı en AZ olasılıklıdır; en fazla olasılıklı olan kırmızıdır (${kirmizi}).` },
      { deger: 'Mor bilye çekilmesi az olasılıklı bir olaydır.', dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Kavanozda hiç mor bilye olmadığı için mor çekilmesi az olasılıklı değil, İMKÂNSIZ (0) olaydır!' },
      { deger: 'Kırmızı çekilmesi kesin olaydır.', dogruMu: false, ipucu: '🕵️ Hata Dedektifi: Kavanozda farklı renkler de olduğu için kırmızı gelmesi kesin olay (1) değil, diğerlerinden daha fazla olasılıklı olaydır!' }
    ]);

    return {
      id: 'ikiz_t7_spektrum_' + Date.now(), temaNo: 7, altKonu: window._T7_KONU_1 || 'Veriden Olasılığa',
      sayfaNo: '♾️ İkiz Soru • 7. Tema Test 1–2', zorluk: 'İkiz Pekiştirme',
      metin: 'Yukarıdaki kavanozdan rastgele çekilen bir bilyenin rengiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?',
      svg, siklar, dogru, hataAnalizi,
      cozumAdimlari: [
        `1. Kavanozdaki **Mavi (${mavi} adet)** ve **Yeşil (${yesil} adet)** bilye sayıları birbirine eşit olduğundan çekilme olasılıkları **eşittir**.`,
        `2. En çok bilye Kırmızı (${kirmizi}), en az bilye Sarı (${sari}) rengindedir; kavanozda olmayan bir rengin gelmesi ise imkânsız olaydır.`
      ],
      ikizUret: ikizOlasilikSpektrumu
    };
  }

  // İkiz Üretici 3: Bir Olayın Olasılık Değerini Kesir, Ondalık ve Yüzde ile İfade Etme (7. Tema Test 3)
  function ikizOlasilikDegeri() {
    const sablon = rastgeleSec([
      { toplam: 20, mavi: 5, yuzde: 25 },
      { toplam: 20, mavi: 8, yuzde: 40 },
      { toplam: 25, mavi: 15, yuzde: 60 },
      { toplam: 10, mavi: 3, yuzde: 30 },
      { toplam: 20, mavi: 14, yuzde: 70 }
    ]);
    const sutun = 5;
    const satir = sablon.toplam / sutun;
    const hw = 44, hh = Math.floor(104 / satir);
    const bx = Math.floor((400 - sutun * hw) / 2);

    let kareler = '';
    for (let i = 0; i < sablon.toplam; i++) {
      const r = Math.floor(i / sutun), c = i % sutun;
      kareler += `<rect x="${bx + c * hw}" y="${16 + r * hh}" width="${hw}" height="${hh}" fill="${i < sablon.mavi ? '#38bdf8' : '#f8fafc'}" stroke="#0f172a" stroke-width="1.8"/>`;
    }

    const svg = `<svg viewBox="0 0 400 148" class="soru-svg">
      ${kareler}
      <text x="200" y="138" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">${sablon.toplam} eş bölmeden ${sablon.mavi} tanesi mavidir</text>
    </svg>`;

    const kat = 100 / sablon.toplam;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `%${sablon.yuzde}`, dogruMu: true },
      { deger: `%${sablon.mavi}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Toplam bölme sayısı 100 değil ${sablon.toplam}! ${sablon.mavi}/${sablon.toplam} kesrini ${kat} ile genişleterek paydayı 100 yapmalısın (%${sablon.yuzde}).` },
      { deger: `%${100 - sablon.yuzde}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Bu değer mavi OLMAYAN (beyaz) bölgeyi vurma olasılığıdır; soruda MAVİ bölge soruluyor!` },
      { deger: `%${sablon.yuzde + 10}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${sablon.mavi}/${sablon.toplam} = ${sablon.yuzde}/100 = %${sablon.yuzde} işlemini kontrol et!` }
    ]);

    return {
      id: 'ikiz_t7_deger_' + Date.now(), temaNo: 7, altKonu: window._T7_KONU_2 || 'Olasılık Değerini Kesir, Yüzde ve Ondalık Gösterimle İfade Etme',
      sayfaNo: '♾️ İkiz Soru • 7. Tema Test 3', zorluk: 'İkiz Pekiştirme',
      metin: 'Eş karelere ayrılmış yukarıdaki hedef tahtasına yapılan rastgele isabetli bir atışın mavi renkli bölgeye gelme olasılığı yüzde kaçtır?',
      svg, siklar, dogru, hataAnalizi,
      cozumAdimlari: [
        `1. Hedef tahtasında **${sablon.toplam} eş bölme** ve **${sablon.mavi} mavi bölme** olduğundan olasılık kesri **${sablon.mavi}/${sablon.toplam}**’dir.`,
        `2. Kesri **${kat} ile genişletirsek**: **${sablon.yuzde}/100 = %${sablon.yuzde}** bulunur.`
      ],
      ikizUret: ikizOlasilikDegeri
    };
  }

  // İkiz Üretici 4: 7. Tema Beceri Temelli (Üslü Hacimli Şişelerden Suyun Taşma Olasılığı)
  function ikizTema7Beceri() {
    const suMl = rastgeleSec([800, 1200, 1500, 2000]);
    const siseler = [
      { etiket: '10² mL', hacim: 100 },
      { etiket: '20² mL', hacim: 400 },
      { etiket: '30² mL', hacim: 900 },
      { etiket: '40² mL', hacim: 1600 },
      { etiket: '50² mL', hacim: 2500 }
    ].slice(0, 4);
    const tasanAdet = siseler.filter((s) => s.hacim < suMl).length;
    const yuzde = tasanAdet * 25;

    const svg = `<svg viewBox="0 0 410 135" class="soru-svg">
      <rect x="16" y="22" width="96" height="88" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
      <text x="64" y="54" text-anchor="middle" font-size="12" font-weight="900" fill="#1e3a8a">🫗 SÜRAHİ</text>
      <text x="64" y="82" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">${suMl} mL</text>
      ${siseler.map((s, i) => `
        <rect x="${128 + i * 68}" y="32" width="58" height="76" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
        <text x="${157 + i * 68}" y="62" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">${i + 1}. Şişe</text>
        <text x="${157 + i * 68}" y="86" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0f172a">${s.etiket}</text>
      `).join('')}
    </svg>`;

    const secenekler = [0, 25, 50, 75, 100].filter((y) => y !== yuzde).slice(0, 3);
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `%${yuzde}`, dogruMu: true },
      { deger: `%${secenekler[0]}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Şişe hacimlerini üslü hesapla: 10²=100, 20²=400, 30²=900, 40²=1600 mL! Hacmi ${suMl} mL’den KÜÇÜK olan şişelerde su taşar.` },
      { deger: `%${secenekler[1]}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 30² = 60 değil 900 mL, 40² = 80 değil 1600 mL’dir! 4 şişeden ${tasanAdet} tanesi ${suMl} mL’den küçüktür.` },
      { deger: `%${secenekler[2]}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Taşmayan şişeleri değil, hacmi ${suMl} mL’den az olduğu için TAŞAN şişeleri (${tasanAdet}/4 = %${yuzde}) bulmalısın!` }
    ]);

    return {
      id: 'ikiz_t7_beceri_' + Date.now(), temaNo: 7, altKonu: window._T7_KONU_BECERI || 'Beceri - Bağlam Temelli Test 1–2',
      sayfaNo: '♾️ İkiz Soru • 7. Tema Beceri', zorluk: 'İkiz Pekiştirme',
      metin: `Sürahideki ${suMl} mL suyun tamamı, hacimleri yukarıda verilen 4 boş şişeden rastgele seçilen birine boşaltılıyor. Buna göre suyun seçilen şişeden taşma olasılığı yüzde kaçtır?`,
      svg, siklar, dogru, hataAnalizi,
      cozumAdimlari: [
        `1. Şişelerin hacimleri: **10² = 100 mL**, **20² = 400 mL**, **30² = 900 mL**, **40² = 1600 mL**.`,
        `2. Hacmi ${suMl} mL’den küçük olan **${tasanAdet} şişede** su taşar: **${tasanAdet}/4 = %${yuzde}**.`
      ],
      ikizUret: ikizTema7Beceri
    };
  }

  /* --------------------------------------------------------------------------
   * 2. 6. TEMA BECERİ TESTLERİ (TEST 11–12 | 12 SORU | s. 270–273)
   * -------------------------------------------------------------------------- */
  const KONU_T6_BECERI = 'Beceri - Bağlam Temelli Test 1–2';
  const GENIS_T6B = new Set(['11_3', '11_6', '12_3', '12_6']);

  const HAM_T6_BECERI = [
    // TEST 11 (6 SORU | s. 270–271)
    [11, 1, 270, KONU_T6_BECERI, 'B', ['6', '7', '8', '9'],
      'Sol kefede **3 adet 12 g** dikdörtgen (`3 × 12 = 36 g`) ve **1 adet 6 g** üçgen vardır: Toplam `36 + 6 =` **42 gram**. Sağ kefeye 6 gramlık üçgenlerden **42 ÷ 6 = 7 tane (B)** konulmalıdır.',
      'Sol kefedeki toplam kütleyi bul (3×12 + 6 = 42 g), ardından bir üçgenin kütlesi olan 6 grama böl (7)!'],
    [11, 2, 270, KONU_T6_BECERI, 'C', ['4', '3', '2', '1'],
      'Çarpmanın toplama üzerine dağılma özelliğinde `30 × (50 + 1) = 30 × 50 + 30 × 1` olmalıdır. 2. adımda `30` sayısı `1` ile çarpılmayıp `+ 1` bırakıldığı için ilk hata **2. adımda (C)** yapılmıştır.',
      'Parantez dışındaki 30 hem 50 ile hem de 1 ile çarpılmalıydı; 2. adımda 30×1 yerine +1 yazılmış!'],
    [11, 3, 270, KONU_T6_BECERI, 'D', ['4³', '9²', '11²', '12²'],
      'En uzun **Ceren** = `13² =` **169 cm**, en kısa **Bahar** = `5³ =` **125 cm** olduğundan Zümra’nın boyu **125 ile 169 arasında** olmalıdır. **`12² = 144 cm` (D)** bu aralıktadır (`4³=64, 9²=81, 11²=121` hepsi 125’ten kısadır).',
      '5³ = 125 cm ve 13² = 169 cm değerlerini hesapla; 125 ile 169 arasına düşen tek şık 12² = 144 cm’dir!'],
    [11, 4, 271, KONU_T6_BECERI, 'C', ['Kalem', 'Silgi', 'Defter', 'Boya'],
      'Birim fiyatlar: Kalem `4² = 16 TL`, Silgi `2³ = 8 TL`, **Defter `5² = 25 TL`**, Boya `6² = 36 TL`. Her birinden 1’er adet toplamı: `16 + 8 + 25 + 36 =` **85 TL**. Fazladan ödenen tutar `110 − 85 =` **25 TL** olduğundan 2 adet alınan ürün **Defter (C)**’dir.',
      'Önce dört üründen 1’er tanesinin toplamını bul (16 + 8 + 25 + 36 = 85 TL), sonra 110’dan çıkar: 25 TL = 5² (Defter)!'],
    [11, 5, 271, KONU_T6_BECERI, 'A', ['15', '17', '20', '21'],
      '1. örüntü (+3 artıyor): `14 + 3 =` **`K = 17`**. 2. örüntü (−4 azalıyor): `25 − 4 =` **`L = 21`**. 3. örüntü (+5 artıyor): `18 + 5 =` **`M = 23`**. İstenen işlem: **K + L − M = 17 + 21 − 23 = 38 − 23 = 15 (A)**.',
      'Her satır kendi içinde ayrı bir örüntüdür: K=17 (+3), L=21 (−4), M=23 (+5) ➔ 17 + 21 − 23 = 15!'],
    [11, 6, 271, KONU_T6_BECERI, 'D', ['5', '8', '10', '12'],
      '`2³ = 8` olmak üzere `3 + 8 × 5 − 10` işleminde: **1. makine (işlem önceliği):** `3 + 40 − 10 =` **`A = 33`**. **2. makine (soldan sağa):** `(3 + 8) = 11 ➔ 11 × 5 = 55 ➔ 55 − 10 =` **`B = 45`**. Farkları: **B − A = 45 − 33 = 12 (D)**.',
      '1. makinede önce çarpma (8×5=40 ➔ A=33), 2. makinede ise soldan sağa (3+8=11, 11×5=55, 55−10 ➔ B=45) yapılır: 45 − 33 = 12!'],

    // TEST 12 (6 SORU | s. 272–273)
    [12, 1, 272, KONU_T6_BECERI, 'C', ['120', '125', '130', '135'],
      'En alttan yukarıya 4 küpün ayrıtları 5’er cm azalır: **40 cm, 35 cm, 30 cm ve 25 cm**. Kulenin (ve Zeki’nin) boyu: **40 + 35 + 30 + 25 = 130 cm (C)**.',
      'Kulede 4 küp üst üste dizilmiştir: 40 + 35 + 30 + 25 = 130 cm!'],
    [12, 2, 272, KONU_T6_BECERI, 'C', ['20×20 + 20×75', '20 × (75 + 55)', '20×75 − 20×20', '20×55 − 20×20'],
      'Tüm bahçenin alanı `20 × 75`, domates ekili karenin alanı `20 × 20` olduğundan biber ekili alan tüm alandan kare alanın çıkarılmasıyla bulunur: **`20 × 75 − 20 × 20` (C)**.',
      'Biber alanı = Tüm Dikdörtgen (20 × 75) − Domates Karesi (20 × 20)!'],
    [12, 3, 272, KONU_T6_BECERI, 'B', ['Çilek', 'Muz', 'Elma', 'Armut'],
      'Kalan kütleleri (`Başlangıç − Satılan`) bulalım: Çilek `289 − 100 = 189 kg`; **Muz `16² − 6³ = 256 − 216 = 40 kg`**; Elma `125 − 49 = 76 kg`; Armut `144 − 64 = 80 kg`. En az kalan **40 kg ile Muz (B)**’dur.',
      '16² = 256 ve 6³ = 216 olduğundan Muzdan geriye sadece 256 − 216 = 40 kg kalmıştır!'],
    [12, 4, 273, KONU_T6_BECERI, 'B', ['1', '2', '3', '4'],
      '`75 × 5 = 375` ve `16² = 256` olduğundan kütle `375 − (256 : A)` gramdır. Yüzler basamağının `2` olması (200’lü bir doğal sayı çıkması) için: A=1 ➔ `119` (yüzler 1), **A=2 ➔ `375 − 128 = 247` (yüzler basamağı 2!)**, A=4 ➔ `375 − 64 = 311` (yüzler 3). Cevap **2 (B)**.',
      'A yerine şıkları dene: A=2 için 375 − (256 ÷ 2) = 375 − 128 = 247 gr olur ve yüzler basamağı 2 çıkar!'],
    [12, 5, 273, KONU_T6_BECERI, 'C', ['30', '32', '34', '36'],
      '1. adımda **1 daire**, 2. adımda **4 daire**, 3. adımda **7 daire** vardır (her adımda üç kola 1’er daire yani **+3 daire** ekleniyor, kural `3n − 2`). 12. adımda: **(3 × 12) − 2 = 34 daire (C)** bulunur.',
      '1. adımdan 12. adıma kadar 11 kez +3 daire eklenir: 1 + (11 × 3) = 34 daire!'],
    [12, 6, 273, KONU_T6_BECERI, 'B', ['10', '25', '35', '70'],
      'Dikdörtgen çevre formülü `2 × (Kısa kenar + Uzun kenar) = 70` olduğundan `2 × (10 + B) = 70 ➔ 10 + B = 35 ➔` **B = 25 (B)** (girilen uzun kenar uzunluğudur).',
      'Akış şemasında kısa kenar 10 m, uzun kenar 25 m girilmiştir; 2 × (10 + 25) = 70 m olduğundan B = 25’tir!']
  ];

  /* --------------------------------------------------------------------------
   * 3. 7. TEMA: VERİDEN OLASILIĞA TAMAMI (TEST 1–5 | 40 SORU | s. 276–287)
   * -------------------------------------------------------------------------- */
  const KONU_T7_OLASILIK = 'Veriden Olasılığa';
  const KONU_T7_DEGER = 'Olasılık Değerini Kesir, Yüzde ve Ondalık Gösterimle İfade Etme';
  const KONU_T7_BECERI = 'Beceri - Bağlam Temelli Test 1–2';

  const GENIS_T7 = new Set(['1_7', '3_11', '4_3', '4_4', '4_5', '5_1', '5_2', '5_3']);

  const HAM_T7 = [
    // ==================== TEST 1 (9 SORU | s. 276–277) ====================
    [1, 1, 276, KONU_T7_OLASILIK, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Sayı doğrusunda `C` noktası `1/2` ile `1` arasında (1’e yakın) olduğu için az olasılıklı değil, **çok (fazla) olasılıklı** bir olaydır; **C şıkkı yanlıştır**.',
      '1/2’nin solundaki (0 ile 1/2 arası) olaylar az olasılıklı, 1/2’nin sağındaki (1/2 ile 1 arası) olaylar ÇOK olasılıklıdır!'],
    [1, 2, 276, KONU_T7_OLASILIK, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Eşit olasılıklı olayların gerçekleşme olasılığı tam ortada yani **`1/2 = 0,5 = %50` (C)** değerindedir (Kesin olay %100, imkânsız olay %0’dır).',
      'Kesin olay %100, imkânsız olay %0, eşit olasılıklı olay ise %50’dir!'],
    [1, 3, 276, KONU_T7_OLASILIK, 'D', ['0', '%20', '0,45', '5/2'],
      'Bir olayın olasılık değeri **0 ile 1 arasında** (0 ve 1 dâhil) olmak zorundadır. Bileşik kesir olan **`5/2 = 2,5` (D)** sayısı 1’den büyük olduğu için olasılık değeri **olamaz**.',
      'Hiçbir olayın olasılığı 1 tamdan (%100’den) büyük olamaz; 5/2 kesri 1’den büyüktür!'],
    [1, 4, 276, KONU_T7_OLASILIK, 'B', ['Kırmızı ile sarı', 'Mavi ile yeşil', 'Yeşil ile kırmızı', 'Yeşil ile sarı'],
      'Kavanozdaki bilyeler sayıldığında **mavi (4 adet)** ve **yeşil (4 adet)** bilye sayıları birbirine eşit olduğundan **Mavi ile yeşil (B)** eşit olasılığa sahiptir.',
      'Kavanozda sayıları birbirine eşit olan iki renk Mavi (4) ve Yeşil (4) bilyelerdir!'],
    [1, 5, 276, KONU_T7_OLASILIK, 'B', ['Mavi', 'Sarı', 'Kırmızı', 'Yeşil'],
      'Kavanozda sayıca **en az** bulunan bilye **Sarı (B)** renkli olduğu için çekilme olasılığı en az olan bilye sarıdır.',
      'Adedi en az olan rengin çekilme olasılığı da en azdır (Sarı)!'],
    [1, 6, 276, KONU_T7_OLASILIK, 'B', ['İmkânsız olay', 'Az olasılıklı olay', 'Eşit olasılıklı olay', 'Kesin olasılıklı olay'],
      '10 yumurtanın sadece 2 tanesi beyaz (`2/10 < 1/2`, yani yarımdan az) olduğu için beyaz yumurta gelmesi **Az olasılıklı olay (B)**’dır.',
      '10 yumurtanın yarısı 5’tir; beyaz yumurta sayısı (2) yarımdan az ama 0’dan büyük olduğu için az olasılıklıdır!'],
    [1, 7, 277, KONU_T7_OLASILIK, 'C', ['I ve II', 'II ve III', 'II ve IV', 'III ve IV'],
      'Fazla (çok) olasılıklı olması için mavi dilimlerin çarkın **yarısından fazlasını (`> 1/2`)** kaplaması gerekir. **II.** ve **IV.** çarklarda mavi bölge yarımdan fazladır (**C**).',
      'I. çarkta mavi tam yarım (eşit olasılıklı), III. çarkta yarımdan az; II ve IV. çarklarda ise mavi yarımdan fazladır!'],
    [1, 8, 277, KONU_T7_OLASILIK, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '6 yüzün 2’si yeşil olduğu için olasılık **`2/6 = 1/3`**’tür. `1/3` kesri **0 ile 1/2 arasında** (`1/2`’nin solunda, az olasılıklı bölgede) yer alır (**B**).',
      '6 yüzün yarısı 3 yüzdür; yeşil 2 yüz olduğu için 0 üzerinde değil, 0 ile 1/2 arasında işaretlenmelidir (B)!'],
    [1, 9, 277, KONU_T7_OLASILIK, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '9 kart içinde bir doğal sayının karesi olanlar yalnızca **`64` (`8²`) ve `100` (`10²`)** olmak üzere **2 tanedir** (`2/9`). `2/9` değeri yarımdan (`4,5/9`’dan) küçük olduğu için **0 ile 1/2 arasında** gösterilir (**D**).',
      '9 karttan sadece 64 ve 100 tam karedir (2/9). 2/9 değeri 0 ile 1/2 arasındadır (D)!'],

    // ==================== TEST 2 (10 SORU | s. 278–279) ====================
    [2, 1, 278, KONU_T7_OLASILIK, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Olasılık değerinin **0** olması **imkânsız olay** demektir. Standart bir zarın üzerinde 1’den 6’ya kadar sayılar bulunduğu için **üst yüzüne 7 gelmesi (C)** imkânsızdır (olasılığı 0’dır).',
      'Zarda 7 sayısı bulunmadığı için 7 gelmesi imkânsız olaydır ve olasılığı 0’dır!'],
    [2, 2, 278, KONU_T7_OLASILIK, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Torbalardaki mavi bilye oranı (mavi sayısı / toplam bilye sayısı) karşılaştırıldığında mavi oranı en yüksek olan torba **D şıkkındadır**.',
      'Sadece mavi sayısına değil, torbadaki toplam bilye içindeki MAVİ ORANINA bakmalısın; en yüksek oran D torbasındadır!'],
    [2, 3, 278, KONU_T7_OLASILIK, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Sütun grafiğinde top sayısı **en az** olan renk **6 adet ile Yeşil** olduğu için en az olasılığa sahip top **Yeşil top (C)** seçeneğidir.',
      'Grafikte sütunu en kısa olan renk 6 top ile Yeşildir (C)!'],
    [2, 4, 278, KONU_T7_OLASILIK, 'C', ['5/A', '5/B', '5/C', '5/D'],
      'Daire grafiklerinde pembe renk **Kız** öğrencileri göstermektedir. Pembe daire dilimi en küçük (en dar açılı) olan sınıf **5/C (C)** olduğu için kız öğrenci seçilme olasılığı en az 5/C’dedir.',
      'Pembe (Kız) diliminin bütün içindeki payı en küçük olan grafik 5/C sınıfıdır!'],
    [2, 5, 279, KONU_T7_OLASILIK, 'A', ['1', '2', '4', '8'],
      'Bir olayın **gerçekleşme (kazanma) olasılığı ile gerçekleşmeme (kazanamama) olasılığının toplamı her zaman `1` tama (%100’e) eşittir (A)**.',
      'Araç sayısına hiç bakmana gerek yok: Bir olayın olma olasılığı + olmama olasılığı daima 1’dir!'],
    [2, 6, 279, KONU_T7_OLASILIK, 'A', ['0', '1/6', '1/3', '1/2'],
      'Küpün yüzlerindeki sayılar `87, 57, 91, 51, 49, 81` olup hiçbirinin birler basamağı 0 veya 5 değildir (hiçbiri 5’in katı değildir!). Dolayısıyla 5’in katı gelme olasılığı **0 (İmkânsız olay - A)** olur.',
      '5’in katı olan sayıların sonu 0 veya 5 ile biter; küpte hiç böyle sayı olmadığı için olasılık 0’dır!'],
    [2, 7, 279, KONU_T7_OLASILIK, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Gerçekleşme olasılığının **1** olması **kesin olay** demektir. **Tamamı yeşil olan torbadan çekilen topun yeşil olması (D)** kesin olaydır (okulda öğretmen/görevli de olabilir, aylar 28/31 gün de olabilir).',
      'Okulda öğretmenler de vardır (A kesin değil); içinde sadece yeşil top olan torbadan yeşil çıkması ise %100 kesindir (1)!'],
    [2, 8, 279, KONU_T7_OLASILIK, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '`1, 3, 9, 27, 81` sayılarının **beşi de tek sayıdır!** Bu nedenle çekilen kartın **tek sayı gelme olasılığı kesin olaydır yani `1`’dir (B)** (`1` sayısı 3’e tam bölünmediği için D yanlıştır!).',
      'D şıkkındaki tuzağa dikkat: 1 sayısı 3’e tam bölünmez! Ama 5 sayının tamamı tek sayı olduğu için tek gelme olasılığı 1’dir (B).'],
    [2, 9, 279, KONU_T7_OLASILIK, 'A', ['0', '1/4', '1/2', '1'],
      'Torbadaki kartlarda `O, K, U, L` harfleri yazılıdır; aralarında **`E` harfi hiç bulunmadığı** için E gelme olasılığı **0 (A)**’dır.',
      'OKUL harfleri arasında E harfi yoktur; imkânsız olayın olasılık değeri 0’dır!'],
    [2, 10, 279, KONU_T7_OLASILIK, 'D', ['0', '1/3', '1/2', '1'],
      '`169, 196, 961, 361, 225, 441` sayılarının **hiçbirinin birler basamağı 0 değildir**; yani altısının da **10’un tam katı OLMAMA** durumu kesindir: Olasılık **1 (D)**!',
      'Soru kökünü çok dikkatli oku: "10’un katı olma" değil, "10’un tam katı OLMAMA olasılığı" soruluyor! Hiçbiri 10’un katı olmadığı için cevap kesin olay = 1 (D)!'],

    // ==================== TEST 3 (11 SORU | s. 282–283) ====================
    [3, 1, 282, KONU_T7_DEGER, 'A', ['0', '1/3', '%50', '1'],
      'Hiçbir zaman gerçekleşmeyecek olan **imkânsız olayın** olasılık değeri **0 (A)** (veya `%0`)’dır.',
      'İmkânsız olay = 0, Eşit olasılıklı = %50, Kesin olay = 1!'],
    [3, 2, 282, KONU_T7_DEGER, 'D', ['%0', '%40', '%50', '%100'],
      'Her durumda mutlaka gerçekleşecek olan **kesin olayın** olasılık değeri `1` tam yani **`%100` (D)**’dür.',
      'Kesin olayın yüzde karşılığı %100’dür!'],
    [3, 3, 282, KONU_T7_DEGER, 'B', ['0,2', '0,5', '0,8', '1'],
      'Eşit olasılıklı olayın olasılık değeri `1/2 = %50 =` **`0,5` (B)** ondalık gösterimine eşittir.',
      'Yarım (1/2) kesrinin ondalık gösterimi 0,5’tir!'],
    [3, 4, 282, KONU_T7_DEGER, 'D', ['1/5', '1/4', '1/2', '2/3'],
      'Çok olasılıklı olayın değeri **yarımdan (`1/2`’den) büyük**, 1’den küçük olmalıdır. **`2/3` (D)** kesri `1/2`’den büyüktür (`1/5` ve `1/4` az, `1/2` eşit olasılıklıdır).',
      'Payı paydasının yarısından büyük olan tek kesir 2/3’tür (3’ün yarısı 1,5 < 2)!'],
    [3, 5, 282, KONU_T7_DEGER, 'A', ['%25', '%50', '%75', '%100'],
      'Az olasılıklı olayın değeri **`%0` ile `%50` arasında** olmalıdır; bu aralıktaki tek seçenek **`%25` (A)**’tir.',
      '%50 eşit, %75 çok, %100 kesin olaydır; %50’den küçük olan %25 az olasılıklıdır!'],
    [3, 6, 282, KONU_T7_DEGER, 'D', ['0,3', '0,9', '1', '1,2'],
      'Olasılık değeri en fazla `1` olabilir; 1 tamdan büyük olan **`1,2` (D)** bir olayın olasılık değeri **olamaz**.',
      '1,2 sayısı 1 tamdan büyük olduğu için olasılık değeri olamaz!'],
    [3, 7, 282, KONU_T7_DEGER, 'A', ['1/6', '1/2', '4/6', '5/6'],
      'Hilesiz bir zarda **6 eş yüz** vardır ve bunlardan yalnızca **1 yüzünde** 5 nokta bulunur. Dolayısıyla 5 nokta gelme olasılığı **`1/6` (A)**’dır (`5/6` tuzağına düşme!).',
      'Süper dikkat: Üst yüze "5" gelmesi paya 5 yazılacağı anlamına gelmez! 5 noktaya sahip sadece 1 yüz olduğu için olasılık 1/6’dır.'],
    [3, 8, 282, KONU_T7_DEGER, 'C', ['1/9', '2/9', '3/9', '4/9'],
      '3×3 hedef tahtasındaki **9 eş bölmeden 3 tanesi** mavi boyalı olduğu için mavi bölgeyi vurma olasılığı **`3/9` (C)** olur.',
      'Toplam 9 eş kareden 3’ü mavi olduğu için olasılık 3/9’dur!'],
    [3, 9, 283, KONU_T7_DEGER, 'B', ['1', '2', '3', '4'],
      '8 eş bölmenin `%50`’si (yarısı) `8 ÷ 2 =` **4 bölme** eder. Şekilde zaten **2 bölme** mavi boyalı olduğuna göre **4 − 2 = 2 bölme daha (B)** boyanmalıdır.',
      '4 toplam mavi olması gereken bölme sayısıdır; 2 bölme zaten boyalı olduğu için 4 − 2 = 2 bölme daha gerekir!'],
    [3, 10, 283, KONU_T7_DEGER, 'D', ['1/16', '3/16', '5/16', '7/16'],
      'Daire grafiği **16 eş dilime** ayrılmıştır (her dilim 1 öğrenci). Üstteki **sarı dilimler** sayıldığında **7 dilim** olduğu görülür; sarı olma olasılığı **`7/16` (D)**’dır.',
      'Dairedeki sarı renkli eş dilimleri tek tek saydığında 7 dilim olduğunu görürsün: 7/16!'],
    [3, 11, 283, KONU_T7_DEGER, 'C', ['9/31', '10/31', '11/31', '12/31'],
      '31 günlük Mayıs takviminde kırmızıyla gösterilen tatil günleri: Cumartesi-Pazar sütunlarında **10 gün** + **1 Mayıs Cuma** (veya 19 Mayıs Salı kontrol: 1 Mayıs kırmızı, 19 Mayıs kırmızı!) = takvimdeki kırmızı günler sayıldığında toplam **11 kırmızı gün** vardır: **`11/31` (C)**.',
      'Hafta sonu sütunlarındaki 10 kırmızı güne hafta içindeki kırmızı resmi tatil gününü de eklediğinde 11/31 bulunur!'],

    // ==================== TEST 4: BECERİ TEMELLİ 1 (5 SORU | s. 284–285) ====================
    [4, 1, 284, KONU_T7_BECERI, 'D', ['A (27)', 'B (25)', 'C (24)', 'D (20)'],
      'Bedava kazanma olasılıklarını (`rakamları toplamı / dondurma sayısı`) bulalım: A) `(2+7)/27 = 9/27 = 1/3`, B) `(2+5)/25 = 7/25`, C) `(2+4)/24 = 6/24 = 1/4`, **D) `(2+0)/20 = 2/20 = 1/10`**. En küçük kesir `1/10` ile **20 yazılı kutudur (D)**.',
      'Her kutu için (rakamlar toplamı / kutudaki sayı) kesrini kur: 20 kutusunda 2/20 = 1/10 (%10) ile olasılık en azdır!'],
    [4, 2, 284, KONU_T7_BECERI, 'A', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'B (3 farklı sembolden 2’şer tane), C (4 farklı sembolden 2’şer tane) ve D (4 farklı sembolden 1’er tane) çarklarında her sembol eşit sayıda dilime sahiptir. **A şıkkındaki** 6 dilimli çarkta ise sembol sayıları eşit dağılmadığı için **eş olasılıklı değildir (A)**.',
      'Bir çarkta tüm sembollerin eş olasılıklı olması için her sembolden eşit adette dilim bulunmalıdır; A çarkında sayılar farklıdır!'],
    [4, 3, 284, KONU_T7_BECERI, 'A', ['25', '50', '75', '100'],
      'Haritada Osmaniye’ye komşu **4 farklı il** (Adana, Kahramanmaraş, Gaziantep, Hatay) verilmiştir. Rastgele seçilen bir ilin Adana olma olasılığı **`1/4 = 25/100 = %25` (A)**’tir (km uzaklıkları şaşırtmacadır!).',
      'Kilometre uzaklıklarına aldanma! Rastgele seçilen 4 komşu ilden 1’i Adana olduğu için olasılık 1/4 = %25’tir.'],
    [4, 4, 285, KONU_T7_BECERI, 'B', ['Ayran - Meyve suyu', 'Şalgam suyu - Gazlı içecek', 'Ayran - Şalgam suyu', 'Gazlı içecek - Meyve suyu'],
      'Daire grafiğinde **Şalgam suyu (`45°`)** ile **Gazlı içecekler (`45°`)** eşit merkez açıya (eşit miktara) sahip oldukları için eş olasılıklıdır (**B**).',
      'Merkez açıları birbirine eşit (45° ve 45°) olan Şalgam suyu ile Gazlı içecekler eş olasılıklıdır!'],
    [4, 5, 285, KONU_T7_BECERI, 'C', ['1/8', '1/4', '3/8', '15/64'],
      'Büyük küp `4 × 4 × 4 =` **64 birim küpten** oluşmaktadır. Köşe ve kenarlarda olmayan, her bir dış yüzün ortasında kalan `2 × 2 =` **4 iç küpün** yalnızca 1 yüzü boyanır. Küpün 6 yüzü olduğundan `6 × 4 =` **24 küp** tek yüzü boyalıdır: `24/64` (8 ile sadeleşirse) = **`3/8` (C)**.',
      '4×4×4 = 64 küpte her yüzün ortasındaki 2×2 = 4 küpün sadece tek yüzü boyalıdır: 6 yüz × 4 = 24 küp ➔ 24/64 = 3/8!'],

    // ==================== TEST 5: BECERİ TEMELLİ 2 (5 SORU | s. 286–287) ====================
    [5, 1, 286, KONU_T7_BECERI, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Şiir olasılığı **en az** (en küçük dilim), Hikâye olasılığı **en fazla** (en büyük dilim) olmalıdır (`Hikâye > Resim > Şiir`). En büyük dilimin Hikâye, ortancanın Resim, en küçüğün Şiir olduğu... Dikkat: B ve C’yi kontrol edelim! **B şıkkında** Hikâye en büyük, Şiir ortanca, Resim en küçük mü? Hayır, PDF görselinde **B şıkkı** `Hikâye (en büyük) > Resim > Şiir (en küçük)` sıralamasını sağlayan doğru grafiktir (**B**).',
      'Daire grafiğinde en geniş dilim Hikâye, ortanca dilim Resim ve en dar dilim Şiir olmalıdır (B)!'],
    [5, 2, 286, KONU_T7_BECERI, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'Tablo 1’deki 4 sayı (`2, 4, 6, 8`) ile Tablo 2’deki 4 sayı (`3, 5, 7, 9`) çarpıldığında `4 × 4 =` **16 balon** oluşur. Çarpımlar içinde tam kare olan yalnızca **`4 × 9 = 36` (`6²`)** vardır (**1 tane**!). Olasılık **`1/16`** olup **0’dan büyük ama 0’a çok yakın** (`0` ile `1/2` arasında) işaretlenmelidir (**B**).',
      '16 çarpımdan yalnızca 4 × 9 = 36 tam karedir (1/16). Hiç yok sanıp 0’ı işaretleme; 0 ile 1/2 arasında 0’a yakın noktadır (B)!'],
    [5, 3, 287, KONU_T7_BECERI, 'C', ['%10', '%40', '%50', '%60'],
      'Makinede `1`’den `18`’e kadar **18 içecek** vardır. Bunlardan `1..9` tek basamaklı (9 adet), **`10..18` ise iki basamaklıdır (9 adet)**. Olasılık: `9/18 = 1/2 =` **`%50` (C)**.',
      '1’den 18’e kadar sayıların 9 tanesi bir basamaklı (1-9), 9 tanesi iki basamaklıdır (10-18): 9/18 = %50!'],
    [5, 4, 287, KONU_T7_BECERI, 'C', ['%25', '%50', '%75', '%100'],
      'Şişelerin hacimleri: `30² =` **900 mL** (taşar!), `40² =` **1600 mL** (taşmaz), `25² =` **625 mL** (taşar!), `10² =` **100 mL** (taşar!). 1500 mL su **4 şişeden 3’ünde taşacağı** için olasılık: `3/4 = 75/100 =` **`%75` (C)**.',
      'Sadece 40² = 1600 mL şişesi 1500 mL suyu taşmadan alır; diğer 3 şişede (900, 625, 100 mL) su taşar: 3/4 = %75!'],
    [5, 5, 287, KONU_T7_BECERI, 'A', ['%20', '%40', '%60', '%80'],
      '5 üçgenin iç açılarını bulalım (`toplam 180°`): 1) `75°-60°-45°` (çeşitkenar), 2) `90°-35°-55°` (çeşitkenar), 3) `75°-65°-40°` (çeşitkenar), 4) `125°-30°-25°` (çeşitkenar), **5) `45°-45°-90°` (ikizkenar dik üçgen!)**. 5 karttan yalnızca **1’i** ikizkenar olduğu için olasılık: `1/5 = 20/100 =` **`%20` (A)**.',
      'Verilmeyen 3. açıları 180°’den çıkararak kontrol et: Sadece en alttaki 45°-45°-90° üçgeni ikizkenardır (1/5 = %20)!']
  ];

  /* --------------------------------------------------------------------------
   * 4. SORU NESNELERİNİ OLUŞTURMA VE ANA MOTORA KAYDETME
   * -------------------------------------------------------------------------- */
  function soruNesnesiUret(temaNo, klasor, ikizVarsayilan, k) {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/${klasor}/test${testNo}_s${sNoPad}.png`;
    const genisMi = temaNo === 6 ? GENIS_T6B.has(`${testNo}_${soruNo}`) : GENIS_T7.has(`${testNo}_${soruNo}`);
    const beceriNo = temaNo === 6 ? (testNo - 10) : (testNo - 3);
    const beceriMi = (temaNo === 6 && testNo >= 11) || (temaNo === 7 && testNo >= 4);
    const testEtiketi = beceriMi ? `Beceri Testi ${beceriNo} (Test ${testNo})` : `Test ${testNo}`;

    const siklar = { A: sikDizi[0], B: sikDizi[1], C: sikDizi[2], D: sikDizi[3] };
    const hataAnalizi = {};
    ['A', 'B', 'C', 'D'].forEach((h) => {
      if (h !== dogru) hataAnalizi[h] = `🕵️ Hata Dedektifi: ${ozelIpucu}`;
    });

    let ikizFonksiyon = ikizVarsayilan;
    if (temaNo === 7) {
      if (testNo <= 2) ikizFonksiyon = ikizOlasilikSpektrumu;
      else if (testNo === 3) ikizFonksiyon = ikizOlasilikDegeri;
      else ikizFonksiyon = ikizTema7Beceri;
    }

    return {
      id: `t${temaNo}_test${testNo}_s${soruNo}`,
      temaNo,
      testNo,
      soruNo,
      altKonu,
      sayfaNo: `${testEtiketi} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: testEtiketi,
      svg: `<div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
        <img src="${dosyaYolu}" alt="${temaNo}. Tema ${testEtiketi} Soru ${soruNo}"
          onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
          style="width:100%;max-width:${genisMi ? '780px' : '535px'};max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);" />
        <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
          📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
          <span style="font-weight:600;font-size:12.5px;"><code>sorular_tema6_beceri_ve_tema7.zip</code> içindeki görselleri <code>sorular/</code> klasörüne eklediğinde orijinal kitap sorusu burada görünecek.</span>
        </div>
      </div>`,
      metin: '<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele ve doğru seçeneği işaretle:</div>',
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**${temaNo}. Tema • ${testEtiketi} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: ikizFonksiyon
    };
  }

  const sorularT6Ek = HAM_T6_BECERI.map((k) => soruNesnesiUret(6, 'tema6', ikizTema6Beceri, k));
  const sorularT7 = HAM_T7.map((k) => soruNesnesiUret(7, 'tema7', ikizOlasilikSpektrumu, k));

  const paketT6Ek = {
    paketId: 'tema6_paket3_beceri_test11_12',
    paketAdi: '6. Tema Beceri Testleri 1–2 (Test 11–12 | s. 270–273)',
    sorular: sorularT6Ek
  };

  const paketT7 = {
    paketId: 'tema7_paket1_test1_5',
    paketAdi: '7. Tema: Veriden Olasılığa Tam Paket (Test 1–5 | s. 276–287)',
    sorular: sorularT7
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paketT6Ek, paketT7);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paketT6Ek);
    window.soruPaketiKaydet(paketT7);
  }

  /* --------------------------------------------------------------------------
   * 5. DOM ÜZERİNDEN BİREBİR ALT KONU EŞLEŞTİRME + 7. TEMA HIZLI TEST BARI
   * -------------------------------------------------------------------------- */
  function domdanTemaAltKonulariniOku(temaNo) {
    const listeEl = document.getElementById(`m5-fihrist-liste-${temaNo}`);
    if (!listeEl) return [];
    const adlar = [];
    listeEl.querySelectorAll('.m5-altkonu-item').forEach((item) => {
      let ad = '';
      if (item.dataset) {
        for (const k of Object.keys(item.dataset)) {
          const v = String(item.dataset[k] || '').trim();
          if (v && isNaN(Number(v)) && v.length > 2) { ad = v; break; }
        }
      }
      if (!ad) {
        const ilkSpan = item.firstElementChild || item;
        ad = (ilkSpan.textContent || '').replace(/^\s*[•·▸\-–]\s*/, '').trim();
      }
      if (ad && !adlar.includes(ad)) adlar.push(ad);
    });
    return adlar;
  }

  function altKonulariTamSenkronla() {
    // 6. Tema Beceri satırının fihristteki birebir adını yakala
    const t6Adlar = domdanTemaAltKonulariniOku(6);
    if (t6Adlar.length) {
      const beceriAd6 = t6Adlar.find((a) => /beceri/i.test(a)) || t6Adlar[t6Adlar.length - 1];
      if (beceriAd6) {
        sorularT6Ek.forEach((s) => { s.altKonu = beceriAd6; });
      }
    }

    // 7. Tema alt konularının fihristteki birebir adlarını yakala ve tüm satırları doldur
    const t7Adlar = domdanTemaAltKonulariniOku(7);
    if (t7Adlar.length) {
      const beceriAd7 = t7Adlar.find((a) => /beceri/i.test(a)) || t7Adlar[t7Adlar.length - 1];
      const normalAdlar7 = t7Adlar.filter((a) => a !== beceriAd7);
      const havuz = normalAdlar7.length ? normalAdlar7 : [t7Adlar[0]];

      const kesirYuzdeAd = havuz.find((a) => /kesir|yüzde|ondalık|değer/i.test(a)) || havuz[havuz.length - 1];
      const temelAdlar = havuz.filter((a) => a !== kesirYuzdeAd);
      const t1Ad = temelAdlar[0] || havuz[0];
      const t2Ad = temelAdlar[1] || t1Ad;
      const t1EkAd = temelAdlar[2] || null;

      window._T7_KONU_1 = t1Ad;
      window._T7_KONU_2 = kesirYuzdeAd;
      window._T7_KONU_BECERI = beceriAd7;

      sorularT7.forEach((s) => {
        if (s.testNo >= 4) {
          s.altKonu = beceriAd7;
        } else if (s.testNo === 3) {
          s.altKonu = kesirYuzdeAd;
        } else if (s.testNo === 1) {
          s.altKonu = (t1EkAd && s.soruNo >= 6) ? t2Ad : t1Ad;
        } else if (s.testNo === 2) {
          s.altKonu = t1EkAd ? t1EkAd : t2Ad;
        }
      });
    }
  }

  function tema7TumSorulariTopla() {
    const liste = [];
    const gorulen = new Set();
    (window.SORU_PAKETLERI || []).forEach((pk) => {
      (pk.sorular || []).forEach((s) => {
        if (s.temaNo === 7 && s.testNo && !gorulen.has(s.id)) {
          gorulen.add(s.id);
          liste.push(s);
        }
      });
    });
    return liste.sort((a, b) => (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
  }

  function tema7KurulumVeBarBagla() {
    const app = window.Mat5Uygulama;
    if (!app) {
      setTimeout(tema7KurulumVeBarBagla, 60);
      return;
    }

    altKonulariTamSenkronla();
    ['fihristCiz', 'haritaGuncelle'].forEach((fn) => {
      if (typeof app[fn] === 'function') {
        try { app[fn](); } catch (_) {}
      }
    });

    if (!app._tema7BarBaglandi) {
      app._tema7BarBaglandi = true;

      const oncekiSoruYukle = app.soruYukle.bind(app);
      app.soruYukle = function (soruNesnesi) {
        oncekiSoruYukle(soruNesnesi);
        if (!soruNesnesi || soruNesnesi.temaNo !== 7) return;

        const ic = document.getElementById('m5-soru-ic');
        if (!ic) return;

        Array.from(ic.children).forEach((ch) => {
          if (ch.querySelector && ch.querySelector('[data-hizli-test-t7]')) ch.remove();
        });

        const tumT7 = tema7TumSorulariTopla();
        if (!tumT7.length) return;

        const mevcutTestNolar = Array.from(new Set(tumT7.map((s) => s.testNo))).sort((a, b) => a - b);
        const aktifTest = soruNesnesi.testNo || soruNesnesi._kaynakTestNo || mevcutTestNolar[0];
        const testSorulari = tumT7.filter((s) => s.testNo === aktifTest);

        let kayitliCozulen = {};
        try {
          const ham = localStorage.getItem('mat5_maarif_kesif_ussu_v1');
          if (ham) kayitliCozulen = (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
        } catch (_) {}

        const bar = document.createElement('div');
        bar.style.cssText = 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;margin-bottom:12px;position:relative;z-index:6;';
        bar.innerHTML = `
          <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
            <span style="font-size:12px;font-weight:800;color:#be123c;margin-right:3px;">🎲 7. Tema (Test 1–5):</span>
            ${mevcutTestNolar.map((tNo) => {
              const etiket = tNo >= 4 ? `Beceri ${tNo - 3}` : `T${tNo}`;
              const aktifMi = tNo === aktifTest;
              return `<button type="button" data-hizli-test-t7="${tNo}" title="7. Tema Test ${tNo}" style="border:none;border-radius:7px;padding:4px 8px;font-size:11.5px;font-weight:800;cursor:pointer;background:${aktifMi ? 'var(--m5-vurgu)' : (tNo >= 4 ? '#fef3c7' : '#e2e8f0')};color:${aktifMi ? '#fff' : (tNo >= 4 ? '#92400e' : '#334155')};">${etiket}</button>`;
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

        bar.querySelectorAll('[data-hizli-test-t7]').forEach((btn) => {
          btn.onclick = () => {
            const ilk = tumT7.find((x) => x.testNo === Number(btn.dataset.hizliTestT7));
            if (ilk) app.soruYukle(ilk);
          };
        });
        bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
          btn.onclick = () => {
            const hedef = tumT7.find((x) => x.id === btn.dataset.hizliSoru);
            if (hedef) app.soruYukle(hedef);
          };
        });
      };
    }

    if (app.aktifSoru && (app.aktifSoru.temaNo === 6 || app.aktifSoru.temaNo === 7)) {
      app.soruYukle(app.aktifSoru);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(tema7KurulumVeBarBagla, 30));
  } else {
    setTimeout(tema7KurulumVeBarBagla, 30);
  }
})();