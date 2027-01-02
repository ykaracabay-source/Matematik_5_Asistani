/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - ÇEKİRDEK MOTOR VE ETKİLEŞİMLİ TAHTA
 * Türkiye Yüzyılı Maarif Modeli (7 Tema) | Çevrimdışı (file:///) Modüler Mimari
 * Dosya: motor_ve_tahta.js
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. MÜFREDAT İSKELETİ (7 TEMA - s. 6–287) VE MİNİ KONU ÖZETLERİ
   * -------------------------------------------------------------------------- */
  const MUFREDAT_TEMALARI = [
    {
      no: 1,
      ikon: '📐',
      baslik: '1. TEMA: Geometrik Şekiller',
      sayfa: 's. 6–73',
      altKonular: [
        'Nokta, Doğru, Doğru Parçası ve Işın',
        'Eş Doğru Parçaları',
        'Çember ve Daire',
        'Bir Doğruya Dikme ve Paralel Çizme',
        'Açı Çeşitleri ve Açı Ölçme',
        'Eş Açı Çizme',
        'İki ve Üç Doğrunun Birbirine Göre Durumları ve Oluşturduğu Açılar',
        'Çokgenler',
        'Üçgenler ve Sınıflandırılması',
        'İki Çemberin Kesişmesiyle Oluşan Üçgenler',
        'Beceri - Bağlam Temelli Test 1–2'
      ],
      miniOzet: {
        baslik: 'Geometrik Gösterimler ve Açılar İpucu',
        icerik: '• **Doğru parçası [AB]:** İki ucu sınırlıdır, uzunluğu ölçülebilir ve |AB| ile gösterilir.\n• **Işın [AB:** Başlangıç noktası (A) kapalıdır, B yönünde sonsuza uzanır.\n• **Doğru:** İki ucu da sonsuza gider.\n• **Açılar:** Dar açı **0° ile 90°** arasında, Dik açı tam **90°**, Geniş açı **90° ile 180°** arasında, Doğru açı tam **180°**, Tam açı ise **360°** ölçüsündedir.'
      }
    },
    {
      no: 2,
      ikon: '🔢',
      baslik: '2. TEMA: Doğal Sayılar ve Dört İşlem',
      sayfa: 's. 74–143',
      altKonular: [
        'Doğal Sayıları Okuma/Yazma',
        'Bölükler, Basamaklar, Basamak Değeri ve Çözümleme',
        'Karşılaştırma ve Sıralama',
        'Toplama ve Çıkarma',
        'Zihinden Toplama/Çıkarma ve Tahmin',
        'Çarpma, Tahmin ve Zihinden Çarpma',
        'Bölme, Tahmin, Zihinden Bölme ve Kalanı Yorumlama',
        'Çarpma ve Bölmede Verilmeyeni Bulma',
        'Doğal Sayı Problemleri',
        'Beceri - Bağlam Temelli Test 1–4'
      ],
      miniOzet: {
        baslik: 'Dört İşlem ve Basamak Disiplini',
        icerik: '• Toplama ve çıkarmada sayıları **sağa dayalı (birler basamağı alt alta)** hizala.\n• Toplamada rakamlar toplamı **10 veya üzeriyse** komşu basamağa **elde** eklemeyi; çıkarmada üstteki rakam küçükse komşudan **1 onluk bozmayı** unutma.\n• İki basamaklı sayıyla çarpmada ikinci ara çarpımı **1 basamak sola kaydırarak** yaz!'
      }
    },
    {
      no: 3,
      ikon: '📏',
      baslik: '3. TEMA: Çevre ve Alan',
      sayfa: 's. 144–167',
      altKonular: [
        'Dikdörtgenin Çevre Uzunluğu',
        'Çevresi Aynı Olan Dikdörtgenler',
        'Dikdörtgenin Alanı',
        'Alanları Aynı Olan Dikdörtgenler',
        'Çevre ve Alan Problemleri',
        'Beceri - Bağlam Temelli Test 1–2'
      ],
      miniOzet: {
        baslik: 'Dikdörtgende Çevre ve Alan Farkı',
        icerik: '• **Çevre (Kenarların Toplamı):** Dikdörtgenin **2 kısa** ve **2 uzun** kenarı vardır. **Çevre = 2 × (Kısa Kenar + Uzun Kenar)**.\n• Çevresi bilinen dikdörtgende çevreyi **2’ye bölersen** 1 kısa + 1 uzun kenar toplamını bulursun!\n• **Alan (İç Bölge):** **Alan = Kısa Kenar × Uzun Kenar** çarpımıyla bulunur.'
      }
    },
    {
      no: 4,
      ikon: '🍕',
      baslik: '4. TEMA: Kesirler, Ondalık ve Yüzde',
      sayfa: 's. 168–211',
      altKonular: [
        'Kesirler ve Birim Kesir',
        'Denk Kesirler',
        'Basit, Bileşik ve Tam Sayılı Kesir',
        'Kesirlerde Sıralama',
        'Kesirlerin Ondalık Gösterimi ve Sayı Doğrusu',
        'Yüzdeler',
        'Kesir, Yüzde ve Ondalık Karşılaştırma',
        'Beceri - Bağlam Temelli Test 1–4'
      ],
      miniOzet: {
        baslik: 'Kesirleri Modelleme ve Denk Kesirler',
        icerik: '• **Payda** bütünün kaç eş parçaya bölündüğünü, **Pay** bu parçalardan kaçının alındığını gösterir.\n• Bir kesrin pay ve paydasını aynı sayıyla çarpmak (**genişletme**) veya bölmek (**sadeleştirme**) kesrin değerini değiştirmez; **denk kesir** üretir.\n• Dikkat: Kesirlerle işlem yaparken **paydalar toplanmaz!**'
      }
    },
    {
      no: 5,
      ikon: '📊',
      baslik: '5. TEMA: İstatistiksel Araştırma ve Grafikler',
      sayfa: 's. 212–237',
      altKonular: [
        'İstatistiksel Araştırma Süreci',
        'Veri Toplama ve Görselleştirme',
        'Nokta Grafiği',
        'Sütun Grafiği',
        'Daire Grafiği',
        'Yanlış Yorumlamaya Yol Açan Grafikler',
        'Verileri Yorumlama',
        'Beceri - Bağlam Temelli Test'
      ],
      miniOzet: {
        baslik: 'Grafik Okuma Püf Noktaları',
        icerik: '• Sütun ve nokta grafiklerinde eksenlerin **sıfırdan başlayıp başlamadığını** ve artış miktarını kontrol et.\n• Daire grafiğinde tam daire **360°** veya **%100** bütünü temsil eder.'
      }
    },
    {
      no: 6,
      ikon: '⚙️',
      baslik: '6. TEMA: Cebirsel Düşünme ve Algoritma',
      sayfa: 's. 238–273',
      altKonular: [
        'Eşitliğin Korunumu',
        'Değişme, Birleşme ve Dağılma Özelliği',
        'Bir Sayının Karesi ve Küpü',
        'İşlem Önceliği',
        'Örüntüler',
        'Algoritma',
        'Beceri - Bağlam Temelli Test 1–2'
      ],
      miniOzet: {
        baslik: 'İşlem Önceliği Sırası',
        icerik: '1. Üslü ifadeler (Bir sayının karesi: a² ve küpü: a³)\n2. Parantez içi işlemler\n3. Çarpma veya Bölme (soldan sağa)\n4. Toplama veya Çıkarma (soldan sağa)'
      }
    },
    {
      no: 7,
      ikon: '🎲',
      baslik: '7. TEMA: Veriden Olasılığa',
      sayfa: 's. 274–287',
      altKonular: [
        'Veriden Olasılığa',
        'Olasılık Değerini Kesir, Yüzde ve Ondalık Gösterimle İfade Etme',
        'Beceri - Bağlam Temelli Test 1–2'
      ],
      miniOzet: {
        baslik: 'Olasılık Değeri',
        icerik: '• İmkânsız olayın olasılığı **0 (%0)**, kesin olayın olasılığı **1 (%100)** değerindedir.\n• Eş olasılıklı durumlarda **Olasılık = İstenen Durum Sayısı ÷ Tüm Durumların Sayısı** ile hesaplanır.'
      }
    }
  ];

  /* --------------------------------------------------------------------------
   * 2. SVG ÜRETİCİ YARDIMCILARI (VEKTÖREL VE GERÇEK ÖLÇÜLÜ ÇİZİMLER)
   * -------------------------------------------------------------------------- */
  function uretAcilarSVG(komAci) {
    // K-O-L doğrusal (180°). Sol ışın OK (180°), Sağ ışın OL (0°).
    // OM ışını sol taraftan komAci derece yukarıda; ON ışını OM'ye dik (90°).
    // Böylece ekrandaki sanal iletki O noktasına konduğunda gerçek açıyı ölçer!
    const cx = 210, cy = 165, r = 135;
    const radM = ((180 - komAci) * Math.PI) / 180;
    const radN = ((90 - komAci) * Math.PI) / 180;

    const mx = (cx + r * Math.cos(radM)).toFixed(1);
    const my = (cy - r * Math.sin(radM)).toFixed(1);
    const nx = (cx + r * Math.cos(radN)).toFixed(1);
    const ny = (cy - r * Math.sin(radN)).toFixed(1);

    // KOM açı yayı
    const yayR = 46;
    const ymx = (cx + yayR * Math.cos(radM)).toFixed(1);
    const ymy = (cy - yayR * Math.sin(radM)).toFixed(1);

    // NOL soru işareti yayı
    const yayR2 = 52;
    const ynx = (cx + yayR2 * Math.cos(radN)).toFixed(1);
    const yny = (cy - yayR2 * Math.sin(radN)).toFixed(1);

    // MON diklik karesi (20px)
    const d = 20;
    const p1x = (cx + d * Math.cos(radM)).toFixed(1);
    const p1y = (cy - d * Math.sin(radM)).toFixed(1);
    const p3x = (cx + d * Math.cos(radN)).toFixed(1);
    const p3y = (cy - d * Math.sin(radN)).toFixed(1);
    const p2x = (cx + d * Math.cos(radM) + d * Math.cos(radN)).toFixed(1);
    const p2y = (cy - d * Math.sin(radM) - d * Math.sin(radN)).toFixed(1);

    const etiketM_R = 74;
    const emx = (cx + etiketM_R * Math.cos(((180 - komAci / 2) * Math.PI) / 180)).toFixed(1);
    const emy = (cy - etiketM_R * Math.sin(((180 - komAci / 2) * Math.PI) / 180)).toFixed(1);

    const etiketN_R = 78;
    const nolAci = 90 - komAci;
    const enx = (cx + etiketN_R * Math.cos(((nolAci / 2) * Math.PI) / 180)).toFixed(1);
    const eny = (cy - etiketN_R * Math.sin(((nolAci / 2) * Math.PI) / 180)).toFixed(1);

    return `
      <svg viewBox="0 0 420 215" class="soru-svg" aria-label="Doğrusal açılar çizimi">
        <defs>
          <marker id="okUcu" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#1e3a8a"/>
          </marker>
        </defs>
        <!-- KOM yay dolgusu -->
        <path d="M ${cx} ${cy} L ${cx - yayR} ${cy} A ${yayR} ${yayR} 0 0 1 ${ymx} ${ymy} Z" fill="rgba(59,130,246,0.16)" stroke="#2563eb" stroke-width="2"/>
        <!-- NOL yay dolgusu -->
        <path d="M ${cx} ${cy} L ${ynx} ${yny} A ${yayR2} ${yayR2} 0 0 1 ${cx + yayR2} ${cy} Z" fill="rgba(245,158,11,0.18)" stroke="#d97706" stroke-width="2" stroke-dasharray="4,3"/>
        <!-- MON Diklik Sembolü -->
        <path d="M ${p1x} ${p1y} L ${p2x} ${p2y} L ${p3x} ${p3y}" fill="none" stroke="#dc2626" stroke-width="2.2"/>
        <circle cx="${((Number(cx) + Number(p2x)) / 2).toFixed(1)}" cy="${((Number(cy) + Number(p2y)) / 2).toFixed(1)}" r="2.3" fill="#dc2626"/>
        <!-- K-O-L Doğrusu -->
        <line x1="${cx - 155}" y1="${cy}" x2="${cx + 155}" y2="${cy}" stroke="#1e3a8a" stroke-width="3" marker-end="url(#okUcu)"/>
        <line x1="${cx}" y1="${cy}" x2="${cx - 155}" y2="${cy}" stroke="#1e3a8a" stroke-width="3" marker-end="url(#okUcu)"/>
        <!-- OM ve ON Işınları -->
        <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#1e3a8a" stroke-width="2.8" marker-end="url(#okUcu)"/>
        <line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="#1e3a8a" stroke-width="2.8" marker-end="url(#okUcu)"/>
        <!-- Noktalar -->
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="#0f172a"/>
        <circle cx="${cx - 125}" cy="${cy}" r="3.5" fill="#0f172a"/>
        <circle cx="${cx + 125}" cy="${cy}" r="3.5" fill="#0f172a"/>
        <!-- Etiketler -->
        <text x="${cx - 132}" y="${cy + 22}" font-weight="800" font-size="15" fill="#0f172a">K</text>
        <text x="${cx - 6}" y="${cy + 23}" font-weight="800" font-size="15" fill="#0f172a">O</text>
        <text x="${cx + 120}" y="${cy + 22}" font-weight="800" font-size="15" fill="#0f172a">L</text>
        <text x="${Number(mx) - 14}" y="${Number(my) - 8}" font-weight="800" font-size="15" fill="#0f172a">M</text>
        <text x="${Number(nx) + 8}" y="${Number(ny) - 6}" font-weight="800" font-size="15" fill="#0f172a">N</text>
        <text x="${emx}" y="${emy}" text-anchor="middle" font-weight="800" font-size="14" fill="#1d4ed8">${komAci}°</text>
        <text x="${enx}" y="${eny}" text-anchor="middle" font-weight="800" font-size="15" fill="#b45309">?</text>
      </svg>`;
  }

  function uretDikdortgenSVG(kisa, uzunGoster, cevreEtiketi) {
    // Ölçekli dikdörtgen çizimi
    const oran = Math.min(240 / Math.max(uzunGoster, 12), 110 / Math.max(kisa, 6));
    const w = Math.max(150, Math.min(270, Math.round(uzunGoster * oran * 1.3)));
    const h = Math.max(76, Math.min(125, Math.round(kisa * oran * 1.3)));
    const x = Math.round((400 - w) / 2);
    const y = Math.round((185 - h) / 2);

    return `
      <svg viewBox="0 0 400 190" class="soru-svg" aria-label="ABCD Dikdörtgeni">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="rgba(16,185,129,0.14)" stroke="#059669" stroke-width="3"/>
        <!-- Köşe diklikleri -->
        <path d="M ${x + 12} ${y} L ${x + 12} ${y + 12} L ${x} ${y + 12}" fill="none" stroke="#059669" stroke-width="1.8"/>
        <path d="M ${x + w - 12} ${y} L ${x + w - 12} ${y + 12} L ${x + w} ${y + 12}" fill="none" stroke="#059669" stroke-width="1.8"/>
        <path d="M ${x + 12} ${y + h} L ${x + 12} ${y + h - 12} L ${x} ${y + h - 12}" fill="none" stroke="#059669" stroke-width="1.8"/>
        <path d="M ${x + w - 12} ${y + h} L ${x + w - 12} ${y + h - 12} L ${x + w} ${y + h - 12}" fill="none" stroke="#059669" stroke-width="1.8"/>
        <!-- Harfler -->
        <text x="${x - 16}" y="${y - 6}" font-weight="800" font-size="14" fill="#064e3b">D</text>
        <text x="${x + w + 6}" y="${y - 6}" font-weight="800" font-size="14" fill="#064e3b">C</text>
        <text x="${x - 16}" y="${y + h + 16}" font-weight="800" font-size="14" fill="#064e3b">A</text>
        <text x="${x + w + 6}" y="${y + h + 16}" font-weight="800" font-size="14" fill="#064e3b">B</text>
        <!-- Ölçüler -->
        <text x="${x - 12}" y="${y + h / 2 + 5}" text-anchor="end" font-weight="800" font-size="15" fill="#dc2626">${kisa} cm</text>
        <text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-weight="700" font-size="14" fill="#065f46">${cevreEtiketi}</text>
        <text x="${x + w / 2}" y="${y + h + 22}" text-anchor="middle" font-weight="700" font-size="13" fill="#475569">Uzun Kenar = ?</text>
      </svg>`;
  }

  function uretKesirModeliSVG(toplamParca, boyaliParca, sutunSayisi) {
    const satirSayisi = Math.ceil(toplamParca / sutunSayisi);
    const hucreW = Math.floor(260 / sutunSayisi);
    const hucreH = Math.min(46, Math.floor(130 / satirSayisi));
    const basX = Math.floor((400 - hucreW * sutunSayisi) / 2);
    const basY = Math.floor((175 - hucreH * satirSayisi) / 2);

    let hucreler = '';
    let sayac = 0;
    for (let r = 0; r < satirSayisi; r++) {
      for (let c = 0; c < sutunSayisi; c++) {
        if (sayac >= toplamParca) break;
        const boyali = sayac < boyaliParca;
        hucreler += `<rect x="${basX + c * hucreW}" y="${basY + r * hucreH}" width="${hucreW}" height="${hucreH}" fill="${boyali ? '#8b5cf6' : '#f8fafc'}" stroke="#4c1d95" stroke-width="2.2"/>`;
        sayac++;
      }
    }
    return `
      <svg viewBox="0 0 400 175" class="soru-svg" aria-label="Eş parçalı kesir modeli">
        ${hucreler}
        <text x="200" y="${basY + satirSayisi * hucreH + 22}" text-anchor="middle" font-size="13" font-weight="700" fill="#4c1d95">
          ${toplamParca} eş parçadan ${boyaliParca} tanesi mor renge boyanmıştır
        </text>
      </svg>`;
  }

  function uretTabloSVG(satirlar) {
    let svgIcerik = `
      <svg viewBox="0 0 410 150" class="soru-svg" aria-label="Veri Tablosu">
        <rect x="25" y="12" width="360" height="126" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="2.2"/>
        <rect x="25" y="12" width="360" height="34" rx="8" fill="#dbeafe"/>
        <text x="125" y="34" text-anchor="middle" font-weight="800" font-size="14" fill="#1e3a8a">Kalemlik / Ürün</text>
        <text x="300" y="34" text-anchor="middle" font-weight="800" font-size="14" fill="#1e3a8a">Adet / Tutar</text>
        <line x1="220" y1="12" x2="220" y2="138" stroke="#93c5fd" stroke-width="1.6"/>`;
    satirlar.forEach((st, idx) => {
      const y = 46 + idx * 30;
      if (idx > 0) {
        svgIcerik += `<line x1="25" y1="${y}" x2="385" y2="${y}" stroke="#e2e8f0" stroke-width="1.4"/>`;
      }
      svgIcerik += `
        <text x="42" y="${y + 20}" font-weight="700" font-size="13.5" fill="#1e293b">${st.ad}</text>
        <text x="300" y="${y + 20}" text-anchor="middle" font-weight="800" font-size="14" fill="#0f766e">${st.deger}</text>`;
    });
    svgIcerik += `</svg>`;
    return svgIcerik;
  }

  /* --------------------------------------------------------------------------
   * 3. ÖRNEK SORU BANKASI (4 TEMA ÖRNEĞİ + İKİZ SORU ŞABLONLARI + HATA DEDEKTİFİ)
   * -------------------------------------------------------------------------- */
  const VARSAYILAN_SORULAR = [
    {
      id: 'ornek_t1_s1',
      temaNo: 1,
      altKonu: 'Açı Çeşitleri ve Açı Ölçme',
      sayfaNo: 'Örnek • s. 34',
      zorluk: 'Kavrama',
      metin: 'Şekilde K, O ve L noktaları aynı doğru üzerindedir (doğrusaldır). [OM ⊥ [ON ve s(KOM) = 48° olduğuna göre, s(NOL) kaç derecedir? (İstersen sağ araç kutusundaki Sanal İletkiyi açıp O noktasına sürükleyerek ölçebilirsin!)',
      svg: uretAcilarSVG(48),
      siklar: {
        A: '32°',
        B: '42°',
        C: '48°',
        D: '132°'
      },
      dogru: 'B',
      hataAnalizi: {
        A: '🕵️ Hata Dedektifi: Sanırım 90° - 48° çıkarırken onluk bozmada 10’luk fark yaptın (42° yerine 32°). Sağ paneldeki Akıllı 4 İşlem kutusuna "90 - 48" yazarak basamak basamak kontrol edelim mi?',
        C: '🕵️ Hata Dedektifi: 48° yan taraftaki KOM açısının ölçüsüdür. İki açı birbirine eş olmak zorunda değil; ortadaki 90° dik açıyı da hesaba katmalısın!',
        D: '🕵️ Hata Dedektifi: 180° - 48° = 132° buldun; harika bir başlangıç! Ama ortadaki 90°’lik dik açıyı (MON açısını) çıkarmayı unuttun.'
      },
      cozumAdimlari: [
        '1. K, O ve L noktaları aynı doğru üzerinde olduğu için **s(KOL) = 180°** (doğru açı) olur.',
        '2. Ortadaki **[OM ⊥ [ON** diklik sembolü **s(MON) = 90°** demektir.',
        '3. Bilinen iki açıyı toplayalım: **48° + 90° = 138°**.',
        '4. Doğru açıdan çıkaralım: **180° - 138° = 42°** bulunur.'
      ],
      ikizUret: function () {
        const adaylar = [34, 36, 44, 52, 56, 62, 65];
        const yeniKom = adaylar[Math.floor(Math.random() * adaylar.length)];
        const cevap = 90 - yeniKom;
        const yanlisOnluk = cevap - 10 > 0 ? cevap - 10 : cevap + 10;
        const yanlisButunler = 180 - yeniKom;

        const secenekDegerleri = [
          { kod: 'dogru', val: `${cevap}°` },
          { kod: 'onluk', val: `${yanlisOnluk}°` },
          { kod: 'ayni', val: `${yeniKom}°` },
          { kod: 'dikUnuttu', val: `${yanlisButunler}°` }
        ];
        // Tekrar eden şık olmasın
        if (yanlisOnluk === yeniKom) secenekDegerleri[1].val = `${cevap + 10}°`;

        const harfler = ['A', 'B', 'C', 'D'];
        const siklar = {};
        const hataAnalizi = {};
        let dogruHarf = 'A';

        secenekDegerleri.sort(() => Math.random() - 0.5).forEach((item, idx) => {
          const h = harfler[idx];
          siklar[h] = item.val;
          if (item.kod === 'dogru') {
            dogruHarf = h;
          } else if (item.kod === 'onluk') {
            hataAnalizi[h] = `🕵️ Hata Dedektifi: Çıkarma işleminde onluk bozarken 1 onluk kaymış görünüyor! Sağdaki 4 İşlem paneline "90 - ${yeniKom}" yazıp kontrol et.`;
          } else if (item.kod === 'ayni') {
            hataAnalizi[h] = `🕵️ Hata Dedektifi: ${yeniKom}° soldaki KOM açısının ölçüsüdür. Sağdaki NOL açısı için 180°’den (${yeniKom}° + 90°)’yi çıkarmalısın.`;
          } else {
            hataAnalizi[h] = `🕵️ Hata Dedektifi: 180° - ${yeniKom}° = ${yanlisButunler}° buldun ama ortadaki 90° dik açıyı çıkarmayı atladın!`;
          }
        });

        return {
          id: 'ikiz_t1_' + Date.now(),
          temaNo: 1,
          altKonu: 'Açı Çeşitleri ve Açı Ölçme',
          sayfaNo: '♾️ İkiz Soru • s. 34',
          zorluk: 'İkiz Pekiştirme',
          metin: `Şekilde K, O ve L noktaları doğrusaldır. [OM ⊥ [ON ve s(KOM) = ${yeniKom}° olduğuna göre, s(NOL) kaç derecedir?`,
          svg: uretAcilarSVG(yeniKom),
          siklar,
          dogru: dogruHarf,
          hataAnalizi,
          cozumAdimlari: [
            '1. Doğru açı ölçüsü **s(KOL) = 180°** ve dik açı **s(MON) = 90°**’dir.',
            `2. Bilinen açıları toplayalım: **${yeniKom}° + 90° = ${yeniKom + 90}°**.`,
            `3. Doğru açıdan çıkaralım: **180° - ${yeniKom + 90}° = ${cevap}°** bulunur.`
          ],
          ikizUret: this.ikizUret
        };
      }
    },
    {
      id: 'ornek_t2_s1',
      temaNo: 2,
      altKonu: 'Doğal Sayı Problemleri',
      sayfaNo: 'Örnek • s. 118',
      zorluk: 'Uygulama',
      metin: 'Bir okul kütüphanesinde 3 450 adet hikâye kitabı vardır. Bilim kitaplarının sayısı hikâye kitaplarından 675 eksik, tüm kitapların hedef sayısı ise 7 000’dir. Hedefe ulaşmak için kütüphaneye kaç kitap daha alınmalıdır? (Sağdaki Akıllı 4 İşlem panelini kullanarak alt alta çözebilirsin!)',
      svg: uretTabloSVG([
        { ad: 'Hikâye Kitapları', deger: '3 450 adet' },
        { ad: 'Bilim Kitapları', deger: 'Hikâyeden 675 eksik' },
        { ad: 'Kütüphane Hedefi', deger: '7 000 adet' }
      ]),
      siklar: {
        A: '775',
        B: '875',
        C: '2 775',
        D: '2 875'
      },
      dogru: 'A',
      hataAnalizi: {
        B: '🕵️ Hata Dedektifi: Yüzler basamağında komşudan alınan onluğu düşmeyi unuttuğun için sonuç 100 fazla (875) çıktı! Sağdaki 4 İşlem kutusunda "3450 - 675" ve "7000 - 6225" işlemlerini dene.',
        C: '🕵️ Hata Dedektifi: 2 775 sayısı sadece bilim kitaplarının sayısıdır! Soruda mevcut tüm kitapları toplayıp 7 000 hedefinden çıkarman isteniyor.',
        D: '🕵️ Hata Dedektifi: Hikâye kitaplarını toplama katmadan yalnızca bir adımı hesaplamış ve yüzlük bozmada kayma yapmış olabilirsin.'
      },
      cozumAdimlari: [
        '1. Önce bilim kitaplarının sayısını bulalım: **3 450 - 675 = 2 775** bilim kitabı.',
        '2. Kütüphanedeki mevcut toplam kitap sayısı: **3 450 + 2 775 = 6 225** kitap.',
        '3. 7 000 kitap hedefine kalan kitap sayısı: **7 000 - 6 225 = 775** kitap alınmalıdır.'
      ],
      ikizUret: function () {
        const hikayeList = [2450, 2850, 3250, 3650];
        const farkList = [475, 575, 685];
        const hikaye = hikayeList[Math.floor(Math.random() * hikayeList.length)];
        const fark = farkList[Math.floor(Math.random() * farkList.length)];
        const bilim = hikaye - fark;
        const toplamMevcut = hikaye + bilim;
        const hedef = Math.ceil((toplamMevcut + 650) / 1000) * 1000;
        const kalan = hedef - toplamMevcut;

        const binlikFormat = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        const secenekler = [
          { kod: 'dogru', val: binlikFormat(kalan) },
          { kod: 'eldeHata', val: binlikFormat(kalan + 100) },
          { kod: 'araSonuc', val: binlikFormat(bilim) },
          { kod: 'toplamYanlis', val: binlikFormat(hedef - (hikaye + hikaye + fark)) }
        ];
        if (hedef - (hikaye + hikaye + fark) <= 0) {
          secenekler[3].val = binlikFormat(kalan + 200);
        }

        const harfler = ['A', 'B', 'C', 'D'];
        const siklar = {};
        const hataAnalizi = {};
        let dogruHarf = 'A';

        secenekler.sort(() => Math.random() - 0.5).forEach((it, i) => {
          const h = harfler[i];
          siklar[h] = it.val;
          if (it.kod === 'dogru') dogruHarf = h;
          else if (it.kod === 'eldeHata') hataAnalizi[h] = '🕵️ Hata Dedektifi: Çıkarma yaparken komşudan alınan yüzlüğü düşmeyi unuttuğun için 100 fark oluştu! Sağdaki 4 İşlem kutusunu açıp basamakları kontrol et.';
          else if (it.kod === 'araSonuc') hataAnalizi[h] = `🕵️ Hata Dedektifi: ${binlikFormat(bilim)} sadece bilim kitaplarının sayısıdır! Hikâye + Bilim kitaplarını toplayıp ${binlikFormat(hedef)} hedefinden çıkarmalısın.`;
          else hataAnalizi[h] = `🕵️ Hata Dedektifi: "Eksik" ifadesi çıkarma demektir; toplama veya basamak kaydırması yapmış olabilirsin.`;
        });

        return {
          id: 'ikiz_t2_' + Date.now(),
          temaNo: 2,
          altKonu: 'Doğal Sayı Problemleri',
          sayfaNo: '♾️ İkiz Soru • s. 118',
          zorluk: 'İkiz Pekiştirme',
          metin: `Bir okul kütüphanesinde ${binlikFormat(hikaye)} adet hikâye kitabı vardır. Bilim kitaplarının sayısı hikâye kitaplarından ${binlikFormat(fark)} eksik, tüm kitapların hedef sayısı ise ${binlikFormat(hedef)}’dir. Hedefe ulaşmak için kaç kitap daha alınmalıdır?`,
          svg: uretTabloSVG([
            { ad: 'Hikâye Kitapları', deger: `${binlikFormat(hikaye)} adet` },
            { ad: 'Bilim Kitapları', deger: `Hikâyeden ${binlikFormat(fark)} eksik` },
            { ad: 'Kütüphane Hedefi', deger: `${binlikFormat(hedef)} adet` }
          ]),
          siklar,
          dogru: dogruHarf,
          hataAnalizi,
          cozumAdimlari: [
            `1. Bilim kitapları: **${binlikFormat(hikaye)} - ${binlikFormat(fark)} = ${binlikFormat(bilim)}** adet.`,
            `2. Mevcut toplam kitap: **${binlikFormat(hikaye)} + ${binlikFormat(bilim)} = ${binlikFormat(toplamMevcut)}** adet.`,
            `3. Hedefe kalan: **${binlikFormat(hedef)} - ${binlikFormat(toplamMevcut)} = ${binlikFormat(kalan)}** kitap alınmalıdır.`
          ],
          ikizUret: this.ikizUret
        };
      }
    },
    {
      id: 'ornek_t3_s1',
      temaNo: 3,
      altKonu: 'Dikdörtgenin Alanı',
      sayfaNo: 'Örnek • s. 154',
      zorluk: 'Analiz',
      metin: 'Yukarıda verilen ABCD dikdörtgeninin kısa kenar uzunluğu 8 cm ve çevre uzunluğu 44 cm’dir. Buna göre ABCD dikdörtgeninin alanı kaç santimetrekaredir (cm²)?',
      svg: uretDikdortgenSVG(8, 14, 'Çevre = 44 cm'),
      siklar: {
        A: '88',
        B: '112',
        C: '224',
        D: '288'
      },
      dogru: 'B',
      hataAnalizi: {
        A: '🕵️ Hata Dedektifi: Yarı çevreyi (22) bulduktan sonra 8’i çıkarmadan doğrudan ya da eksik hesaplamış olabilirsin. Çevrenin yarısı "Kısa + Uzun" kenar toplamıdır!',
        C: '🕵️ Hata Dedektifi: Dikdörtgende 2 kısa ve 2 uzun kenar vardır! 44 - 16 = 28 bulduktan sonra 28’i 2’ye bölmeyi unutup 28 × 8 = 224 çarpmışsın.',
        D: '🕵️ Hata Dedektifi: 44 cm çevreden yalnızca tek bir kısa kenarı (44 - 8 = 36) çıkarıp 36 × 8 = 288 bulmuşsun. Unutma: Dikdörtgenin 4 kenarı vardır!'
      },
      cozumAdimlari: [
        '1. Dikdörtgenin 2 kısa kenarının toplamı: **8 × 2 = 16 cm**.',
        '2. Çevreden kısa kenarları çıkaralım: **44 - 16 = 28 cm** (2 uzun kenar toplamı).',
        '3. Bir uzun kenar: **28 ÷ 2 = 14 cm**.',
        '4. Dikdörtgenin alanı: **Kısa Kenar × Uzun Kenar = 8 × 14 = 112 cm²**.'
      ],
      ikizUret: function () {
        const ciftler = [
          { k: 6, u: 13 },
          { k: 7, u: 15 },
          { k: 9, u: 14 },
          { k: 5, u: 12 },
          { k: 10, u: 16 }
        ];
        const secim = ciftler[Math.floor(Math.random() * ciftler.length)];
        const cevre = 2 * (secim.k + secim.u);
        const alan = secim.k * secim.u;
        const ikiUzun = 2 * secim.u;

        const secenekler = [
          { kod: 'dogru', val: String(alan) },
          { kod: 'ikiyeBolmedi', val: String(ikiUzun * secim.k) },
          { kod: 'tekKisaCikardi', val: String((cevre - secim.k) * secim.k) },
          { kod: 'yariCevreCarpti', val: String((secim.k + secim.u) * secim.k) }
        ];

        const harfler = ['A', 'B', 'C', 'D'];
        const siklar = {};
        const hataAnalizi = {};
        let dogruHarf = 'A';

        secenekler.sort(() => Math.random() - 0.5).forEach((it, idx) => {
          const h = harfler[idx];
          siklar[h] = it.val;
          if (it.kod === 'dogru') dogruHarf = h;
          else if (it.kod === 'ikiyeBolmedi') hataAnalizi[h] = `🕵️ Hata Dedektifi: ${cevre} - ${2 * secim.k} = ${ikiUzun} cm iki uzun kenarın toplamıdır! Tek uzun kenarı bulmak için ${ikiUzun}’i 2’ye bölmelisin.`;
          else if (it.kod === 'tekKisaCikardi') hataAnalizi[h] = `🕵️ Hata Dedektifi: Çevreden sadece bir tane ${secim.k} cm çıkarmışsın. Dikdörtgende karşılıklı iki kısa ve iki uzun kenar bulunur!`;
          else hataAnalizi[h] = `🕵️ Hata Dedektifi: Çevrenin yarısı (${secim.k + secim.u} cm) uzun kenar değil, "Kısa + Uzun" kenar toplamıdır. Önce ${secim.k}’i çıkarmalısın!`;
        });

        return {
          id: 'ikiz_t3_' + Date.now(),
          temaNo: 3,
          altKonu: 'Dikdörtgenin Alanı',
          sayfaNo: '♾️ İkiz Soru • s. 154',
          zorluk: 'İkiz Pekiştirme',
          metin: `Yukarıda verilen ABCD dikdörtgeninin kısa kenar uzunluğu ${secim.k} cm ve çevre uzunluğu ${cevre} cm’dir. Buna göre ABCD dikdörtgeninin alanı kaç cm²’dir?`,
          svg: uretDikdortgenSVG(secim.k, secim.u, `Çevre = ${cevre} cm`),
          siklar,
          dogru: dogruHarf,
          hataAnalizi,
          cozumAdimlari: [
            `1. Çevrenin yarısı (1 kısa + 1 uzun kenar): **${cevre} ÷ 2 = ${secim.k + secim.u} cm**.`,
            `2. Uzun kenar: **${secim.k + secim.u} - ${secim.k} = ${secim.u} cm**.`,
            `3. Alan: **${secim.k} × ${secim.u} = ${alan} cm²** bulunur.`
          ],
          ikizUret: this.ikizUret
        };
      }
    },
    {
      id: 'ornek_t4_s1',
      temaNo: 4,
      altKonu: 'Denk Kesirler',
      sayfaNo: 'Örnek • s. 176',
      zorluk: 'Kavrama',
      metin: 'Eş parçalara ayrılmış yukarıdaki modelde mor boyalı bölgeyi gösteren kesir, paydası 24 olan bir kesre denktir. Buna göre bu denk kesrin payı kaçtır? (İstersen sağdaki Canlı Kesir Çubuğunu açarak deneyebilirsin!)',
      svg: uretKesirModeliSVG(8, 5, 4),
      siklar: {
        A: '9',
        B: '15',
        C: '19',
        D: '21'
      },
      dogru: 'B',
      hataAnalizi: {
        A: '🕵️ Hata Dedektifi: Boyasız 3 parçayı (3/8) sayıp 3 ile genişleterek 9/24 bulmuşsun! Soru boyasız değil, MOR BOYALI bölgeyi soruyor.',
        C: '🕵️ Hata Dedektifi: Payda 8’den 24’e çıkarken "+16 eklenmiş" sanıp paya da 5 + 16 = 21 veya toplama uyguladın. Denk kesirlerde toplama değil, ÇARPMA (genişletme) yapılır!',
        D: '🕵️ Hata Dedektifi: Paydaya +16 eklendiğini düşünüp 5 + 16 = 21 bulmuşsun. Unutma: Denk kesirler pay ve paydaya sayı eklenerek değil, aynı sayıyla ÇARPILARAK bulunur!'
      },
      cozumAdimlari: [
        '1. Modelde toplam **8 eş parça** var ve **5 tanesi mor boyalı** olduğu için kesrimiz **5/8**’dir.',
        '2. Paydanın **24** olması için 8’i **3 ile çarpmalıyız** (8 × 3 = 24).',
        '3. Kesrin değerinin değişmemesi için payı da **3 ile genişletiriz**: **5 × 3 = 15**.',
        '4. Denk kesir **15/24** olur; yani payı **15**’tir.'
      ],
      ikizUret: function () {
        const sablonlar = [
          { payda: 6, pay: 5, sutun: 3, kat: 4 },
          { payda: 10, pay: 7, sutun: 5, kat: 3 },
          { payda: 8, pay: 3, sutun: 4, kat: 4 },
          { payda: 5, pay: 4, sutun: 5, kat: 5 }
        ];
        const s = sablonlar[Math.floor(Math.random() * sablonlar.length)];
        const hedefPayda = s.payda * s.kat;
        const dogruPay = s.pay * s.kat;
        const boyasizPay = (s.payda - s.pay) * s.kat;
        const toplamaYanilgisi = s.pay + (hedefPayda - s.payda);
        const birEksikKat = s.pay * (s.kat - 1);

        const secenekler = [
          { kod: 'dogru', val: String(dogruPay) },
          { kod: 'boyasiz', val: String(boyasizPay === dogruPay ? boyasizPay + 2 : boyasizPay) },
          { kod: 'toplama', val: String(toplamaYanilgisi) },
          { kod: 'katHata', val: String(birEksikKat === boyasizPay ? dogruPay + s.pay : birEksikKat) }
        ];

        const harfler = ['A', 'B', 'C', 'D'];
        const siklar = {};
        const hataAnalizi = {};
        let dogruHarf = 'A';

        secenekler.sort(() => Math.random() - 0.5).forEach((it, idx) => {
          const h = harfler[idx];
          siklar[h] = it.val;
          if (it.kod === 'dogru') dogruHarf = h;
          else if (it.kod === 'boyasiz') hataAnalizi[h] = `🕵️ Hata Dedektifi: Boyalı parçalar (${s.pay}) yerine boyasız parçaları (${s.payda - s.pay}) genişletmişsin!`;
          else if (it.kod === 'toplama') hataAnalizi[h] = `🕵️ Hata Dedektifi: Payda ${s.payda}’den ${hedefPayda}’e çıkarken toplama değil **×${s.kat} çarpma (genişletme)** yapılır! Payı da ${s.kat} ile çarpmalısın.`;
          else hataAnalizi[h] = `🕵️ Hata Dedektifi: Genişletme kat sayısını 1 eksik veya fazla çarptın. ${hedefPayda} ÷ ${s.payda} = ${s.kat} kat genişletmelisin.`;
        });

        return {
          id: 'ikiz_t4_' + Date.now(),
          temaNo: 4,
          altKonu: 'Denk Kesirler',
          sayfaNo: '♾️ İkiz Soru • s. 176',
          zorluk: 'İkiz Pekiştirme',
          metin: `Eş parçalara ayrılmış yukarıdaki modelde mor boyalı bölgeyi gösteren kesir, paydası ${hedefPayda} olan bir kesre denktir. Buna göre bu denk kesrin payı kaçtır?`,
          svg: uretKesirModeliSVG(s.payda, s.pay, s.sutun),
          siklar,
          dogru: dogruHarf,
          hataAnalizi,
          cozumAdimlari: [
            `1. Modelde **${s.payda} eş parçadan ${s.pay}’i** boyalıdır: Kesrimiz **${s.pay}/${s.payda}**.`,
            `2. Paydayı ${hedefPayda} yapmak için **${s.kat} ile genişletiriz** (${s.payda} × ${s.kat} = ${hedefPayda}).`,
            `3. Payı da ${s.kat} ile çarpalım: **${s.pay} × ${s.kat} = ${dogruPay}** bulunur.`
          ],
          ikizUret: this.ikizUret
        };
      }
    }
  ];

  /* --------------------------------------------------------------------------
   * 4. "🤖 ŞİMDİ ÖĞRETMEN SENSİN!" (MATBOT'UN HATASINI BUL MODU VERİLERİ)
   * -------------------------------------------------------------------------- */
  const MATBOT_GOREVLERI = [
    {
      id: 'matbot_t1_1',
      temaNo: 1,
      baslik: '1. Tema • Görev 1: Işın Sembolünde Başlangıç Noktası Dedektifliği',
      temaEtiket: '1. TEMA • Nokta, Doğru, Doğru Parçası ve Işın',
      soruAciklama: 'MatBot, **L noktasından başlayıp K yönünde sonsuza uzanan** ışını sembolle **[KL** olarak yazdı! Hatalı adımı bulup MatBot’a doğrusunu öğretir misin?',
      svg: `<svg viewBox="0 0 380 95" class="soru-svg"><defs><marker id="mbOk1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#1d4ed8"/></marker></defs><line x1="295" y1="45" x2="75" y2="45" stroke="#1d4ed8" stroke-width="3.2" marker-end="url(#mbOk1)"/><circle cx="125" cy="45" r="4.5" fill="#0f172a"/><circle cx="295" cy="45" r="5" fill="#dc2626"/><text x="125" y="74" text-anchor="middle" font-weight="800" font-size="16">K</text><text x="295" y="74" text-anchor="middle" font-weight="800" font-size="16">L</text></svg>`,
      adimlar: [
        { no: 1, metin: '1. Adım: Şeklin bir ucu kapalı (sabit), diğer ucu okla sonsuza uzandığı için bu şeklin bir "ışın" olduğunu belirledim.', hataliMi: false, ipucu: 'Doğru! Tek ucu sınırlı, diğer ucu sınırsız uzayan geometrik şekil ışındır.' },
        { no: 2, metin: '2. Adım: Soldan sağa okuma alışkanlığıyla önce soldaki K harfini yazdım ve başına kapalı parantez koyup [KL dedim.', hataliMi: true, duzeltmeSorusu: 'Tam isabet Öğretmenim! Işın sembolü yazılırken altın kural nedir?', duzeltmeSecenekleri: [
          { metin: 'Kapalı parantez "[" her zaman BAŞLANGIÇ noktasına konur! Başlangıç L olduğu için ışın [LK (veya KL]) şeklinde gösterilmelidir.', dogru: true },
          { metin: 'Her iki tarafa da köşeli parantez koyup [KL] yazmalıydı.', dogru: false },
          { metin: 'Hiç parantez kullanmadan sadece KL yazmalıydı.', dogru: false }
        ] },
        { no: 3, metin: '3. Adım: Ok ucu K tarafında olduğu için K yönünün sonsuza gittiğini kontrol ettim.', hataliMi: false, ipucu: 'K yönünün sonsuza gittiği doğru; hata sembolü yazarken K’yi başlangıç gibi kapatmasında!' }
      ]
    },
    {
      id: 'matbot_t1_2',
      temaNo: 1,
      baslik: '1. Tema • Görev 2: Doğrusal Açıda Gizli Dik Açıyı Unutma',
      temaEtiket: '1. TEMA • Açı Çeşitleri ve Doğruların Oluşturduğu Açılar',
      soruAciklama: 'Şekilde K, O, L noktaları doğrusaldır, **[OM ⊥ [ON** ve **s(KOM) = 52°** verilmiştir. MatBot **s(NOL)** açısını **128°** buldu! Hangi adımda hata yaptı?',
      svg: uretAcilarSVG(52),
      adimlar: [
        { no: 1, metin: '1. Adım: K, O ve L noktaları aynı doğru üzerinde olduğu için doğru açının tamamına 180° dedim.', hataliMi: false, ipucu: 'Doğru açının ölçüsü 180°’dir; bu adım hatasız!' },
        { no: 2, metin: '2. Adım: Verilen 52°’yi doğrudan 180°’den çıkardım: 180° − 52° = 128° olarak s(NOL) açısını buldum.', hataliMi: true, duzeltmeSorusu: 'Harika yakaladın! MatBot ortadaki hangi bilgiyi gözden kaçırdı?', duzeltmeSecenekleri: [
          { metin: 'Ortadaki diklik sembolü s(MON) = 90° demektir! 52° + 90° = 142° toplamını 180°’den çıkarıp 38° bulmalıydı.', dogru: true },
          { metin: '180° yerine 360° tam açıdan 52° çıkarmalıydı.', dogru: false },
          { metin: '52° ile 90°’yi birbirinden çıkarıp 38° yerine 52° almalıydı.', dogru: false }
        ] },
        { no: 3, metin: '3. Adım: 180 − 52 çıkarma işlemini basamak basamak kontrol ettim (128).', hataliMi: false, ipucu: 'Çıkarma işleminin aritmetiği doğru ama 90°’lik dik açıyı hiç hesaba katmadığı için önceki adım hatalı!' }
      ]
    },
    {
      id: 'matbot_1',
      temaNo: 2,
      baslik: '2. Tema • Görev 3: Çarpmada Basamak Kaydırma Dedektifliği',
      temaEtiket: '2. TEMA • Doğal Sayılarla Çarpma',
      soruAciklama: 'MatBot tahtada **143 × 24** işlemini alt alta çözdü ve sonucu **858** buldu! Ama bir adımda kural hatası yaptı. Hatalı olan adımı tıklayıp MatBot’a doğru kuralı öğretir misin?',
      svg: '',
      adimlar: [
        {
          no: 1,
          metin: '1. Adım: 143 sayısını 24’ün birler basamağındaki 4 ile çarptım: 143 × 4 = 572 yazdım.',
          hataliMi: false,
          ipucu: 'Bu adım tamamen doğru! 4×3=12 (elde 1), 4×4+1=17 (elde 1), 4×1+1=5 → 572.'
        },
        {
          no: 2,
          metin: '2. Adım: 143 sayısını onlar basamağındaki 2 ile çarptım: 143 × 2 = 286 buldum.',
          hataliMi: false,
          ipucu: 'Çarpımın rakamları (286) doğru hesaplanmış! Peki alt satıra yazarken nereye hizalamış, bir sonraki adıma dikkatli bak!'
        },
        {
          no: 3,
          metin: '3. Adım: 286 sayısını hiç sola kaydırmadan 572’nin tam altına (6 birler basamağına gelecek şekilde) hizaladım.',
          hataliMi: true,
          duzeltmeSorusu: 'Harika yakaladın Öğretmenim! Peki MatBot 3. adımda ne yapmalıydı?',
          duzeltmeSecenekleri: [
            { metin: '2 onlar basamağında olduğu için 286’yı 1 basamak SOLA kaydırıp (2 860 değerinde) toplamalıydı; doğru sonuç 3 432 olur!', dogru: true },
            { metin: '286 sayısını 1 basamak SAĞA kaydırmalıydı.', dogru: false },
            { metin: '572 ile 286’yı toplamak yerine birbirinden çıkarmalıydı.', dogru: false }
          ]
        },
        {
          no: 4,
          metin: '4. Adım: Alt alta yazdığım sayıları topladım: 572 + 286 = 858 buldum.',
          hataliMi: false,
          ipucu: '572 + 286 toplaması kendi içinde doğru ama bir önceki adımdaki hizalama hatası yüzünden sonuç yanlış çıktı! Hatanın başladığı 3. adımı incele.'
        }
      ]
    },
    {
      id: 'matbot_t2_2',
      temaNo: 2,
      baslik: '2. Tema • Görev 4: Bölmede "Ara Sıfır" Kuralı Hatası',
      temaEtiket: '2. TEMA • Doğal Sayılarla Bölme',
      soruAciklama: 'MatBot **836 ÷ 4** bölme işlemini yaparken bölümü **29** buldu! Oysa `29 × 4 = 116` eder! MatBot hangi adımda hata yaptı?',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: En soldaki 8’in içinde 4’ü aradım: 2 kere var dedim (2 × 4 = 8, kalan 0) ve bölüme 2 yazdım.', hataliMi: false, ipucu: 'İlk basamak bölmesi (8 ÷ 4 = 2, kalan 0) tamamen doğru!' },
        { no: 2, metin: '2. Adım: Yukarıdan 3 rakamını indirdim; 3’ün içinde 4 olmadığı için bölüme hiçbir şey yazmadan hemen 6’yı da yanına indirdim ve 36 ÷ 4 = 9 yazıp bölümü 29 buldum.', hataliMi: true, duzeltmeSorusu: 'Süper yakaladın! Bölmede yukarıdan indirilen rakamda bölen yoksa kural nedir?', duzeltmeSecenekleri: [
          { metin: 'Yukarıdan indirilen 3’ün içinde 4 yoksa ikinci rakamı (6’yı) indirmeden önce bölüme mutlaka "0" yazılır! Doğru bölüm 209 olmalıdır.', dogru: true },
          { metin: 'Bölümün en sonuna iki tane sıfır ekleyip 2900 yazmalıydı.', dogru: false },
          { metin: '836 sayısını sağdan sola doğru bölmeliydi.', dogru: false }
        ] },
        { no: 3, metin: '3. Adım: 36 − 36 = 0 kalanını bulup bölmeyi tamamladım.', hataliMi: false, ipucu: '36 ÷ 4 = 9 işlemi doğru; asıl hata bir önceki adımda bölüme ara sıfırı koymayı unutmasında!' }
      ]
    },
    {
      id: 'matbot_2',
      temaNo: 3,
      baslik: '3. Tema • Görev 5: Dikdörtgende Çevreden Alana Geçiş Hatası',
      temaEtiket: '3. TEMA • Dikdörtgenin Çevresi ve Alanı',
      soruAciklama: 'MatBot, **kısa kenarı 6 cm** ve **çevresi 36 cm** olan dikdörtgenin alanını bulmaya çalışırken bir adımda hata yaptı. Hatalı adımı bulup düzeltir misin?',
      svg: uretDikdortgenSVG(6, 12, 'Çevre = 36 cm'),
      adimlar: [
        {
          no: 1,
          metin: '1. Adım: Dikdörtgenin alanı için Kısa Kenar × Uzun Kenar çarpımını kullanmam gerektiğini yazdım.',
          hataliMi: false,
          ipucu: 'Alan formülü (Kısa Kenar × Uzun Kenar) kesinlikle doğru! Diğer adımlara bakalım.'
        },
        {
          no: 2,
          metin: '2. Adım: Uzun kenarı bulmak için 36 cm çevreden 6 cm kısa kenarı çıkardım: 36 - 6 = 30 cm uzun kenar dedim.',
          hataliMi: true,
          duzeltmeSorusu: 'Süper dikkat! MatBot 2. adımda hangi kuralı unuttu?',
          duzeltmeSecenekleri: [
            { metin: 'Dikdörtgende 2 kısa ve 2 uzun kenar vardır! 36 - 12 = 24 cm (iki uzun kenar), 24 ÷ 2 = 12 cm uzun kenar ve Alan = 6 × 12 = 72 cm² olur!', dogru: true },
            { metin: 'Çevreyi doğrudan kısa kenarla çarpmalıydı (36 × 6 = 216 cm²).', dogru: false },
            { metin: '36’yı 4’e bölüp bir kenarı 9 cm almalıydı.', dogru: false }
          ]
        },
        {
          no: 3,
          metin: '3. Adım: Alanı bulmak için bulduğum kenarları çarptım: 6 × 30 = 180 cm² dedim.',
          hataliMi: false,
          ipucu: 'MatBot burada kendi bulduğu sayıları çarpmış; asıl kavram yanılgısı uzun kenarı bulduğu bir önceki adımda!'
        }
      ]
    },
    {
      id: 'matbot_t3_2',
      temaNo: 3,
      baslik: '3. Tema • Görev 6: Köşeden Kare Kesilince Çevre Değişir mi?',
      temaEtiket: '3. TEMA • Çevre ve Alan Problemleri',
      soruAciklama: 'Kenarları **10 cm ve 8 cm** olan dikdörtgen kartonun **bir köşesinden** kenarı **3 cm** olan kare kesilip atılıyor. MatBot kalan şeklin hem alanının hem çevresinin azaldığını söyledi! Hangi adımda yanıldı?',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: Başlangıçta kartonun alanı 10 × 8 = 80 cm², çevresi 2 × (10 + 8) = 36 cm’dir.', hataliMi: false, ipucu: 'Başlangıçtaki alan (80 cm²) ve çevre (36 cm) hesapları tamamen doğru!' },
        { no: 2, metin: '2. Adım: Köşeden 3×3 = 9 cm²’lik kare kesildiği için yeni alan 80 − 9 = 71 cm² olur (alan azalır).', hataliMi: false, ipucu: 'Kesilip atılan parça yüzeyi küçülttüğü için alanın 71 cm²’ye düştüğü doğru!' },
        { no: 3, metin: '3. Adım: Köşeden 3 cm’lik kare gittiği için çevresi de karenin çevresi kadar (12 cm) azalır ve 36 − 12 = 24 cm olur dedim.', hataliMi: true, duzeltmeSorusu: 'Müthişsin Öğretmenim! Dikdörtgenin köşesinden kare kesildiğinde çevreye ne olur?', duzeltmeSecenekleri: [
          { metin: 'Köşeden eksilen iki adet 3 cm’lik kenarın yerine içerde yeni iki adet 3 cm’lik kenar oluşur; bu yüzden ÇEVRE DEĞİŞMEZ, yine 36 cm kalır!', dogru: true },
          { metin: 'Çevre 12 cm azalmak yerine 12 cm artıp 48 cm olur.', dogru: false },
          { metin: 'Alan da çevre de hiç değişmez.', dogru: false }
        ] }
      ]
    },
    {
      id: 'matbot_t4_1',
      temaNo: 4,
      baslik: '4. Tema • Görev 7: Denk Kesirde Toplama Yanılgısı',
      temaEtiket: '4. TEMA • Denk Kesirler',
      soruAciklama: 'MatBot **5/8** kesrine denk ve paydası **24** olan kesri bulurken sonucu **21/24** buldu! Hangi adımda kural hatası yaptı?',
      svg: uretKesirModeliSVG(8, 5, 4),
      adimlar: [
        { no: 1, metin: '1. Adım: Modelde 8 eş parçadan 5’i boyalı olduğu için kesri 5/8 olarak yazdım.', hataliMi: false, ipucu: '5/8 kesri modelle birebir uyumlu, bu adım doğru!' },
        { no: 2, metin: '2. Adım: Payda 8’den 24’e çıkarken "8 + 16 = 24" yani +16 eklendiğini gördüm; ben de paya +16 ekleyip 5 + 16 = 21/24 dedim.', hataliMi: true, duzeltmeSorusu: 'Tam isabet! Denk kesir elde etmenin doğru kuralı nedir?', duzeltmeSecenekleri: [
          { metin: 'Denk kesirlerde pay ve paydaya sayı EKLENMEZ; aynı sayıyla ÇARPILIR (genişletilir)! 8 × 3 = 24 olduğu için 5 × 3 = 15/24 olmalıdır.', dogru: true },
          { metin: 'Paya 16 eklemek yerine paydan 3 çıkarmalıydı.', dogru: false },
          { metin: 'Sadece paydayı 24 yapıp payı 5 olarak bırakmalıydı (5/24).', dogru: false }
        ] }
      ]
    },
    {
      id: 'matbot_t4_2',
      temaNo: 4,
      baslik: '4. Tema • Görev 8: Ondalık Gösterim Sıralama Tuzakları',
      temaEtiket: '4. TEMA • Kesir, Ondalık ve Yüzde Karşılaştırma',
      soruAciklama: 'MatBot **0,4** ile **0,38** ondalık sayılarını karşılaştırırken **"0,38 > 0,4"** yazdı! MatBot’un yanılgısı hangi adımda?',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: Önce her iki sayının virgülden önceki tam kısımlarına baktım; ikisi de 0 tam olduğu için eşit dedim.', hataliMi: false, ipucu: 'Önce tam kısımları karşılaştırmak tamamen doğru bir strateji!' },
        { no: 2, metin: '2. Adım: Virgülden sonraki sayılara baktım; birinde 38 diğerinde 4 yazdığı ve 38 > 4 olduğu için 0,38 > 0,4 dedim.', hataliMi: true, duzeltmeSorusu: 'Harika yakaladın! Virgülden sonraki basamak sayıları farklıyken nasıl karşılaştırılır?', duzeltmeSecenekleri: [
          { metin: 'Ondalık kısmın sağına sıfır eklenerek basamaklar eşitlenir: 0,4 = 0,40 (%40) olduğu için 0,40 > 0,38 (yani 0,4 > 0,38) olur!', dogru: true },
          { metin: 'Basamak sayısı fazla olan ondalık sayı her zaman daha büyüktür.', dogru: false },
          { metin: '0,4 sayısı %4’e, 0,38 sayısı %38’e eşittir.', dogru: false }
        ] }
      ]
    },
    {
      id: 'matbot_t5_1',
      temaNo: 5,
      baslik: '5. Tema • Görev 9: Grafik ve Tabloda Ölçek Uyarısını Unutma',
      temaEtiket: '5. TEMA • Nokta Grafiği ve Veri Görselleştirme',
      soruAciklama: 'Altında **"(Her nokta 40 kitabı göstermektedir)"** yazan bir nokta grafiğinde Masal sütununda **6 nokta**, Roman sütununda **9 nokta** vardır. MatBot toplam kitap sayısını **15** buldu!',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: Masal sütunundaki 6 nokta ile Roman sütunundaki 9 noktayı sayıp toplam 15 nokta olduğunu buldum.', hataliMi: false, ipucu: '6 + 9 = 15 toplam nokta sayısı olarak doğru sayılmış!' },
        { no: 2, metin: '2. Adım: Nokta sayısı 15 olduğu için kütüphanede toplam 15 kitap vardır dedim.', hataliMi: true, duzeltmeSorusu: 'Süper dikkat! MatBot grafikteki hangi kritik bilgiyi atladı?', duzeltmeSecenekleri: [
          { metin: 'Ölçek bilgisini! Her nokta 40 kitabı temsil ettiği için 15 × 40 = 600 kitap vardır demeliydi.', dogru: true },
          { metin: '9’dan 6’yı çıkarıp 3 kitap vardır demeliydi.', dogru: false },
          { metin: '40’ı 15’e bölmeliydi.', dogru: false }
        ] }
      ]
    },
    {
      id: 'matbot_t5_2',
      temaNo: 5,
      baslik: '5. Tema • Görev 10: Sıfırdan Başlamayan Yanıltıcı Grafik',
      temaEtiket: '5. TEMA • Yanlış Yorumlamaya Yol Açan Grafikler',
      soruAciklama: 'Sayı ekseni **0 yerine 100’den başlayan** bir sütun grafiğinde A şirketinin satışı **120**, B şirketinin satışı **140** gösteriliyor. MatBot sütun boylarına bakıp **"B’nin satışı A’nın 2 katıdır"** dedi!',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: Grafikte A sütununun 120 hizasında, B sütununun 140 hizasında olduğunu okudum.', hataliMi: false, ipucu: 'Eksen üzerindeki 120 ve 140 değerlerini doğru okumuş!' },
        { no: 2, metin: '2. Adım: Eksen 100’den başladığı için A sütununun çizim boyu 20 birim, B’nin çizim boyu 40 birim görünüyordu; boyu 2 kat olduğu için B’nin satışı A’nın 2 katıdır dedim.', hataliMi: true, duzeltmeSorusu: 'Harikasın Öğretmenim! Yanıltıcı grafiklerde tuzağa düşmemek için ne yapılmalı?', duzeltmeSecenekleri: [
          { metin: 'Eksen 0’dan başlamadığında sütun boyları yanıltıcıdır! Gerçek değerlere bakılmalıdır: 140 sayısı 120’nin iki katı (240) değil, sadece 20 fazlasıdır.', dogru: true },
          { metin: 'Her zaman eksendeki sayılara değil, sütunun cetvelle ölçülen boyuna bakılmalıdır.', dogru: false },
          { metin: '120 ile 140 toplanıp 260 ikiye bölünmelidir.', dogru: false }
        ] }
      ]
    },
    {
      id: 'matbot_t6_1',
      temaNo: 6,
      baslik: '6. Tema • Görev 11: Bir Sayının Küpünde "Taban × Üs" Yanılgısı',
      temaEtiket: '6. TEMA • Bir Sayının Karesi ve Küpü',
      soruAciklama: 'MatBot **4³ + 5²** işlemini çözerken sonucu **22** buldu! Hangi adımda üslü sayı kuralını karıştırdı?',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: İşlem önceliğine göre toplamadan önce üslü ifadelerin değerini hesaplamam gerektiğini belirledim.', hataliMi: false, ipucu: 'Önce üslü ifadelerin hesaplanması kuralı tamamen doğru!' },
        { no: 2, metin: '2. Adım: 4³ = 4 × 3 = 12 ve 5² = 5 × 2 = 10 olarak hesaplayıp 12 + 10 = 22 buldum.', hataliMi: true, duzeltmeSorusu: 'Tam isabet! Bir sayının karesi ve küpü gerçekte nasıl hesaplanır?', duzeltmeSecenekleri: [
          { metin: 'Taban ile üs çarpılmaz; taban üs sayısı kadar YAN YANA ÇARPILIR! 4³ = 4×4×4 = 64 ve 5² = 5×5 = 25 olduğundan sonuç 64 + 25 = 89 olur.', dogru: true },
          { metin: '4³ = 3×3×3×3 = 81 ve 5² = 2×2×2×2×2 = 32 olmalıydı.', dogru: false },
          { metin: 'Önce 4 ile 5 toplanıp 9⁵ hesaplanmalıydı.', dogru: false }
        ] }
      ]
    },
    {
      id: 'matbot_t6_2',
      temaNo: 6,
      baslik: '6. Tema • Görev 12: İşlem Önceliği Sırası Dedektifliği',
      temaEtiket: '6. TEMA • İşlem Önceliği',
      soruAciklama: 'MatBot **30 − 6 × 4 + 8** işlemini çözerken sonucu **104** buldu! Hangi adımda işlem önceliği sırasını bozdu?',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: İşlemde parantez ve üslü ifade olmadığını kontrol ettim.', hataliMi: false, ipucu: 'Doğru, bu ifadede üs veya parantez bulunmuyor.' },
        { no: 2, metin: '2. Adım: En soldan başlayıp önce 30 − 6 = 24 çıkardım, sonra 24 × 4 = 96 çarpıp 8 ekleyerek 104 buldum.', hataliMi: true, duzeltmeSorusu: 'Süper yakaladın! Parantez yoksa çıkarma mı önce yapılır, çarpma mı?', duzeltmeSecenekleri: [
          { metin: 'Çarpma işlemi toplama ve çıkarmadan ÖNCE yapılır! Önce 6 × 4 = 24 bulunur, sonra soldan sağa 30 − 24 + 8 = 14 hesaplanır.', dogru: true },
          { metin: 'Önce 4 + 8 = 12 toplanıp 6 ile çarpılmalıydı.', dogru: false },
          { metin: 'İşlemler her zaman sağdan sola doğru yapılmalıdır.', dogru: false }
        ] }
      ]
    },
    {
      id: 'matbot_t7_1',
      temaNo: 7,
      baslik: '7. Tema • Görev 13: İmkânsız Olay ile Az Olasılıklı Olay Farkı',
      temaEtiket: '7. TEMA • Veriden Olasılığa',
      soruAciklama: 'İçinde **8 Kırmızı, 5 Mavi ve 2 Sarı** özdeş top bulunan kutudan rastgele bir top çekiliyor. MatBot **"Siyah top çekilmesi az olasılıklı bir olaydır"** dedi!',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: Kutuda toplam 8 + 5 + 2 = 15 top olduğunu ve en fazla kırmızı top bulunduğunu belirledim.', hataliMi: false, ipucu: 'Toplam 15 top olduğu ve kırmızının en fazla olasılıklı olduğu doğru!' },
        { no: 2, metin: '2. Adım: Kutuda hiç siyah top olmadığı için siyah gelme şansı çok düşüktür; bu yüzden "az olasılıklı olay" dedim.', hataliMi: true, duzeltmeSorusu: 'Harika dikkat! Kutuda hiç bulunmayan bir rengin çekilme olasılığı nedir?', duzeltmeSecenekleri: [
          { metin: 'Kutuda 0 siyah top olduğu için siyah çekilmesi az olasılıklı değil, İMKÂNSIZ OLAYDIR ve olasılık değeri 0 (%0)’dır! (Az olasılıklı olan 2 adetlik Sarı toptur.)', dogru: true },
          { metin: 'Siyah top gelmesi eşit olasılıklı (%50) bir olaydır.', dogru: false },
          { metin: 'Siyah top gelme olasılığı 1/15’tir.', dogru: false }
        ] }
      ]
    },
    {
      id: 'matbot_t7_2',
      temaNo: 7,
      baslik: '7. Tema • Görev 14: Olasılık Kesrini Yüzdeye Çevirme Hatası',
      temaEtiket: '7. TEMA • Olasılık Değerini Kesir, Yüzde ve Ondalıkla İfade Etme',
      soruAciklama: '**20 eş bölmeli** bir çarkın **7 bölmesi yeşil** boyalıdır. MatBot çark çevrildiğinde yeşil gelme olasılığını **%7** buldu! Hangi adımda hata yaptı?',
      svg: '',
      adimlar: [
        { no: 1, metin: '1. Adım: İstenen durum sayısı 7, tüm eş durumların sayısı 20 olduğu için olasılık kesrini 7/20 yazdım.', hataliMi: false, ipucu: 'Olasılık = İstenen / Tüm Durumlar = 7/20 kesri kesinlikle doğru!' },
        { no: 2, metin: '2. Adım: Kesrin payında 7 yazdığı için önüne doğrudan yüzde sembolü koyup %7’dir dedim.', hataliMi: true, duzeltmeSorusu: 'Müthiş yakaladın Öğretmenim! Bir kesri yüzde (%) olarak yazmak için ne gerekir?', duzeltmeSecenekleri: [
          { metin: 'Yüzde sembolü için paydanın 100 olması şarttır! 7/20 kesrini 5 ile genişletip 35/100 = %35 bulmalıydı.', dogru: true },
          { metin: '20 ile 7’yi toplayıp %27 yazmalıydı.', dogru: false },
          { metin: 'Paydaya 80 ekleyip 7/100 = %7 bırakmalıydı.', dogru: false }
        ] }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
   * 5. WEB AUDIO API SES MOTORU (HARİCİ DOSYA GEREKTİRMEZ)
   * -------------------------------------------------------------------------- */
  const SesMotoru = {
    ctx: null,
    sessiz: false,
    baslat() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new Ctx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    },
    notaCal(frekans, sure, gecikme = 0, tip = 'triangle', sesSeviyesi = 0.14) {
      if (this.sessiz) return;
      try {
        this.baslat();
        if (!this.ctx) return;
        const t0 = this.ctx.currentTime + gecikme;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = tip;
        osc.frequency.setValueAtTime(frekans, t0);
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.exponentialRampToValueAtTime(sesSeviyesi, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + sure);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t0);
        osc.stop(t0 + sure + 0.02);
      } catch (_) {}
    },
    dogruSesi() {
      this.notaCal(523.25, 0.13, 0, 'triangle', 0.16);
      this.notaCal(659.25, 0.13, 0.11, 'triangle', 0.16);
      this.notaCal(783.99, 0.16, 0.22, 'triangle', 0.18);
      this.notaCal(1046.5, 0.32, 0.34, 'sine', 0.2);
    },
    yanlisSesi() {
      this.notaCal(330, 0.18, 0, 'sine', 0.12);
      this.notaCal(277.18, 0.26, 0.16, 'sine', 0.12);
    },
    kutucukTikSesi(dogruMu) {
      if (dogruMu) this.notaCal(880, 0.08, 0, 'sine', 0.09);
      else this.notaCal(240, 0.12, 0, 'sine', 0.08);
    }
  };

  /* --------------------------------------------------------------------------
   * 6. UYGULAMA DURUMU (STATE) VE LOCALSTORAGE + JSON YEDEK SİSTEMİ
   * -------------------------------------------------------------------------- */
  const KAYIT_ANAHTARI = 'mat5_maarif_kesif_ussu_v1';

  const Durum = {
    ogrenciAdi: 'Şampiyon',
    gorselTema: 'uzay', // 'uzay' | 'futbol' | 'bilim'
    sessiz: false,
    seri: 0,
    enYuksekSeri: 0,
    cozulenSoruIdleri: {},
    temaIstatistik: {
      1: { dogru: 0, yanlis: 0 },
      2: { dogru: 0, yanlis: 0 },
      3: { dogru: 0, yanlis: 0 },
      4: { dogru: 0, yanlis: 0 },
      5: { dogru: 0, yanlis: 0 },
      6: { dogru: 0, yanlis: 0 },
      7: { dogru: 0, yanlis: 0 }
    },
    altKonuTakip: {}, // { 'Açı Çeşitleri ve Açı Ölçme': { ustUsteYanlis: 0, toplamYanlis: 0, toplamDogru: 0 } }
    rozetler: [],
    matbotCozulen: {}
  };

  function durumYukle() {
    try {
      const ham = localStorage.getItem(KAYIT_ANAHTARI);
      if (!ham) return;
      const veri = JSON.parse(ham);
      if (veri && typeof veri === 'object') {
        Object.assign(Durum, veri);
        for (let t = 1; t <= 7; t++) {
          if (!Durum.temaIstatistik[t]) Durum.temaIstatistik[t] = { dogru: 0, yanlis: 0 };
        }
        SesMotoru.sessiz = Boolean(Durum.sessiz);
      }
    } catch (_) {}
  }

  function htmlKacis(metin) {
    return String(metin ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function durumKaydet() {
    try {
      localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(Durum));
    } catch (_) {}
  }

  function rozetKontrolEt() {
    const toplamDogru = Object.values(Durum.temaIstatistik).reduce((t, x) => t + x.dogru, 0);
    const yeniRozetler = [];
    const ekle = (id, ad) => {
      if (!Durum.rozetler.includes(id)) {
        Durum.rozetler.push(id);
        yeniRozetler.push(ad);
      }
    };
    if (toplamDogru >= 1) ekle('ilk_adim', '🌟 İlk Keşif');
    if (Durum.seri >= 3) ekle('seri_3', '🔥 3’lü Süper Seri');
    if (Durum.seri >= 5) ekle('seri_5', '🚀 5’li Roket Serisi');
    if (toplamDogru >= 10) ekle('on_soru', '🏅 10 Doğru Ustası');
    if (toplamDogru >= 50) ekle('elli_soru', '🏆 50 Doğru Şampiyonu');
    if (Object.keys(Durum.matbotCozulen).length >= 1) ekle('matbot_hocasi', '🤖 MatBot Öğretmeni');
    if (Object.keys(Durum.matbotCozulen).length >= 7) ekle('matbot_ustasi', '🎓 Başöğretmen (7+ MatBot)');
    durumKaydet();
    return yeniRozetler;
  }

  /* --------------------------------------------------------------------------
   * 7. DIŞ SORU PAKETİ KAYIT MOTORU (tema1_paket1.js vb. OTOMATİK BAĞLANTI)
   * -------------------------------------------------------------------------- */
  const TumSorular = [...VARSAYILAN_SORULAR];

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.soruPaketiKaydet = function (paket) {
    if (!paket || !Array.isArray(paket.sorular)) return;
    // Gerçek kitap paketi yüklendiğinde o temanın başlangıç örnek sorusunu listeden çıkar
    const gelenTemalar = new Set(paket.sorular.map((s) => s.temaNo));
    for (let i = TumSorular.length - 1; i >= 0; i--) {
      if (String(TumSorular[i].id).startsWith('ornek_t') && gelenTemalar.has(TumSorular[i].temaNo)) {
        TumSorular.splice(i, 1);
      }
    }
    paket.sorular.forEach((s) => {
      if (!TumSorular.some((mevcut) => mevcut.id === s.id)) {
        TumSorular.push(s);
      }
    });
    if (Uygulama.hazir) {
      Uygulama.fihristCiz();
      Uygulama.haritaGuncelle();
    }
  };

  /* --------------------------------------------------------------------------
   * 8. GÖRSEL ARAYÜZ STİL ZIRHI (ÖNCEKİ STİL.CSS İLE ÇAKIŞMAYI ÖNLER)
   * -------------------------------------------------------------------------- */
  function stilZirhiYukle() {
    if (document.getElementById('mat5-cekirdek-stil')) return;
    const st = document.createElement('style');
    st.id = 'mat5-cekirdek-stil';
    st.textContent = `
      :root, [data-mat5-tema="uzay"] {
        --m5-bg: #f0f4ff;
        --m5-panel: #ffffff;
        --m5-ust: linear-gradient(135deg, #1e1b4b 0%, #312e81 55%, #4338ca 100%);
        --m5-vurgu: #4f46e5;
        --m5-vurgu-acik: #eef2ff;
        --m5-ikincil: #0ea5e9;
        --m5-metin: #0f172a;
        --m5-soluk: #475569;
        --m5-kenar: #cbd5e1;
      }
      [data-mat5-tema="futbol"] {
        --m5-bg: #ecfdf5;
        --m5-panel: #ffffff;
        --m5-ust: linear-gradient(135deg, #064e3b 0%, #047857 55%, #10b981 100%);
        --m5-vurgu: #059669;
        --m5-vurgu-acik: #d1fae5;
        --m5-ikincil: #f59e0b;
        --m5-metin: #064e3b;
        --m5-soluk: #334155;
        --m5-kenar: #a7f3d0;
      }
      [data-mat5-tema="bilim"] {
        --m5-bg: #ecfeff;
        --m5-panel: #ffffff;
        --m5-ust: linear-gradient(135deg, #0f172a 0%, #0e7490 55%, #06b6d4 100%);
        --m5-vurgu: #0284c7;
        --m5-vurgu-acik: #e0f2fe;
        --m5-ikincil: #8b5cf6;
        --m5-metin: #0f172a;
        --m5-soluk: #475569;
        --m5-kenar: #bae6fd;
      }
      * { box-sizing: border-box; }
      #mat5-kok {
        position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 9000;
        display: flex; flex-direction: column;
        background: var(--m5-bg); color: var(--m5-metin);
        font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
        overflow: hidden;
      }
      .m5-ustbar {
        background: var(--m5-ust); color: #fff;
        padding: 8px 14px; display: flex; align-items: center; justify-content: space-between;
        gap: 10px; flex-wrap: wrap; box-shadow: 0 3px 12px rgba(0,0,0,0.16); z-index: 20;
      }
      .m5-marka { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 16px; }
      .m5-profil-kutu {
        display: flex; align-items: center; gap: 6px;
        background: rgba(255,255,255,0.16); padding: 4px 10px; border-radius: 999px;
      }
      .m5-profil-kutu input {
        background: transparent; border: none; border-bottom: 1.5px dashed rgba(255,255,255,0.7);
        color: #fff; font-weight: 800; width: 110px; font-size: 14px; outline: none;
      }
      .m5-ust-grup { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .m5-rozet-hap {
        background: rgba(255,255,255,0.18); padding: 5px 11px; border-radius: 999px;
        font-weight: 700; font-size: 13px; display: inline-flex; align-items: center; gap: 5px;
      }
      .m5-btn {
        border: none; border-radius: 10px; padding: 7px 12px; font-weight: 700; font-size: 13px;
        cursor: pointer; transition: transform 0.12s, box-shadow 0.12s, background 0.15s;
        display: inline-flex; align-items: center; gap: 5px;
      }
      .m5-btn:active { transform: scale(0.97); }
      .m5-btn-cam { background: rgba(255,255,255,0.18); color: #fff; border: 1px solid rgba(255,255,255,0.28); }
      .m5-btn-cam:hover, .m5-btn-cam.aktif { background: #fff; color: #1e1b4b; }
      .m5-btn-ana { background: var(--m5-vurgu); color: #fff; }
      .m5-btn-ana:hover { filter: brightness(1.08); }
      .m5-btn-ikincil { background: var(--m5-vurgu-acik); color: var(--m5-vurgu); border: 1.5px solid var(--m5-kenar); }
      .m5-btn-altin { background: #f59e0b; color: #fff; }

      /* ANA ÇİFT PANEL + SOL FİHRİST */
      .m5-govde {
        flex: 1; display: flex; overflow: hidden; position: relative;
      }
      .m5-fihrist {
        width: 265px; min-width: 240px; background: var(--m5-panel);
        border-right: 1.5px solid var(--m5-kenar);
        display: flex; flex-direction: column; overflow-y: auto; padding: 10px; gap: 8px;
        transition: margin-left 0.22s ease;
      }
      .m5-fihrist.kapali { margin-left: -265px; }
      .m5-tema-kart {
        border: 1.5px solid var(--m5-kenar); border-radius: 12px; overflow: hidden; background: #fff;
      }
      .m5-tema-baslik {
        width: 100%; text-align: left; background: var(--m5-vurgu-acik); border: none;
        padding: 9px 11px; font-weight: 800; font-size: 13px; color: var(--m5-metin);
        cursor: pointer; display: flex; justify-content: space-between; align-items: center;
      }
      .m5-altkonu-liste { padding: 6px 8px; display: none; flex-direction: column; gap: 4px; background: #fff; }
      .m5-altkonu-liste.acik { display: flex; }
      .m5-altkonu-item {
        font-size: 12px; padding: 5px 8px; border-radius: 7px; cursor: pointer;
        color: var(--m5-soluk); display: flex; justify-content: space-between; align-items: center;
      }
      .m5-altkonu-item:hover, .m5-altkonu-item.aktif { background: var(--m5-vurgu-acik); color: var(--m5-vurgu); font-weight: 700; }

      /* SOL ANA SAHNE */
      .m5-sol-sahne {
        flex: 1; display: flex; flex-direction: column; overflow: hidden; min-width: 320px;
      }
      .m5-sahne-sekmeler {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 8px 14px; background: rgba(255,255,255,0.85); border-bottom: 1.5px solid var(--m5-kenar);
        flex-wrap: wrap;
      }
      .m5-sahne-icerik {
        flex: 1; overflow-y: auto; padding: 16px; position: relative;
      }

      /* SORU KARTI VE ÜST ŞEFFAF ÇİZİM KATMANI */
      .m5-soru-sarmal {
        position: relative; background: #fff; border-radius: 18px;
        border: 2px solid var(--m5-kenar); padding: 20px;
        box-shadow: 0 6px 20px rgba(15,23,42,0.06); max-width: 840px; margin: 0 auto;
      }
      #m5-soru-ust-canvas {
        position: absolute; inset: 0; width: 100%; height: 100%;
        border-radius: 16px; z-index: 12; pointer-events: none; touch-action: none;
      }
      #m5-soru-ust-canvas.cizim-aktif {
        pointer-events: auto; cursor: crosshair;
        box-shadow: inset 0 0 0 3px #f59e0b;
      }
      .soru-svg {
        width: 100%; max-width: 430px; height: auto; display: block; margin: 10px auto 14px;
        background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; padding: 6px;
      }
      .m5-soru-metin { font-size: 17px; line-height: 1.58; font-weight: 600; color: #0f172a; margin-bottom: 16px; }
      .m5-siklar-grid {
        display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; margin-bottom: 14px;
      }
      .m5-sik-btn {
        display: flex; align-items: center; gap: 11px; padding: 12px 15px;
        border-radius: 14px; border: 2px solid #cbd5e1; background: #f8fafc;
        font-size: 16px; font-weight: 700; color: #0f172a; cursor: pointer; text-align: left;
        transition: all 0.15s; position: relative; z-index: 5;
      }
      .m5-sik-btn:hover { border-color: var(--m5-vurgu); background: var(--m5-vurgu-acik); }
      .m5-sik-harf {
        width: 32px; height: 32px; border-radius: 50%; background: var(--m5-vurgu); color: #fff;
        display: inline-flex; align-items: center; justify-content: center; font-weight: 800; flex-shrink: 0;
      }
      .m5-sik-btn.dogru { background: #dcfce7; border-color: #16a34a; color: #14532d; }
      .m5-sik-btn.dogru .m5-sik-harf { background: #16a34a; }
      .m5-sik-btn.yanlis { background: #ffe4e6; border-color: #e11d48; color: #881337; }
      .m5-sik-btn.yanlis .m5-sik-harf { background: #e11d48; }

      .m5-bildirim-kutu {
        border-radius: 14px; padding: 13px 16px; margin-top: 12px; font-size: 15px; line-height: 1.5; font-weight: 600;
      }
      .m5-bildirim-dogru { background: #dcfce7; border: 2px solid #22c55e; color: #14532d; }
      .m5-bildirim-yanlis { background: #fff1f2; border: 2px solid #fb7185; color: #881337; }
      .m5-cozum-kutu {
        background: #eff6ff; border: 2px solid #93c5fd; border-radius: 14px;
        padding: 14px 16px; margin-top: 12px; color: #1e3a8a; line-height: 1.6;
      }
      .m5-miniozet-kutu {
        background: #fefce8; border: 2.5px solid #facc15; border-radius: 14px;
        padding: 14px 16px; margin-top: 12px; color: #713f12; line-height: 1.6;
      }

      /* SAĞ AÇILIR AKILLI ÇALIŞMA VE ARAÇ PANELİ */
      .m5-sag-panel {
        width: 430px; min-width: 360px; max-width: 48vw; background: var(--m5-panel);
        border-left: 2px solid var(--m5-kenar); display: flex; flex-direction: column;
        transition: margin-right 0.22s ease;
      }
      .m5-sag-panel.kapali { margin-right: -435px; }
      .m5-sag-sekmeler {
        display: flex; gap: 4px; padding: 8px; background: var(--m5-vurgu-acik);
        border-bottom: 1.5px solid var(--m5-kenar);
      }
      .m5-sag-sekme {
        flex: 1; padding: 8px 6px; border: none; border-radius: 9px; font-weight: 800;
        font-size: 12.5px; cursor: pointer; background: transparent; color: var(--m5-soluk);
      }
      .m5-sag-sekme.aktif { background: var(--m5-vurgu); color: #fff; }
      .m5-sag-icerik { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 10px; }

      /* AKILLI ALT ALTA 4 İŞLEM KUTUCUK MOTORU */
      .m5-islem-giris-satir { display: flex; gap: 6px; }
      .m5-islem-input {
        flex: 1; padding: 10px 12px; font-size: 17px; font-weight: 800;
        border: 2px solid var(--m5-vurgu); border-radius: 10px; outline: none; letter-spacing: 1px;
      }
      .m5-defter-kagit {
        background-color: #ffffff;
        background-image: linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px);
        background-size: 28px 28px;
        border: 2px solid #cbd5e1; border-radius: 14px; padding: 18px 14px;
        overflow-x: auto; min-height: 270px; display: flex; flex-direction: column; align-items: center; justify-content: center;
      }
      .m5-basamak-tablo { border-collapse: separate; border-spacing: 4px; font-family: 'Courier New', monospace; }
      .m5-basamak-etiket { font-size: 10px; font-weight: 800; color: #64748b; text-align: center; }
      .m5-rakam-hucre {
        width: 36px; height: 38px; text-align: center; font-size: 22px; font-weight: 800; color: #0f172a;
        position: relative;
      }
      .m5-rakam-hucre.m5-bozma-tiklanabilir { cursor: pointer; border-radius: 7px; transition: background 0.12s; }
      .m5-rakam-hucre.m5-bozma-tiklanabilir:hover { background: #fef3c7; }
      .m5-rakam-hucre.m5-uzeri-cizili { color: #94a3b8; }
      .m5-rakam-hucre.m5-uzeri-cizili::after {
        content: ""; position: absolute; left: 4px; right: 4px; top: 50%;
        height: 3px; background: #ef4444; transform: rotate(-28deg); border-radius: 2px;
      }
      .m5-elde-kutu {
        width: 34px; height: 26px; text-align: center; font-size: 13px; font-weight: 800;
        border: 1.5px dashed #94a3b8; border-radius: 6px; background: #fffbeb; color: #b45309; outline: none;
      }
      .m5-elde-kutu:focus { border-color: #f59e0b; background: #fef3c7; }
      .m5-sonuc-kutu {
        width: 36px; height: 40px; text-align: center; font-size: 21px; font-weight: 800;
        border: 2px solid #64748b; border-radius: 8px; background: #fff; color: #0f172a; outline: none;
        transition: background 0.12s, border-color 0.12s, transform 0.1s;
      }
      .m5-sonuc-kutu:focus { border-color: var(--m5-vurgu); box-shadow: 0 0 0 3px rgba(79,70,229,0.22); transform: scale(1.05); }
      .m5-sonuc-kutu.dogru-kutu { background: #dcfce7; border-color: #16a34a; color: #15803d; }
      .m5-sonuc-kutu.yanlis-kutu { background: #ffe4e6; border-color: #fb7185; color: #be123c; }
      .m5-cizgi-satir td { border-bottom: 3px solid #0f172a; height: 4px; padding: 0; }

      /* TÜRK OKUL BÖLME MERDİVENİ (BÖLÜNEN | BÖLEN) */
      .m5-bolme-sarmal {
        display: inline-grid; grid-template-columns: auto auto; align-items: start;
        font-family: 'Courier New', monospace; background: rgba(255,255,255,0.9); padding: 12px; border-radius: 12px;
      }
      .m5-bolme-sol { padding-right: 12px; border-right: 3px solid #0f172a; }
      .m5-bolme-sag { padding-left: 12px; display: flex; flex-direction: column; }
      .m5-bolen-ust { border-bottom: 3px solid #0f172a; padding-bottom: 8px; margin-bottom: 8px; font-size: 23px; font-weight: 800; letter-spacing: 4px; }

      /* SAĞ KARALAMA TAHTASI */
      .m5-karalama-kutu {
        position: relative; flex: 1; min-height: 330px; border: 2px solid #cbd5e1; border-radius: 14px; overflow: hidden; background: #fff;
      }
      .m5-karalama-kutu.kareli {
        background-image: linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px);
        background-size: 24px 24px;
      }
      #m5-sag-canvas { width: 100%; height: 100%; display: block; touch-action: none; cursor: crosshair; }

      /* SANAL İLETKİ (SÜRÜKLENEBİLİR VE DÖNDÜRÜLEBİLİR ŞEFFAF AÇIÖLÇER) */
      #m5-sanal-iletki {
        position: fixed; left: 220px; top: 150px; width: 320px; height: 185px;
        z-index: 9500; display: none; user-select: none; touch-action: none; cursor: grab;
        filter: drop-shadow(0 8px 18px rgba(15,23,42,0.22));
      }
      #m5-sanal-iletki.acik { display: block; }
      .m5-iletki-kontrol {
        position: absolute; bottom: -36px; left: 50%; transform: translateX(-50%);
        background: #0f172a; color: #fff; padding: 4px 10px; border-radius: 999px;
        display: flex; align-items: center; gap: 6px; font-size: 12px; white-space: nowrap;
      }

      /* KEŞİF HARİTASI VE MATBOT */
      .m5-harita-grid {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; max-width: 920px; margin: 0 auto;
      }
      .m5-harita-kart {
        background: #fff; border: 2px solid var(--m5-kenar); border-radius: 16px; padding: 16px;
        display: flex; flex-direction: column; gap: 8px; box-shadow: 0 4px 14px rgba(0,0,0,0.04);
      }
      .m5-ilerleme-cubuk { height: 10px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
      .m5-ilerleme-ic { height: 100%; background: linear-gradient(90deg, var(--m5-vurgu), var(--m5-ikincil)); }
      .m5-matbot-adim {
        padding: 12px 14px; border: 2px solid #cbd5e1; border-radius: 12px; background: #f8fafc;
        cursor: pointer; font-weight: 700; margin-bottom: 8px; transition: all 0.14s;
      }
      .m5-matbot-adim:hover { border-color: var(--m5-vurgu); background: var(--m5-vurgu-acik); }
      .m5-matbot-adim.bulundu { border-color: #f59e0b; background: #fef3c7; color: #78350f; }
      .m5-matbot-adim.temiz { border-color: #94a3b8; opacity: 0.75; }

      /* KONFETİ VE MODAL */
      .m5-modal-arka {
        position: fixed; inset: 0; background: rgba(15,23,42,0.58); z-index: 9800;
        display: none; align-items: center; justify-content: center; padding: 16px;
      }
      .m5-modal-arka.acik { display: flex; }
      .m5-modal-kutu {
        background: #fff; border-radius: 18px; max-width: 720px; width: 100%; max-height: 86vh;
        overflow-y: auto; padding: 22px; box-shadow: 0 20px 50px rgba(0,0,0,0.3);
      }
      .m5-konfeti {
        position: fixed; pointer-events: none; z-index: 9999; font-size: 22px;
        animation: m5KonfetiUcus 1.25s ease-out forwards;
      }
      @keyframes m5KonfetiUcus {
        0% { transform: translate(0, 0) scale(0.6) rotate(0deg); opacity: 1; }
        100% { transform: translate(var(--dx), var(--dy)) scale(1.25) rotate(340deg); opacity: 0; }
      }
      @media (max-width: 960px) {
        .m5-fihrist { position: absolute; left: 0; top: 0; bottom: 0; z-index: 30; box-shadow: 6px 0 20px rgba(0,0,0,0.15); }
        .m5-sag-panel { position: absolute; right: 0; top: 0; bottom: 0; z-index: 30; max-width: 92vw; box-shadow: -6px 0 20px rgba(0,0,0,0.15); }
        .m5-siklar-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(st);
  }

  /* --------------------------------------------------------------------------
   * 9. ÇİFT KATMANLI ÇİZİM TAHTASI MOTORU (SOL ŞEFFAF KATMAN + SAĞ DEFTER)
   * -------------------------------------------------------------------------- */
  function cizimMotoruOlustur(canvasEl) {
    const ctx = canvasEl.getContext('2d');
    const gecmis = [];
    const ayar = { renk: '#ef4444', kalinlik: 3, mod: 'kalem' }; // 'kalem' | 'fosforlu' | 'silgi'
    let ciziyor = false;

    function boyutEsitle() {
      const rect = canvasEl.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = window.devicePixelRatio || 1;
      const hedefW = Math.round(rect.width * dpr);
      const hedefH = Math.round(rect.height * dpr);
      if (canvasEl.width === hedefW && canvasEl.height === hedefH) return;

      let yedek = null;
      if (canvasEl.width > 0 && canvasEl.height > 0) {
        yedek = document.createElement('canvas');
        yedek.width = canvasEl.width;
        yedek.height = canvasEl.height;
        yedek.getContext('2d').drawImage(canvasEl, 0, 0);
      }
      canvasEl.width = hedefW;
      canvasEl.height = hedefH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (yedek) {
        ctx.drawImage(yedek, 0, 0, yedek.width / dpr, yedek.height / dpr);
      }
    }

    function goruntuKaydet() {
      if (canvasEl.width === 0 || canvasEl.height === 0) return;
      if (gecmis.length >= 18) gecmis.shift();
      gecmis.push(canvasEl.toDataURL());
    }

    function konumAl(e) {
      const r = canvasEl.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    canvasEl.addEventListener('pointerdown', (e) => {
      boyutEsitle();
      goruntuKaydet();
      ciziyor = true;
      canvasEl.setPointerCapture(e.pointerId);
      const p = konumAl(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });

    canvasEl.addEventListener('pointermove', (e) => {
      if (!ciziyor) return;
      const p = konumAl(e);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (ayar.mod === 'silgi') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = 22;
        ctx.globalAlpha = 1;
      } else if (ayar.mod === 'fosforlu') {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = ayar.renk;
        ctx.lineWidth = 16;
        ctx.globalAlpha = 0.22;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = ayar.renk;
        ctx.lineWidth = ayar.kalinlik;
        ctx.globalAlpha = 1;
      }
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });

    const bitir = () => {
      ciziyor = false;
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };
    canvasEl.addEventListener('pointerup', bitir);
    canvasEl.addEventListener('pointercancel', bitir);

    return {
      ayar,
      boyutEsitle,
      temizle() {
        goruntuKaydet();
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
        ctx.restore();
      },
      geriAl() {
        if (!gecmis.length) return;
        const sonUrl = gecmis.pop();
        const img = new Image();
        img.onload = () => {
          const dpr = window.devicePixelRatio || 1;
          ctx.save();
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
          ctx.drawImage(img, 0, 0);
          ctx.restore();
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        img.src = sonUrl;
      }
    };
  }

  /* --------------------------------------------------------------------------
   * 10. AKILLI ALT ALTA 4 İŞLEM KUTUCUK MOTORU
   *     (ÇOKLU TOPLAMA + PARANTEZ VE İŞLEM ÖNCELİĞİ GRUPLAMA + SAĞDAN SOLA AKIŞ)
   * -------------------------------------------------------------------------- */
  function akilliIslemPlanla(hamIfade) {
    let s = String(hamIfade || '').trim();
    if (!s) return { hata: 'bos' };

    // Köşeli/süslü parantezleri normal paranteze, üs ve işlem sembollerini standart hale getir
    s = s
      .replace(/[\[\{]/g, '(')
      .replace(/[\]\}]/g, ')')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/[−–—]/g, '-')
      .replace(/[×xX·]/g, '*')
      .replace(/[÷:]/g, '/')
      .replace(/,/g, '');

    // Binlik ayırıcı noktaları temizle (örn: 34.578 -> 34578), çarpma noktasını (12 . 5 veya (4+3).5) * yap
    s = s.replace(/\b(\d{1,3})(?:\.(\d{3}))+\b/g, (eslesme) => eslesme.replace(/\./g, ''));
    s = s.replace(/\./g, '*');

    // Rakamlar arasındaki binlik boşluklarını birleştir ("3 450 + 675" -> "3450+675")
    s = s.replace(/(\d)\s+(?=\d)/g, '$1');
    s = s.replace(/\s+/g, '');

    // Parantez dengesi kontrolü
    let pSayac = 0;
    for (const ch of s) {
      if (ch === '(') pSayac++;
      else if (ch === ')') {
        pSayac--;
        if (pSayac < 0) return { hata: 'Fazladan kapatma parantezi ")" yazılmış. Parantezleri kontrol et.' };
      }
    }
    if (pSayac > 0) {
      return { hata: `Açılan ${pSayac} adet parantez kapatılmamış. İfadenin sonuna ")" eklemelisin.` };
    }

    // Tokenlara ayır
    const tokenlar = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\d/.test(ch)) {
        let numStr = '';
        while (i < s.length && /\d/.test(s[i])) numStr += s[i++];
        if (numStr.length > 12) {
          return { hata: 'En fazla 12 basamaklı doğal sayılarla işlem yapabilirsin.' };
        }
        const deger = Number(numStr);
        if (tokenlar.length && tokenlar[tokenlar.length - 1].tip === 'RP') {
          tokenlar.push({ tip: 'OP', op: '*' });
        }
        tokenlar.push({ tip: 'VAL', deger, gosterim: numStr, adimId: null });
      } else if (ch === '(') {
        const son = tokenlar[tokenlar.length - 1];
        if (son && (son.tip === 'VAL' || son.tip === 'RP')) {
          tokenlar.push({ tip: 'OP', op: '*' });
        }
        tokenlar.push({ tip: 'LP' });
        i++;
      } else if (ch === ')') {
        tokenlar.push({ tip: 'RP' });
        i++;
      } else if ('+-*/^'.includes(ch)) {
        tokenlar.push({ tip: 'OP', op: ch });
        i++;
      } else {
        return { hata: `Tanınmayan karakter: "${htmlKacis(ch)}". Rakam, parantez ve + - × ÷ kullanabilirsin.` };
      }
    }

    if (!tokenlar.length) return { hata: 'bos' };

    const adimlar = [];
    const opSembol = { '+': '+', '-': '−', '*': '×', '/': '÷', '^': '^' };

    function usAdimiOlustur(sol, sag, baglamEtiketi) {
      if (sag.deger > 10) {
        return { hata: `Üs (${sag.deger}) çok büyük; 5. sınıf için bir sayının karesi (²) veya küpü (³) kullanılır.` };
      }
      const sonuc = Math.pow(sol.deger, sag.deger);
      if (!Number.isSafeInteger(sonuc) || sonuc > 999999999999) {
        return { hata: 'Üslü ifadenin sonucu çok büyük çıktı.' };
      }
      const adimNo = adimlar.length + 1;
      const usGosterim = sag.deger === 2
        ? `${sol.gosterim}²`
        : (sag.deger === 3 ? `${sol.gosterim}³` : `${sol.gosterim}^${sag.deger}`);
      adimlar.push({
        no: adimNo,
        op: sag.deger === 2 ? '*' : '^',
        usKuvvet: sag.deger,
        sayilar: sag.deger === 2 ? [sol.deger, sol.deger] : [sol.deger, sag.deger],
        kaynakAdimlar: sag.deger === 2 ? [sol.adimId, sol.adimId] : [sol.adimId, sag.adimId],
        sonuc,
        kalan: 0,
        neden: baglamEtiketi ? `${baglamEtiketi} • Üslü İfade` : '1. Öncelik: Üslü İfade',
        ozelNot: sag.deger === 2 ? `🟦 Üslü İfade: ${sol.deger}² = ${sol.deger} × ${sol.deger}` : ''
      });
      return {
        token: { tip: 'VAL', deger: sonuc, gosterim: usGosterim, adimId: adimNo }
      };
    }

    function duzDilimIndirge(dilim, baglamEtiketi, disindaIslemVarMi) {
      if (!dilim.length) return { hata: 'Boş parantez "()" kullanılamaz; içine işlem yazmalısın.' };
      if (dilim.length % 2 === 0) {
        return { hata: 'İşlemde eksik bir sayı veya yan yana iki işlem sembolü var.' };
      }
      for (let k = 0; k < dilim.length; k++) {
        if (k % 2 === 0 && dilim[k].tip !== 'VAL') {
          return { hata: 'İşlem sırası hatalı; işlem sembolünden sonra doğal sayı gelmelidir.' };
        }
        if (k % 2 === 1 && dilim[k].tip !== 'OP') {
          return { hata: 'İki sayı arasında bir işlem sembolü (+, -, ×, ÷) bulunmalıdır.' };
        }
      }

      const arr = [...dilim];

      // 1. Öncelik: Üslü İfadeler (^)
      while (true) {
        const opIdx = arr.findIndex((t, idx) => idx % 2 === 1 && t.op === '^');
        if (opIdx === -1) break;
        const uRes = usAdimiOlustur(arr[opIdx - 1], arr[opIdx + 1], baglamEtiketi);
        if (uRes.hata) return uRes;
        arr.splice(opIdx - 1, 3, uRes.token);
      }

      // 2. Öncelik: Çarpma (*) ve Bölme (/), soldan sağa
      while (true) {
        const opIdx = arr.findIndex((t, idx) => idx % 2 === 1 && (t.op === '*' || t.op === '/'));
        if (opIdx === -1) break;
        const op = arr[opIdx].op;
        const sol = arr[opIdx - 1];
        const sag = arr[opIdx + 1];

        if (op === '/' && sag.deger === 0) {
          return { hata: 'Bir sayı 0’a bölünemez! Böleni 0’dan farklı yazmalısın.' };
        }
        const kalan = op === '/' ? (sol.deger % sag.deger) : 0;
        const sonuc = op === '*' ? (sol.deger * sag.deger) : Math.floor(sol.deger / sag.deger);
        if (!Number.isSafeInteger(sonuc) || sonuc > 999999999999) {
          return { hata: 'Çarpma sonucu 12 basamağı aştı; daha küçük doğal sayılar dene.' };
        }

        const devamindaIslemVar = arr.length > 3 || Boolean(disindaIslemVarMi);
        if (op === '/' && kalan !== 0 && devamindaIslemVar) {
          return {
            hata: `Ara adımdaki "${sol.deger} ÷ ${sag.deger}" işlemi kalansız bölünmüyor (Kalan: ${kalan}). Çok adımlı doğal sayı işlemlerinde ara bölme adımları tam bölünmelidir.`
          };
        }

        const adimNo = adimlar.length + 1;
        const toplamaCikarmaVar = arr.some((t, idx) => idx % 2 === 1 && (t.op === '+' || t.op === '-'));
        const opAd = op === '*' ? 'Çarpma' : 'Bölme';
        const neden = baglamEtiketi
          ? (toplamaCikarmaVar ? `${baglamEtiketi} • ${opAd} Önceliği` : `${baglamEtiketi} • ${opAd}`)
          : (toplamaCikarmaVar ? `İşlem Önceliği (${opAd})` : `${opAd} İşlemi`);

        const hamGosterim = `${sol.gosterim} ${opSembol[op]} ${sag.gosterim}`;
        const yeniGosterim = arr.length > 3 ? `(${hamGosterim})` : hamGosterim;

        adimlar.push({
          no: adimNo,
          op,
          sayilar: [sol.deger, sag.deger],
          kaynakAdimlar: [sol.adimId, sag.adimId],
          sonuc,
          kalan,
          neden
        });
        arr.splice(opIdx - 1, 3, { tip: 'VAL', deger: sonuc, gosterim: yeniGosterim, adimId: adimNo });
      }

      // 3. Öncelik: Toplama (+) ve Çıkarma (-), soldan sağa; ardışık "+" işlemleri tek çoklu toplamada gruplanır
      while (arr.length > 1) {
        const ilkOp = arr[1].op;
        if (ilkOp === '+') {
          let bitisIdx = 2;
          while (bitisIdx + 1 < arr.length && arr[bitisIdx + 1].op === '+') {
            bitisIdx += 2;
          }
          const toplananlar = [];
          for (let k = 0; k <= bitisIdx; k += 2) toplananlar.push(arr[k]);
          if (toplananlar.length > 10) {
            return { hata: 'Tek bir alt alta toplama tablosunda en fazla 10 sayı toplayabilirsin.' };
          }
          const sayilar = toplananlar.map((t) => t.deger);
          const sonuc = sayilar.reduce((t, x) => t + x, 0);
          if (!Number.isSafeInteger(sonuc) || sonuc > 999999999999) {
            return { hata: 'Toplam 12 basamağı aştı; daha küçük sayılar dene.' };
          }

          const adimNo = adimlar.length + 1;
          const cokluMu = sayilar.length > 2;
          const neden = baglamEtiketi
            ? (cokluMu ? `${baglamEtiketi} • Çoklu Toplama (${sayilar.length} Sayı)` : `${baglamEtiketi} • Toplama`)
            : (cokluMu ? `Çoklu Alt Alta Toplama (${sayilar.length} Sayı)` : 'Toplama İşlemi');

          const hamGosterim = toplananlar.map((t) => t.gosterim).join(' + ');
          const dahaVar = bitisIdx < arr.length - 1;
          const yeniGosterim = dahaVar ? `(${hamGosterim})` : hamGosterim;

          adimlar.push({
            no: adimNo,
            op: '+',
            sayilar,
            kaynakAdimlar: toplananlar.map((t) => t.adimId),
            sonuc,
            kalan: 0,
            neden
          });
          arr.splice(0, bitisIdx + 1, { tip: 'VAL', deger: sonuc, gosterim: yeniGosterim, adimId: adimNo });
        } else {
          const sol = arr[0];
          const sag = arr[2];
          if (sol.deger < sag.deger) {
            return {
              hata: `5. sınıf doğal sayılarda çıkarma adımında eksilen sayı (${sol.deger}), çıkandan (${sag.deger}) büyük veya eşit olmalıdır.`
            };
          }
          const sonuc = sol.deger - sag.deger;
          const adimNo = adimlar.length + 1;
          const dahaVar = arr.length > 3;
          const neden = baglamEtiketi
            ? `${baglamEtiketi} • Çıkarma`
            : (dahaVar ? 'Soldan Sağa Sıra (Çıkarma)' : 'Çıkarma İşlemi');

          const hamGosterim = `${sol.gosterim} − ${sag.gosterim}`;
          const yeniGosterim = dahaVar ? `(${hamGosterim})` : hamGosterim;

          adimlar.push({
            no: adimNo,
            op: '-',
            sayilar: [sol.deger, sag.deger],
            kaynakAdimlar: [sol.adimId, sag.adimId],
            sonuc,
            kalan: 0,
            neden
          });
          arr.splice(0, 3, { tip: 'VAL', deger: sonuc, gosterim: yeniGosterim, adimId: adimNo });
        }
      }

      return { val: arr[0] };
    }

    const calisma = [...tokenlar];

    // Müfredat Kuralı 1: Parantez dışındaki doğrudan sayı üslerini (örn. 4² + 3 * (20 - 8)) ilk sıraya al
    let pDerinlik = 0;
    for (let m = 0; m < calisma.length; m++) {
      if (calisma[m].tip === 'LP') pDerinlik++;
      else if (calisma[m].tip === 'RP') pDerinlik--;
      else if (
        pDerinlik === 0 &&
        calisma[m].tip === 'OP' &&
        calisma[m].op === '^' &&
        m > 0 &&
        m + 1 < calisma.length &&
        calisma[m - 1].tip === 'VAL' &&
        calisma[m + 1].tip === 'VAL'
      ) {
        const uRes = usAdimiOlustur(calisma[m - 1], calisma[m + 1], null);
        if (uRes.hata) return uRes;
        calisma.splice(m - 1, 3, uRes.token);
        m -= 1;
      }
    }

    // Müfredat Kuralı 2: Parantez içi işlemleri en içteki parantezden dışa doğru, soldan sağa grupla
    while (true) {
      let sonLP = -1;
      for (let k = 0; k < calisma.length; k++) {
        if (calisma[k].tip === 'LP') sonLP = k;
        else if (calisma[k].tip === 'RP' && sonLP !== -1) {
          const icDilim = calisma.slice(sonLP + 1, k);
          const tumunuKapsiyor = sonLP === 0 && k === calisma.length - 1;
          const dahaDisParantezVar = calisma.slice(0, sonLP).some((t) => t.tip === 'LP');
          const etiket = tumunuKapsiyor ? null : (dahaDisParantezVar ? 'En İç Parantez' : 'Parantez İçi');
          const ind = duzDilimIndirge(icDilim, icDilim.length > 1 ? etiket : null, !tumunuKapsiyor);
          if (ind.hata) return ind;
          const sonucToken = {
            ...ind.val,
            gosterim: (!tumunuKapsiyor && icDilim.length > 1) ? `(${ind.val.gosterim})` : ind.val.gosterim
          };
          calisma.splice(sonLP, k - sonLP + 1, sonucToken);
          sonLP = -2;
          break;
        }
      }
      if (sonLP === -1) break;
    }

    // Müfredat Kuralı 3 & 4: Kalan düz ifadeyi (× / ÷ sonra + / −) indirge
    const sonInd = duzDilimIndirge(calisma, null, false);
    if (sonInd.hata) return sonInd;
    if (!adimlar.length) {
      return { hata: 'Lütfen en az bir işlem (+, -, ×, ÷ veya üs) içeren bir ifade yaz.' };
    }

    return {
      gruplanmisGosterim: sonInd.val.gosterim,
      sonuc: sonInd.val.deger,
      sonKalan: adimlar[adimlar.length - 1].kalan || 0,
      adimlar
    };
  }

  function kutucukKontrolBagla(konteyner, onAdimTamamlandi, oncedenTamamMi) {
    const kutular = Array.from(konteyner.querySelectorAll('.m5-sonuc-kutu'))
      .sort((a, b) => Number(a.dataset.sira) - Number(b.dataset.sira));

    if (oncedenTamamMi) {
      kutular.forEach((k) => {
        k.value = k.dataset.beklenen;
        k.classList.add('dogru-kutu');
      });
    }

    let tamamTetiklendi = Boolean(oncedenTamamMi);

    kutular.forEach((kutu, idx) => {
      kutu.addEventListener('input', () => {
        const girilen = kutu.value.replace(/\D/g, '').slice(-1);
        kutu.value = girilen;
        if (!girilen) {
          kutu.classList.remove('dogru-kutu', 'yanlis-kutu');
          return;
        }
        const beklenen = kutu.dataset.beklenen;
        if (girilen === beklenen) {
          kutu.classList.add('dogru-kutu');
          kutu.classList.remove('yanlis-kutu');
          SesMotoru.kutucukTikSesi(true);
          if (idx + 1 < kutular.length) {
            kutular[idx + 1].focus();
            kutular[idx + 1].select();
          }
          if (!tamamTetiklendi && kutular.every((k) => k.value === k.dataset.beklenen)) {
            tamamTetiklendi = true;
            if (typeof onAdimTamamlandi === 'function') onAdimTamamlandi();
          }
        } else {
          kutu.classList.add('yanlis-kutu');
          kutu.classList.remove('dogru-kutu');
          SesMotoru.kutucukTikSesi(false);
          kutu.select();
        }
      });

      kutu.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !kutu.value && idx > 0) {
          kutular[idx - 1].focus();
        } else if (e.key === 'ArrowLeft') {
          const solKutu = kutular.find((k) => k.dataset.satir === kutu.dataset.satir && Number(k.dataset.sutun) === Number(kutu.dataset.sutun) - 1);
          if (solKutu) { e.preventDefault(); solKutu.focus(); }
        } else if (e.key === 'ArrowRight') {
          const sagKutu = kutular.find((k) => k.dataset.satir === kutu.dataset.satir && Number(k.dataset.sutun) === Number(kutu.dataset.sutun) + 1);
          if (sagKutu) { e.preventDefault(); sagKutu.focus(); }
        }
      });
    });

    if (kutular.length > 0 && !oncedenTamamMi) {
      setTimeout(() => kutular[0].focus(), 40);
    }
  }

  function tekAdimTahtasiCiz(adim, tahtaEl, onTamamlandi, oncedenTamamMi) {
    const basamakAdlari = ['B', 'O', 'Y', 'Bin', 'OBin', 'YBin', 'Mil', 'OMil', 'YMil', 'Mlr', 'OMlr', 'YMlr'];
    const { op, sayilar, sonuc } = adim;

    // --- 1) TOPLAMA (2 VEYA DAHA FAZLA SAYININ ALT ALTA ÇOKLU TOPLAMASI) VE ÇIKARMA ---
    if (op === '+' || op === '-') {
      const satirStrList = sayilar.map((n) => String(n));
      const rStr = String(sonuc);
      const sutunSayisi = Math.max(rStr.length, ...satirStrList.map((st) => st.length));
      const padList = satirStrList.map((st) => st.padStart(sutunSayisi, ' '));
      const rPad = rStr.padStart(sutunSayisi, ' ');

      let siraSayac = 0;
      const siraHaritasi = {};
      for (let c = sutunSayisi - 1; c >= 0; c--) {
        if (rPad[c] !== ' ') siraHaritasi[c] = siraSayac++;
      }

      const baslikBilgi = (op === '+' && sayilar.length > 2)
        ? `➕ <b>${sayilar.length} Sayılı Alt Alta Toplama</b> • ⬅️ Sağdan sola ilerler`
        : `⬅️ İmleç <b>Birler ➔ Onlar ➔ Yüzler</b> yönünde (sağdan sola) otomatik ilerler`;

      let html = `<div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;text-align:center;">${baslikBilgi}</div>`;
      html += `<table class="m5-basamak-tablo"><tr><td></td>`;
      for (let c = 0; c < sutunSayisi; c++) {
        const basAd = basamakAdlari[sutunSayisi - 1 - c] || '';
        html += `<td class="m5-basamak-etiket">${basAd}</td>`;
      }
      html += `</tr><tr><td style="font-size:11px;font-weight:800;color:#b45309;padding-right:4px;">${op === '+' ? 'Elde' : 'Boz'}</td>`;
      for (let c = 0; c < sutunSayisi; c++) {
        html += `<td><input type="text" maxlength="2" class="m5-elde-kutu" data-elde-sutun="${c}" title="Elde veya Komşudan Onluk Bozma Notu" placeholder="·"/></td>`;
      }
      html += `</tr>`;

      padList.forEach((satirPad, sIdx) => {
        const isaretGoster = sIdx === padList.length - 1;
        const bozSatiriMi = op === '-' && sIdx === 0;
        html += `<tr><td class="m5-rakam-hucre" style="color:var(--m5-vurgu);">${isaretGoster ? (op === '-' ? '−' : '+') : ''}</td>`;
        for (let c = 0; c < sutunSayisi; c++) {
          const ch = satirPad[c] === ' ' ? '' : satirPad[c];
          const bozSinif = (bozSatiriMi && ch !== '') ? ' m5-bozma-tiklanabilir' : '';
          const bozBaslik = (bozSatiriMi && ch !== '') ? ' title="Komşudan onluk bozarken üzerini çizmek için tıkla"' : '';
          html += `<td class="m5-rakam-hucre${bozSinif}" data-boz-sutun="${c}"${bozBaslik}>${ch}</td>`;
        }
        html += `</tr>`;
      });

      html += `<tr class="m5-cizgi-satir"><td colspan="${sutunSayisi + 1}"></td></tr><tr><td></td>`;
      for (let c = 0; c < sutunSayisi; c++) {
        if (rPad[c] === ' ') {
          html += `<td></td>`;
        } else {
          html += `<td><input type="text" inputmode="numeric" maxlength="1" class="m5-sonuc-kutu" data-satir="0" data-sutun="${c}" data-sira="${siraHaritasi[c]}" data-beklenen="${rPad[c]}"/></td>`;
        }
      }
      html += `</tr></table>`;
      if (op === '-') {
        html += `<div style="font-size:11px;color:#64748b;margin-top:6px;">💡 İpucu: Komşudan onluk bozarken üstteki rakama tıklayarak üzerini çizebilirsin.</div>`;
      }
      tahtaEl.innerHTML = html;
      tahtaEl.querySelectorAll('.m5-bozma-tiklanabilir').forEach((hucre) => {
        hucre.onclick = () => {
          const cizildi = hucre.classList.toggle('m5-uzeri-cizili');
          if (cizildi) {
            const kutu = tahtaEl.querySelector(`.m5-elde-kutu[data-elde-sutun="${hucre.dataset.bozSutun}"]`);
            if (kutu) kutu.focus();
          }
        };
      });
      kutucukKontrolBagla(tahtaEl, onTamamlandi, oncedenTamamMi);
      return;
    }

    // --- 2) ÜSLÜ İFADE (KÜPÜ VB. a^n, n != 2) ---
    if (op === '^') {
      const [taban, us] = sayilar;
      const rStr = String(sonuc);
      const acilim = us === 0 ? '1' : Array.from({ length: Math.min(us, 6) }, () => taban).join(' × ');
      const usEtiket = us === 3 ? `${taban}³` : `${taban}^${us}`;
      let kutularHtml = '';
      for (let k = 0; k < rStr.length; k++) {
        kutularHtml += `<input type="text" inputmode="numeric" maxlength="1" class="m5-sonuc-kutu" data-satir="us" data-sutun="${k}" data-sira="${k}" data-beklenen="${rStr[k]}"/>`;
      }
      tahtaEl.innerHTML = `
        <div style="font-size:12px;font-weight:700;color:#4338ca;margin-bottom:10px;text-align:center;">🧊 <b>Üslü İfade Hesabı</b> • ➡️ Sonucu soldan sağa kutulara yaz</div>
        <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;background:#faf5ff;border:1.5px solid #d8b4fe;border-radius:12px;padding:14px;">
          <span style="font-size:21px;font-weight:900;color:#581c87;">${usEtiket} = ${acilim} =</span>
          <div style="display:flex;gap:4px;">${kutularHtml}</div>
        </div>`;
      kutucukKontrolBagla(tahtaEl, onTamamlandi, oncedenTamamMi);
      return;
    }

    // --- 3) ÇARPMA (ARA ÇARPIM SATIRLARI VE DEĞİŞME ÖZELLİĞİ KOLAYLIĞI) ---
    if (op === '*') {
      let s1 = sayilar[0];
      let s2 = sayilar[1];
      let yerDegisti = false;
      if (String(s1).length < String(s2).length) {
        const gecici = s1;
        s1 = s2;
        s2 = gecici;
        yerDegisti = true;
      }
      const aStr = String(s1);
      const bStr = String(s2);
      const rStr = String(sonuc);
      const araSatirlar = [];
      for (let i = bStr.length - 1; i >= 0; i--) {
        const rakam = Number(bStr[i]);
        const kayma = bStr.length - 1 - i;
        const araDeger = rakam === 0 ? '0'.repeat(aStr.length) : String(s1 * rakam);
        araSatirlar.push({ araDeger, kayma });
      }
      const sutunSayisi = Math.max(
        aStr.length,
        bStr.length,
        rStr.length,
        ...araSatirlar.map((x) => x.araDeger.length + x.kayma)
      );

      const aPad = aStr.padStart(sutunSayisi, ' ');
      const bPad = bStr.padStart(sutunSayisi, ' ');
      const rPad = rStr.padStart(sutunSayisi, ' ');

      let siraSayac = 0;
      let html = '';
      if (adim.ozelNot) {
        html += `<div style="font-size:12px;font-weight:800;color:#4338ca;margin-bottom:4px;text-align:center;">${adim.ozelNot}</div>`;
      } else if (yerDegisti) {
        html += `<div style="font-size:11.5px;font-weight:700;color:#0369a1;margin-bottom:4px;text-align:center;">💡 Çarpmanın değişme özelliğiyle çok basamaklı sayı (${s1}) üste dizildi</div>`;
      }
      html += `<div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;text-align:center;">⬅️ Sağdan sola ilerler${bStr.length > 1 ? ' • Ara çarpımlarda basamak kaydırmaya dikkat!' : ''}</div>`;
      html += `<table class="m5-basamak-tablo"><tr><td style="font-size:11px;font-weight:800;color:#b45309;">Elde</td>`;
      for (let c = 0; c < sutunSayisi; c++) {
        html += `<td><input type="text" maxlength="2" class="m5-elde-kutu" placeholder="·"/></td>`;
      }
      html += `</tr><tr><td></td>`;
      for (let c = 0; c < sutunSayisi; c++) html += `<td class="m5-rakam-hucre">${aPad[c] === ' ' ? '' : aPad[c]}</td>`;
      html += `</tr><tr><td class="m5-rakam-hucre" style="color:var(--m5-vurgu);">×</td>`;
      for (let c = 0; c < sutunSayisi; c++) html += `<td class="m5-rakam-hucre">${bPad[c] === ' ' ? '' : bPad[c]}</td>`;
      html += `</tr><tr class="m5-cizgi-satir"><td colspan="${sutunSayisi + 1}"></td></tr>`;

      if (bStr.length > 1) {
        araSatirlar.forEach((st, sIdx) => {
          const solBosluk = sutunSayisi - st.araDeger.length - st.kayma;
          const siraMap = {};
          for (let k = st.araDeger.length - 1; k >= 0; k--) {
            siraMap[solBosluk + k] = siraSayac++;
          }
          html += `<tr><td style="font-size:13px;font-weight:800;color:#64748b;">${sIdx === araSatirlar.length - 1 ? '+' : ''}</td>`;
          for (let c = 0; c < sutunSayisi; c++) {
            if (c >= solBosluk && c < solBosluk + st.araDeger.length) {
              const bek = st.araDeger[c - solBosluk];
              html += `<td><input type="text" inputmode="numeric" maxlength="1" class="m5-sonuc-kutu" data-satir="ara_${sIdx}" data-sutun="${c}" data-sira="${siraMap[c]}" data-beklenen="${bek}"/></td>`;
            } else if (c >= solBosluk + st.araDeger.length) {
              html += `<td style="text-align:center;color:#94a3b8;font-weight:800;">·</td>`;
            } else {
              html += `<td></td>`;
            }
          }
          html += `</tr>`;
        });
        html += `<tr class="m5-cizgi-satir"><td colspan="${sutunSayisi + 1}"></td></tr>`;
        html += `<tr><td style="font-size:10px;font-weight:800;color:#0369a1;" title="Ara çarpımları toplarken oluşan elde satırı">T.Elde</td>`;
        for (let c = 0; c < sutunSayisi; c++) {
          html += `<td><input type="text" maxlength="2" class="m5-elde-kutu" style="background:#eff6ff;color:#1d4ed8;border-color:#93c5fd;" placeholder="·" title="Toplama eldesi"/></td>`;
        }
        html += `</tr>`;
      }

      const sonSiraMap = {};
      for (let c = sutunSayisi - 1; c >= 0; c--) {
        if (rPad[c] !== ' ') sonSiraMap[c] = siraSayac++;
      }
      html += `<tr><td></td>`;
      for (let c = 0; c < sutunSayisi; c++) {
        if (rPad[c] === ' ') html += `<td></td>`;
        else html += `<td><input type="text" inputmode="numeric" maxlength="1" class="m5-sonuc-kutu" data-satir="toplam" data-sutun="${c}" data-sira="${sonSiraMap[c]}" data-beklenen="${rPad[c]}"/></td>`;
      }
      html += `</tr></table>`;
      tahtaEl.innerHTML = html;
      kutucukKontrolBagla(tahtaEl, onTamamlandi, oncedenTamamMi);
      return;
    }

    // --- 4) BÖLME (KLASİK TÜRK OKUL FORMATI: BÖLÜNEN | BÖLEN MERDİVENİ) ---
    if (op === '/') {
      const s1 = sayilar[0];
      const s2 = sayilar[1];
      const bolunenStr = String(s1);
      const rakamlar = bolunenStr.split('').map(Number);
      const bolumStr = String(Math.floor(s1 / s2));
      const kalanSon = s1 % s2;

      const adimList = [];
      if (s1 < s2) {
        adimList.push({
          subBitisSutun: rakamlar.length - 1,
          cikarilan: '0',
          sonrakiBitisSutun: rakamlar.length - 1,
          kalanYukaridan: String(s1),
          sonMu: true
        });
      } else {
        let idx = 0;
        let aktif = rakamlar[0];
        while (aktif < s2 && idx + 1 < rakamlar.length) {
          idx++;
          aktif = aktif * 10 + rakamlar[idx];
        }
        while (true) {
          const q = Math.floor(aktif / s2);
          const sub = q * s2;
          const rem = aktif - sub;
          const sonMu = idx + 1 >= rakamlar.length;
          let sonrakiAktifStr = String(rem);
          if (!sonMu) {
            idx++;
            aktif = rem * 10 + rakamlar[idx];
            sonrakiAktifStr = String(rem === 0 ? rakamlar[idx] : aktif);
            if (rem > 0 || rakamlar[idx] >= 0) {
              sonrakiAktifStr = (rem > 0 ? String(rem) : '') + String(rakamlar[idx]);
            }
          }
          adimList.push({
            subBitisSutun: sonMu ? idx : idx - 1,
            cikarilan: String(sub),
            sonrakiBitisSutun: idx,
            kalanYukaridan: sonMu ? String(rem) : sonrakiAktifStr,
            sonMu
          });
          if (sonMu) break;
        }
      }

      let sira = 0;
      const n = rakamlar.length;
      const bolumSira = [];
      const adimSiralari = [];
      adimList.forEach((ad, i) => {
        if (i < bolumStr.length) bolumSira.push(sira++);
        const subSira = [];
        for (let k = 0; k < ad.cikarilan.length; k++) subSira.push(sira++);
        const kalSira = [];
        for (let k = 0; k < ad.kalanYukaridan.length; k++) kalSira.push(sira++);
        adimSiralari.push({ subSira, kalSira });
      });

      let solTablo = `<table class="m5-basamak-tablo" style="border-spacing:3px;"><tr><td></td>`;
      rakamlar.forEach((rk) => {
        solTablo += `<td class="m5-rakam-hucre">${rk}</td>`;
      });
      solTablo += `</tr>`;

      adimList.forEach((ad, i) => {
        const subBas = ad.subBitisSutun - ad.cikarilan.length + 1;
        solTablo += `<tr><td style="font-weight:800;color:#dc2626;">-</td>`;
        for (let c = 0; c < n; c++) {
          if (c >= subBas && c <= ad.subBitisSutun) {
            const chIdx = c - subBas;
            solTablo += `<td><input type="text" inputmode="numeric" maxlength="1" class="m5-sonuc-kutu" style="width:32px;height:34px;font-size:18px;" data-satir="sub_${i}" data-sutun="${c}" data-sira="${adimSiralari[i].subSira[chIdx]}" data-beklenen="${ad.cikarilan[chIdx]}"/></td>`;
          } else {
            solTablo += `<td></td>`;
          }
        }
        solTablo += `</tr><tr class="m5-cizgi-satir"><td colspan="${n + 1}"></td></tr>`;

        const kalBas = ad.sonrakiBitisSutun - ad.kalanYukaridan.length + 1;
        solTablo += `<tr><td style="font-size:10px;font-weight:800;color:#0f766e;">${ad.sonMu ? 'Kalan' : ''}</td>`;
        for (let c = 0; c < n; c++) {
          if (c >= kalBas && c <= ad.sonrakiBitisSutun) {
            const chIdx = c - kalBas;
            solTablo += `<td><input type="text" inputmode="numeric" maxlength="1" class="m5-sonuc-kutu" style="width:32px;height:34px;font-size:18px;" data-satir="kal_${i}" data-sutun="${c}" data-sira="${adimSiralari[i].kalSira[chIdx]}" data-beklenen="${ad.kalanYukaridan[chIdx]}"/></td>`;
          } else {
            solTablo += `<td></td>`;
          }
        }
        solTablo += `</tr>`;
      });
      solTablo += `</table>`;

      let bolumKutular = `<div style="display:flex;gap:4px;">`;
      for (let i = 0; i < bolumStr.length; i++) {
        bolumKutular += `<input type="text" inputmode="numeric" maxlength="1" class="m5-sonuc-kutu" style="width:34px;height:38px;" data-satir="bolum" data-sutun="${i}" data-sira="${bolumSira[i] !== undefined ? bolumSira[i] : sira++}" data-beklenen="${bolumStr[i]}"/>`;
      }
      bolumKutular += `</div>`;

      tahtaEl.innerHTML = `
        <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;text-align:center;">🇹🇷 Klasik Bölme Merdiveni: Sırayla <b>Bölüm ➔ Çıkarılan ➔ Kalan</b> kutularını doldur (Kalan: ${kalanSon >= 0 ? '?' : ''})</div>
        <div class="m5-bolme-sarmal">
          <div class="m5-bolme-sol">${solTablo}</div>
          <div class="m5-bolme-sag">
            <div class="m5-bolen-ust">${s2}</div>
            <div style="font-size:11px;font-weight:800;color:#64748b;margin-bottom:4px;">Bölüm</div>
            ${bolumKutular}
          </div>
        </div>`;
      kutucukKontrolBagla(tahtaEl, onTamamlandi, oncedenTamamMi);
    }
  }

  function adimFormuluOlustur(adim, tamamlananSet, acikGorebilirMi) {
    const sembolMap = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    if (adim.op === '^') {
      const tGosterim = (adim.kaynakAdimlar[0] && !tamamlananSet.has(adim.kaynakAdimlar[0]) && !acikGorebilirMi)
        ? `[${adim.kaynakAdimlar[0]}. Grup]`
        : String(adim.sayilar[0]);
      return adim.usKuvvet === 3 ? `${tGosterim}³` : `${tGosterim}^${adim.usKuvvet}`;
    }
    if (adim.ozelNot && adim.usKuvvet === 2) {
      const tGosterim = (adim.kaynakAdimlar[0] && !tamamlananSet.has(adim.kaynakAdimlar[0]) && !acikGorebilirMi)
        ? `[${adim.kaynakAdimlar[0]}. Grup]`
        : String(adim.sayilar[0]);
      return `${tGosterim}² (${tGosterim} × ${tGosterim})`;
    }
    const parcalar = adim.sayilar.map((sayi, idx) => {
      const kId = adim.kaynakAdimlar[idx];
      if (kId && !tamamlananSet.has(kId) && !acikGorebilirMi) {
        return `[${kId}. Grup]`;
      }
      return String(sayi);
    });
    return parcalar.join(` ${sembolMap[adim.op] || adim.op} `);
  }

  function dortIslemSahnesiUret(ifade, defterEl, durumEl) {
    durumEl.replaceChildren();
    const plan = akilliIslemPlanla(ifade);

    if (plan.hata) {
      if (plan.hata === 'bos') {
        defterEl.innerHTML = `<div style="text-align:center;color:#64748b;font-weight:600;padding:16px;line-height:1.5;">Üstteki kutuya <b>1450 + 678 + 309</b> (çoklu toplama), <b>(450 + 275) * 4</b> (parantezli işlem), <b>1200 - 340 * 2</b>, <b>134 * 25</b> veya <b>945 / 5</b> yazıp <b>Diz</b> butonuna tıkla.</div>`;
      } else {
        defterEl.innerHTML = `<div style="color:#be123c;font-weight:700;text-align:center;padding:14px;background:#fff1f2;border:1.5px solid #fda4af;border-radius:11px;line-height:1.45;">⚠️ ${plan.hata}</div>`;
      }
      return;
    }

    // --- TEK ADIMLI İŞLEM (İKİLİ VEYA ÇOKLU TOPLAMA, TEK ÇIKARMA/ÇARPMA/BÖLME) ---
    if (plan.adimlar.length === 1) {
      tekAdimTahtasiCiz(plan.adimlar[0], defterEl, () => {
        const kalanEk = (plan.adimlar[0].op === '/' && plan.adimlar[0].kalan > 0)
          ? ` (Kalan: ${plan.adimlar[0].kalan})`
          : '';
        durumEl.innerHTML = `<div class="m5-bildirim-kutu m5-bildirim-dogru" style="margin-top:10px;padding:9px 12px;font-size:13.5px;">🎉 Harika iş ${htmlKacis(Durum.ogrenciAdi)}! Tüm basamakları hatasız tamamladın! Sonuç: <b>${plan.sonuc}${kalanEk}</b></div>`;
        SesMotoru.dogruSesi();
      }, false);
      return;
    }

    // --- ÇOK ADIMLI / PARANTEZLİ İŞLEM: İŞLEM ÖNCELİĞİ GRUPLAMA PLANI + ETKİLEŞİMLİ TAHTA ---
    let aktifIdx = 0;
    const tamamlananSet = new Set();

    function cokAdimliSahneyiYenile() {
      const aktifAdim = plan.adimlar[aktifIdx];
      const aktifOncedenTamam = tamamlananSet.has(aktifAdim.no);

      defterEl.innerHTML = `
        <div style="width:100%;background:#eff6ff;border:1.5px solid #93c5fd;border-radius:12px;padding:9px 11px;margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
            <span style="font-size:12px;font-weight:900;color:#1e3a8a;">📐 İşlem Sırasına Göre Gruplama (${tamamlananSet.size}/${plan.adimlar.length})</span>
            <span style="font-size:11.5px;font-weight:800;color:#1d4ed8;background:#ffffff;border:1px solid #bfdbfe;padding:2px 8px;border-radius:99px;font-family:monospace;">${htmlKacis(plan.gruplanmisGosterim)}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;" id="m5-grup-adim-listesi">
            ${plan.adimlar.map((ad, idx) => {
              const tamamMi = tamamlananSet.has(ad.no);
              const seciliMi = idx === aktifIdx;
              const formul = adimFormuluOlustur(ad, tamamlananSet, seciliMi);
              const arka = seciliMi ? '#1d4ed8' : (tamamMi ? '#dcfce7' : '#ffffff');
              const yazi = seciliMi ? '#ffffff' : (tamamMi ? '#14532d' : '#1e293b');
              const kenar = seciliMi ? '#1e40af' : (tamamMi ? '#22c55e' : '#cbd5e1');
              const ikon = tamamMi ? '✅' : (seciliMi ? '👉' : '⏳');
              const sonucMetin = tamamMi
                ? ` = ${ad.sonuc}${ad.op === '/' && ad.kalan > 0 ? ` (K:${ad.kalan})` : ''}`
                : (seciliMi ? ' = ?' : '');
              return `
                <button type="button" data-grup-adim-idx="${idx}"
                  style="width:100%;text-align:left;border:1.5px solid ${kenar};background:${arka};color:${yazi};border-radius:9px;padding:6px 9px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;">
                  <span style="font-weight:800;">${ikon} ${ad.no}. Grup <span style="font-weight:700;opacity:0.88;">(${htmlKacis(ad.neden)})</span></span>
                  <span style="font-family:monospace;font-weight:900;font-size:12.8px;">${htmlKacis(formul)}${sonucMetin}</span>
                </button>`;
            }).join('')}
          </div>
          ${aktifOncedenTamam ? `
            <div style="text-align:right;margin-top:6px;">
              <button type="button" id="m5-grup-tekrar-coz" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;border-radius:7px;padding:3px 8px;font-size:11px;font-weight:800;cursor:pointer;">🔄 ${aktifAdim.no}. Grubu Tekrar Çöz</button>
            </div>` : ''}
        </div>
        <div id="m5-aktif-grup-tahta" style="width:100%;display:flex;flex-direction:column;align-items:center;"></div>
      `;

      defterEl.querySelectorAll('[data-grup-adim-idx]').forEach((btn) => {
        btn.onclick = () => {
          aktifIdx = Number(btn.dataset.grupAdimIdx);
          durumEl.replaceChildren();
          cokAdimliSahneyiYenile();
        };
      });

      const tekrarBtn = defterEl.querySelector('#m5-grup-tekrar-coz');
      if (tekrarBtn) {
        tekrarBtn.onclick = () => {
          tamamlananSet.delete(aktifAdim.no);
          durumEl.replaceChildren();
          cokAdimliSahneyiYenile();
        };
      }

      const tahtaKutu = defterEl.querySelector('#m5-aktif-grup-tahta');
      tekAdimTahtasiCiz(aktifAdim, tahtaKutu, () => {
        tamamlananSet.add(aktifAdim.no);
        const sonrakiIdx = plan.adimlar.findIndex((a) => !tamamlananSet.has(a.no));

        if (sonrakiIdx === -1) {
          // Tüm gruplar tamamlandı!
          cokAdimliSahneyiYenile();
          const kalanBilgi = plan.sonKalan > 0 ? ` (Kalan: ${plan.sonKalan})` : '';
          durumEl.innerHTML = `
            <div class="m5-bildirim-kutu m5-bildirim-dogru" style="margin-top:10px;padding:10px 12px;font-size:13.5px;">
              🏆 Süpersin ${htmlKacis(Durum.ogrenciAdi)}! Tüm işlem önceliği gruplarını sırayla çözdün:<br/>
              <span style="font-family:monospace;font-size:14px;"><b>${htmlKacis(plan.gruplanmisGosterim)} = ${plan.sonuc}${kalanBilgi}</b></span>
            </div>`;
          SesMotoru.dogruSesi();
        } else {
          // Ara grup tamamlandı: kutuları yeşil bırak, üst listeyi güncelle ve sonraki gruba geçiş butonu ver
          cokAdimliSahneyiYenile();
          SesMotoru.dogruSesi();
          const sonrakiAdim = plan.adimlar[sonrakiIdx];
          const sonrakiFormul = adimFormuluOlustur(sonrakiAdim, tamamlananSet, true);
          durumEl.innerHTML = `
            <div class="m5-bildirim-kutu m5-bildirim-dogru" style="margin-top:10px;padding:9px 12px;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>✅ <b>${aktifAdim.no}. Grup Tamam:</b> ${aktifAdim.sonuc}</span>
              <button type="button" class="m5-btn m5-btn-ana" id="m5-sonraki-gruba-gec" style="padding:6px 12px;font-size:12.5px;">
                👉 ${sonrakiAdim.no}. Gruba Geç (${htmlKacis(sonrakiFormul)}) ▶
              </button>
            </div>`;
          const gecBtn = document.getElementById('m5-sonraki-gruba-gec');
          if (gecBtn) {
            gecBtn.onclick = () => {
              aktifIdx = sonrakiIdx;
              durumEl.replaceChildren();
              cokAdimliSahneyiYenile();
            };
            setTimeout(() => gecBtn.focus(), 30);
          }
        }
      }, aktifOncedenTamam);
    }

    cokAdimliSahneyiYenile();
  }

  /* --------------------------------------------------------------------------
   * 11. SANAL İLETKİ (AÇIÖLÇER) SVG VE SÜRÜKLEME/DÖNDÜRME MOTORU
   * -------------------------------------------------------------------------- */
  function iletkiSVGUret() {
    let cizgiler = '';
    const cx = 160, cy = 155, disR = 145, icR = 102;
    for (let d = 0; d <= 180; d += 5) {
      const rad = (d * Math.PI) / 180;
      const uzun = d % 10 === 0 ? 14 : 7;
      const x1 = (cx - disR * Math.cos(rad)).toFixed(1);
      const y1 = (cy - disR * Math.sin(rad)).toFixed(1);
      const x2 = (cx - (disR - uzun) * Math.cos(rad)).toFixed(1);
      const y2 = (cy - (disR - uzun) * Math.sin(rad)).toFixed(1);
      cizgiler += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1e3a8a" stroke-width="${d % 10 === 0 ? 1.5 : 0.9}"/>`;
      if (d % 20 === 0 || d === 90) {
        const txDis = (cx - (disR - 23) * Math.cos(rad)).toFixed(1);
        const tyDis = (cy - (disR - 23) * Math.sin(rad)).toFixed(1);
        const txIc = (cx - (icR - 12) * Math.cos(rad)).toFixed(1);
        const tyIc = (cy - (icR - 12) * Math.sin(rad)).toFixed(1);
        cizgiler += `<text x="${txDis}" y="${tyDis}" font-size="9.5" font-weight="800" fill="#1d4ed8" text-anchor="middle" dominant-baseline="middle">${d}</text>`;
        cizgiler += `<text x="${txIc}" y="${tyIc}" font-size="8.5" font-weight="700" fill="#dc2626" text-anchor="middle" dominant-baseline="middle">${180 - d}</text>`;
      }
    }
    return `
      <svg id="m5-iletki-svg" viewBox="0 0 320 175" width="320" height="175">
        <path d="M 15 155 A 145 145 0 0 1 305 155 Z" fill="rgba(219,234,254,0.46)" stroke="#1d4ed8" stroke-width="2.4"/>
        <path d="M 75 155 A 85 85 0 0 1 245 155 Z" fill="rgba(255,255,255,0.22)" stroke="#60a5fa" stroke-width="1.2"/>
        <line x1="15" y1="155" x2="305" y2="155" stroke="#dc2626" stroke-width="2"/>
        <line x1="160" y1="155" x2="160" y2="10" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
        <circle cx="160" cy="155" r="5" fill="none" stroke="#dc2626" stroke-width="2"/>
        <circle cx="160" cy="155" r="1.8" fill="#dc2626"/>
        ${cizgiler}
      </svg>
      <div class="m5-iletki-kontrol" id="m5-iletki-panel">
        <span>🔄 Açı:</span>
        <input type="range" id="m5-iletki-aci" min="-180" max="180" value="0" style="width:95px;"/>
        <span id="m5-iletki-derece">0°</span>
        <button type="button" id="m5-iletki-sifirla" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:2px 6px;cursor:pointer;">0°</button>
        <button type="button" id="m5-iletki-kapat" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:2px 6px;cursor:pointer;">✕</button>
      </div>`;
  }

  /* --------------------------------------------------------------------------
   * 12. ANA UYGULAMA DENETLEYİCİSİ
   * -------------------------------------------------------------------------- */
  const Uygulama = {
    hazir: false,
    aktifMod: 'soru', // 'soru' | 'harita' | 'matbot' | 'pdf'
    aktifSoruIndex: 0,
    aktifSoru: null,
    ustCizimAcik: false,
    ustCanvasMotor: null,
    sagCanvasMotor: null,
    aktifSagSekme: 'islem', // 'islem' | 'defter' | 'lab'
    matbotIndex: 0,
    kesirPayda: 8,
    kesirBoyali: new Set([0, 1, 2, 3, 4]),
    izgaraSecili: new Set(),
    pdfUrl: null,
    pdfAnahtarMap: {},

    baslat() {
      durumYukle();
      stilZirhiYukle();

      // Daha önce yüklenmiş dış soru paketlerini içeri al
      if (Array.isArray(window.SORU_PAKETLERI)) {
        window.SORU_PAKETLERI.forEach((p) => window.soruPaketiKaydet(p));
      }

      // Önceki oturumun olası uyumsuz DOM öğelerini gizleyip temiz iskeleti kur
      Array.from(document.body.children).forEach((el) => {
        if (el.tagName !== 'SCRIPT' && el.id !== 'mat5-kok') {
          el.style.display = 'none';
        }
      });

      let kok = document.getElementById('mat5-kok');
      if (!kok) {
        kok = document.createElement('div');
        kok.id = 'mat5-kok';
        document.body.appendChild(kok);
      }
      kok.setAttribute('data-mat5-tema', Durum.gorselTema);
      kok.innerHTML = this.iskeletHTML();

      this.hazir = true;
      this.ustCanvasMotor = cizimMotoruOlustur(document.getElementById('m5-soru-ust-canvas'));
      this.sagCanvasMotor = cizimMotoruOlustur(document.getElementById('m5-sag-canvas'));

      this.olaylariBagla();
      this.iletkiBagla();
      this.fihristCiz();
      this.ustBariGuncelle();
      this.soruYukle(TumSorular[0]);
      dortIslemSahnesiUret('1450 + 678 + 309', document.getElementById('m5-islem-defter'), document.getElementById('m5-islem-durum'));
      this.labCiz();

      window.addEventListener('resize', () => {
        this.ustCanvasMotor.boyutEsitle();
        this.sagCanvasMotor.boyutEsitle();
      });
    },

    iskeletHTML() {
      return `
        <!-- ÜST BAR -->
        <header class="m5-ustbar">
          <div class="m5-marka">
            <button type="button" class="m5-btn m5-btn-cam" id="m5-btn-fihrist" title="7 Tema Fihristini Aç/Kapat">📚 Müfredat</button>
            <span>5. Sınıf Matematik Keşif Üssü</span>
            <div class="m5-profil-kutu" title="Adını buradan değiştirebilirsin">
              <span>👦</span>
              <input type="text" id="m5-ogrenci-adi" value="${htmlKacis(Durum.ogrenciAdi)}" maxlength="22" aria-label="Öğrenci Adı"/>
            </div>
          </div>

          <div class="m5-ust-grup">
            <span class="m5-rozet-hap" id="m5-seri-gosterge">🔥 Seri: 0</span>
            <span class="m5-rozet-hap" id="m5-rozet-gosterge">🏅 Rozet: 0</span>
            <button type="button" class="m5-btn m5-btn-cam ${Durum.gorselTema === 'uzay' ? 'aktif' : ''}" data-tema-sec="uzay">🚀 Uzay</button>
            <button type="button" class="m5-btn m5-btn-cam ${Durum.gorselTema === 'futbol' ? 'aktif' : ''}" data-tema-sec="futbol">⚽ Futbol</button>
            <button type="button" class="m5-btn m5-btn-cam ${Durum.gorselTema === 'bilim' ? 'aktif' : ''}" data-tema-sec="bilim">🧪 Bilim</button>
            <button type="button" class="m5-btn m5-btn-cam" id="m5-btn-ses">${Durum.sessiz ? '🔇 Sessiz' : '🔊 Ses Açık'}</button>
            <button type="button" class="m5-btn m5-btn-altin" id="m5-btn-veli">👨‍👦 Veli Karnesi & Yedek</button>
          </div>
        </header>

        <!-- ANA ÇİFT PANELLİ GÖVDE -->
        <div class="m5-govde">
          <!-- SOL MÜFREDAT FİHRİSTİ (7 TEMA) -->
          <aside class="m5-fihrist" id="m5-sol-fihrist"></aside>

          <!-- SOL ANA SAHNE (SORU / KEŞİF HARİTASI / MATBOT / CANLI PDF) -->
          <main class="m5-sol-sahne">
            <div class="m5-sahne-sekmeler">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="m5-btn m5-btn-ana" data-sahne-mod="soru">📝 Soru Sahnesi</button>
                <button type="button" class="m5-btn m5-btn-ikincil" data-sahne-mod="harita">🗺️ 7 Tema Keşif Haritası</button>
                <button type="button" class="m5-btn m5-btn-ikincil" data-sahne-mod="matbot">🤖 Şimdi Öğretmen Sensin!</button>
                <button type="button" class="m5-btn m5-btn-ikincil" data-sahne-mod="pdf">📖 Canlı PDF Kitap Sahnesi</button>
              </div>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                <button type="button" class="m5-btn m5-btn-ikincil" id="m5-btn-ustkalem">✏️ Soru Üstü Kalem: Kapalı</button>
                <button type="button" class="m5-btn m5-btn-ikincil" id="m5-btn-usttemizle" title="Soru üstü çizimi sil">🧹</button>
                <button type="button" class="m5-btn m5-btn-ikincil" id="m5-btn-iletki-ac">📐 İletki</button>
                <button type="button" class="m5-btn m5-btn-ana" id="m5-btn-sagpanel">🧮 Çalışma Paneli ▸</button>
              </div>
            </div>

            <div class="m5-sahne-icerik">
              <!-- 1) SORU SAHNESİ -->
              <section id="m5-gorunum-soru">
                <div class="m5-soru-sarmal" id="m5-soru-kapsayici">
                  <canvas id="m5-soru-ust-canvas"></canvas>
                  <div id="m5-ustkalem-aracCubugu" style="display:none;gap:6px;align-items:center;margin-bottom:10px;padding:6px 10px;background:#fef3c7;border-radius:10px;position:relative;z-index:15;flex-wrap:wrap;">
                    <span style="font-size:12px;font-weight:800;color:#92400e;">Üst Katman Kalemi:</span>
                    <button type="button" class="m5-btn" style="background:#ef4444;color:#fff;padding:4px 9px;" data-ust-renk="#ef4444">Kırmızı</button>
                    <button type="button" class="m5-btn" style="background:#2563eb;color:#fff;padding:4px 9px;" data-ust-renk="#2563eb">Mavi</button>
                    <button type="button" class="m5-btn" style="background:#eab308;color:#fff;padding:4px 9px;" data-ust-mod="fosforlu">Fosforlu</button>
                    <button type="button" class="m5-btn m5-btn-ikincil" style="padding:4px 9px;" data-ust-mod="silgi">Silgi</button>
                    <button type="button" class="m5-btn m5-btn-ikincil" style="padding:4px 9px;" id="m5-ust-geri">↩ Geri</button>
                    <span style="font-size:11.5px;color:#78350f;">(Şık işaretlemek için kalemi kapat)</span>
                  </div>
                  <div id="m5-soru-ic"></div>
                </div>
              </section>

              <!-- 2) 7 TEMA KEŞİF HARİTASI -->
              <section id="m5-gorunum-harita" style="display:none;"></section>

              <!-- 3) ŞİMDİ ÖĞRETMEN SENSİN (MATBOT) -->
              <section id="m5-gorunum-matbot" style="display:none;"></section>

              <!-- 4) CANLI PDF KİTAP SAHNESİ -->
              <section id="m5-gorunum-pdf" style="display:none;">
                <div class="m5-soru-sarmal" style="max-width:960px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
                    <div>
                      <h3 style="margin:0;font-size:17px;">📖 Canlı PDF Kitap Sahnesi (Çevrimdışı Optik Kontrol)</h3>
                      <div style="font-size:12.5px;color:#475569;">Bilgisayarındaki PDF parçasını seç, üst kalemle üzerinde işlem yap ve aşağıdan şıkkını kontrol et.</div>
                    </div>
                    <label class="m5-btn m5-btn-ana" style="cursor:pointer;">
                      📂 PDF Parçası Seç (.pdf)
                      <input type="file" id="m5-pdf-dosya" accept="application/pdf" style="display:none;"/>
                    </label>
                  </div>

                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#f8fafc;padding:10px;border-radius:12px;border:1px solid #cbd5e1;margin-bottom:10px;">
                    <label style="font-size:12.5px;font-weight:700;">Tema:
                      <select id="m5-pdf-tema" style="padding:5px;border-radius:7px;font-weight:700;">
                        ${MUFREDAT_TEMALARI.map((t) => `<option value="${t.no}">${t.no}. Tema</option>`).join('')}
                      </select>
                    </label>
                    <label style="font-size:12.5px;font-weight:700;">Soru No:
                      <input type="number" id="m5-pdf-soruno" value="1" min="1" style="width:58px;padding:5px;border-radius:7px;font-weight:800;"/>
                    </label>
                    <label style="font-size:12.5px;font-weight:700;flex:1;min-width:190px;">Cevap Anahtarı (ör: 1:B, 2:D, 3:A):
                      <input type="text" id="m5-pdf-anahtar" placeholder="1:B, 2:D, 3:A..." style="width:100%;padding:5px 8px;border-radius:7px;"/>
                    </label>
                    <div style="display:flex;gap:5px;">
                      ${['A', 'B', 'C', 'D'].map((h) => `<button type="button" class="m5-btn m5-btn-ikincil" data-pdf-sik="${h}" style="font-weight:900;min-width:38px;">${h}</button>`).join('')}
                    </div>
                  </div>
                  <div id="m5-pdf-bildirim"></div>
                  <div id="m5-pdf-sahne" style="height:520px;border:2px dashed #94a3b8;border-radius:12px;display:flex;align-items:center;justify-content:center;background:#f1f5f9;overflow:hidden;">
                    <div style="text-align:center;color:#475569;padding:20px;">Henüz bir PDF seçilmedi. Üstteki <b>📂 PDF Parçası Seç</b> butonuyla soru bankası sayfanı açabilirsin.</div>
                  </div>
                </div>
              </section>
            </div>
          </main>

          <!-- SAĞ AÇILIR PANEL: AKILLI 4 İŞLEM + KARALAMA DEFTERİ + GÖRSEL LAB -->
          <aside class="m5-sag-panel" id="m5-sag-panel">
            <div class="m5-sag-sekmeler">
              <button type="button" class="m5-sag-sekme aktif" data-sag-sekme="islem">🧮 Akıllı 4 İşlem</button>
              <button type="button" class="m5-sag-sekme" data-sag-sekme="defter">✏️ Karalama Tahtası</button>
              <button type="button" class="m5-sag-sekme" data-sag-sekme="lab">🔬 Görsel Lab</button>
            </div>

            <!-- SEKME 1: AKILLI ALT ALTA 4 İŞLEM (ÇOKLU TOPLAMA & PARANTEZ ÖNCELİĞİ) -->
            <div class="m5-sag-icerik" id="m5-sag-islem">
              <div class="m5-islem-giris-satir">
                <input type="text" id="m5-islem-ifade" class="m5-islem-input" value="1450 + 678 + 309" placeholder="Örn: 1450 + 678 + 309 veya (450 + 275) * 4"/>
                <button type="button" class="m5-btn m5-btn-ana" id="m5-btn-islemdiz">Diz</button>
              </div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                <button type="button" class="m5-btn m5-btn-ikincil" style="font-size:11px;padding:4px 7px;" data-hazir-islem="1450 + 678 + 309" title="Çoklu Alt Alta Toplama">1450 + 678 + 309</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="font-size:11px;padding:4px 7px;" data-hazir-islem="(450 + 275) * 4" title="Parantez Öncelikli İşlem">(450 + 275) × 4</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="font-size:11px;padding:4px 7px;" data-hazir-islem="1200 - (340 + 185) * 2" title="Parantez ve Çarpma Önceliği">1200 − (340 + 185) × 2</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="font-size:11px;padding:4px 7px;" data-hazir-islem="34578 - 2345">34578 − 2345</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="font-size:11px;padding:4px 7px;" data-hazir-islem="134 * 25">134 × 25</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="font-size:11px;padding:4px 7px;" data-hazir-islem="945 / 5">945 ÷ 5</button>
              </div>
              <div class="m5-defter-kagit" id="m5-islem-defter"></div>
              <div id="m5-islem-durum"></div>
            </div>

            <!-- SEKME 2: SAĞ KARALAMA TAHTASI -->
            <div class="m5-sag-icerik" id="m5-sag-defter" style="display:none;">
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="m5-btn" style="background:#0f172a;color:#fff;padding:5px 9px;" data-sag-renk="#0f172a">Siyah</button>
                <button type="button" class="m5-btn" style="background:#2563eb;color:#fff;padding:5px 9px;" data-sag-renk="#2563eb">Mavi</button>
                <button type="button" class="m5-btn" style="background:#ef4444;color:#fff;padding:5px 9px;" data-sag-renk="#ef4444">Kırmızı</button>
                <button type="button" class="m5-btn" style="background:#eab308;color:#fff;padding:5px 9px;" data-sag-mod="fosforlu">Fosforlu</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="padding:5px 9px;" data-sag-mod="silgi">Silgi</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="padding:5px 9px;" id="m5-sag-geri">↩</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="padding:5px 9px;" id="m5-sag-temizle">🧹</button>
                <button type="button" class="m5-btn m5-btn-ikincil" style="padding:5px 9px;" id="m5-sag-zemin">▦ Kareli</button>
              </div>
              <div class="m5-karalama-kutu kareli" id="m5-karalama-sarmal">
                <canvas id="m5-sag-canvas"></canvas>
              </div>
            </div>

            <!-- SEKME 3: CANLI GÖRSEL MATEMATİK LABORATUVARI -->
            <div class="m5-sag-icerik" id="m5-sag-lab" style="display:none;">
              <div style="background:#eff6ff;border:1.5px solid #93c5fd;border-radius:12px;padding:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:13.5px;color:#1e3a8a;">📐 Sanal İletki (Açıölçer)</strong>
                  <button type="button" class="m5-btn m5-btn-ana" style="padding:5px 10px;font-size:12px;" id="m5-lab-iletki-btn">Sahneye Çıkar / Gizle</button>
                </div>
                <div style="font-size:12px;color:#334155;margin-top:4px;">Şeffaf iletkiyi sol ekrandaki açının köşesine (O noktasına) sürükleyip döndürerek ölçüm yapabilirsin.</div>
              </div>

              <!-- CANLI KESİR / YÜZDE ÇUBUĞU -->
              <div style="background:#faf5ff;border:1.5px solid #d8b4fe;border-radius:12px;padding:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <strong style="font-size:13.5px;color:#581c87;">🍕 Canlı Kesir & Yüzde Çubuğu</strong>
                  <label style="font-size:12px;font-weight:700;">Payda:
                    <select id="m5-lab-payda" style="padding:3px 6px;border-radius:6px;font-weight:800;">
                      ${[2, 3, 4, 5, 6, 8, 10, 12, 20].map((p) => `<option value="${p}" ${p === 8 ? 'selected' : ''}>${p}</option>`).join('')}
                    </select>
                  </label>
                </div>
                <div id="m5-lab-kesir-cubuk" style="display:flex;height:36px;border:2px solid #6b21a8;border-radius:8px;overflow:hidden;cursor:pointer;"></div>
                <div id="m5-lab-kesir-bilgi" style="margin-top:7px;font-size:13px;font-weight:800;color:#4c1d95;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;"></div>
              </div>

              <!-- BİRİM KARELİ ALAN & ÇEVRE IZGARASI -->
              <div style="background:#ecfdf5;border:1.5px solid #6ee7b7;border-radius:12px;padding:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <strong style="font-size:13.5px;color:#065f46;">📏 Birim Kareli Alan & Çevre Izgarası</strong>
                  <button type="button" class="m5-btn m5-btn-ikincil" style="padding:3px 8px;font-size:11.5px;" id="m5-lab-izgara-temizle">Temizle</button>
                </div>
                <div style="font-size:11.5px;color:#047857;margin-bottom:6px;">Karelere tıklayarak boya; şeklin Alan ve Çevresi anında hesaplansın!</div>
                <div id="m5-lab-izgara" style="display:grid;grid-template-columns:repeat(10,1fr);gap:2px;background:#a7f3d0;padding:4px;border-radius:8px;user-select:none;"></div>
                <div id="m5-lab-izgara-bilgi" style="margin-top:7px;font-size:13px;font-weight:800;color:#064e3b;display:flex;justify-content:space-between;"></div>
              </div>
            </div>
          </aside>
        </div>

        <!-- SÜRÜKLENEBİLİR SANAL İLETKİ -->
        <div id="m5-sanal-iletki">${iletkiSVGUret()}</div>

        <!-- VELİ KARNESİ VE JSON YEDEKLEME MODALI -->
        <div class="m5-modal-arka" id="m5-veli-modal">
          <div class="m5-modal-kutu" id="m5-veli-icerik"></div>
        </div>
      `;
    },

    ustBariGuncelle() {
      document.getElementById('m5-seri-gosterge').textContent = `🔥 Seri: ${Durum.seri}`;
      document.getElementById('m5-rozet-gosterge').textContent = `🏅 Rozet: ${Durum.rozetler.length}`;
      document.getElementById('m5-btn-ses').textContent = Durum.sessiz ? '🔇 Sessiz' : '🔊 Ses Açık';
      const kok = document.getElementById('mat5-kok');
      kok.setAttribute('data-mat5-tema', Durum.gorselTema);
      document.querySelectorAll('[data-tema-sec]').forEach((b) => {
        b.classList.toggle('aktif', b.dataset.temaSec === Durum.gorselTema);
      });
    },

    fihristCiz() {
      const el = document.getElementById('m5-sol-fihrist');
      el.innerHTML = `<div style="font-weight:900;font-size:13.5px;padding:4px 6px;color:var(--m5-vurgu);">📘 Kitap Müfredat Fihristi (7 Tema)</div>` +
        MUFREDAT_TEMALARI.map((t) => {
          const temaSorular = TumSorular.filter((s) => s.temaNo === t.no);
          return `
            <div class="m5-tema-kart">
              <button type="button" class="m5-tema-baslik" data-fihrist-tema="${t.no}">
                <span>${t.ikon} ${t.baslik} <small style="display:block;font-weight:600;color:#64748b;">${t.sayfa}</small></span>
                <span style="background:#fff;padding:2px 7px;border-radius:99px;font-size:11.5px;">${temaSorular.length} Soru</span>
              </button>
              <div class="m5-altkonu-liste ${t.no <= 4 ? 'acik' : ''}" id="m5-fihrist-liste-${t.no}">
                ${t.altKonular.map((ak) => {
                  const adet = temaSorular.filter((s) => s.altKonu === ak).length;
                  return `<div class="m5-altkonu-item" data-altkonu-sec="${ak}" data-tema-no="${t.no}">
                    <span>• ${ak}</span>
                    ${adet > 0 ? `<b style="color:var(--m5-vurgu);">${adet}</b>` : ''}
                  </div>`;
                }).join('')}
              </div>
            </div>`;
        }).join('');

      el.querySelectorAll('[data-fihrist-tema]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const no = btn.dataset.fihristTema;
          document.getElementById(`m5-fihrist-liste-${no}`).classList.toggle('acik');
        });
      });

      el.querySelectorAll('[data-altkonu-sec]').forEach((item) => {
        item.addEventListener('click', () => {
          const ak = item.dataset.altkonuSec;
          const tNo = Number(item.dataset.temaNo);
          const hedef = TumSorular.find((s) => s.altKonu === ak) || TumSorular.find((s) => s.temaNo === tNo);
          if (hedef) {
            this.modDegistir('soru');
            this.soruYukle(hedef);
          } else {
            this.miniOzetModalGoster(tNo, ak);
          }
        });
      });
    },

    miniOzetModalGoster(temaNo, altKonu) {
      const tema = MUFREDAT_TEMALARI.find((t) => t.no === temaNo);
      if (!tema) return;
      const modal = document.getElementById('m5-veli-modal');
      const ic = document.getElementById('m5-veli-icerik');
      ic.innerHTML = `
        <h3 style="margin-top:0;">${tema.ikon} ${tema.baslik} — ${altKonu}</h3>
        <div class="m5-miniozet-kutu">${tema.miniOzet.icerik.replace(/\n/g, '<br>')}</div>
        <p style="font-size:13.5px;color:#475569;margin-top:12px;">Bu alt konunun PDF soru paketi (<code>tema${temaNo}_paket1.js</code>) eklendiğinde sorular burada otomatik listelenecek. Hemen şimdi PDF sayfasını çözmek istersen <b>📖 Canlı PDF Kitap Sahnesi</b> sekmesini kullanabilirsin!</p>
        <div style="text-align:right;margin-top:14px;">
          <button type="button" class="m5-btn m5-btn-ana" id="m5-ozet-kapat">Tamam</button>
        </div>`;
      modal.classList.add('acik');
      document.getElementById('m5-ozet-kapat').onclick = () => modal.classList.remove('acik');
    },

    modDegistir(yeniMod) {
      this.aktifMod = yeniMod;
      ['soru', 'harita', 'matbot', 'pdf'].forEach((m) => {
        document.getElementById(`m5-gorunum-${m}`).style.display = m === yeniMod ? 'block' : 'none';
      });
      document.querySelectorAll('[data-sahne-mod]').forEach((b) => {
        const aktifMi = b.dataset.sahneMod === yeniMod;
        b.className = `m5-btn ${aktifMi ? 'm5-btn-ana' : 'm5-btn-ikincil'}`;
      });
      if (yeniMod === 'harita') this.haritaGuncelle();
      if (yeniMod === 'matbot') this.matbotCiz();
    },

    soruYukle(soruNesnesi) {
      if (!soruNesnesi) return;
      // Üst çizim canvas'ı soru içi kapsayıcıya taşındıysa silinmemesi için güvenli üst kapsayıcıya park et
      const ustCanvasEl = document.getElementById('m5-soru-ust-canvas');
      const soruKapsayiciEl = document.getElementById('m5-soru-kapsayici');
      if (ustCanvasEl && soruKapsayiciEl && ustCanvasEl.parentElement !== soruKapsayiciEl) {
        soruKapsayiciEl.insertBefore(ustCanvasEl, soruKapsayiciEl.firstChild);
      }
      this.aktifSoru = soruNesnesi;
      const idx = TumSorular.findIndex((s) => s.id === soruNesnesi.id);
      if (idx >= 0) this.aktifSoruIndex = idx;

      this.ustCanvasMotor.temizle();
      const tema = MUFREDAT_TEMALARI.find((t) => t.no === soruNesnesi.temaNo) || MUFREDAT_TEMALARI[0];
      const ic = document.getElementById('m5-soru-ic');

      ic.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span style="background:var(--m5-vurgu);color:#fff;padding:4px 10px;border-radius:99px;font-size:12px;font-weight:800;">${tema.ikon} ${tema.no}. TEMA</span>
            <span style="background:var(--m5-vurgu-acik);color:var(--m5-vurgu);padding:4px 10px;border-radius:99px;font-size:12px;font-weight:800;">${soruNesnesi.altKonu}</span>
            <span style="color:#64748b;font-size:12px;font-weight:700;">${soruNesnesi.sayfaNo || ''}</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="m5-btn m5-btn-ikincil" id="m5-onceki-soru" ${this.aktifSoruIndex <= 0 ? 'disabled' : ''}>◀ Önceki</button>
            <button type="button" class="m5-btn m5-btn-ikincil" id="m5-sonraki-soru" ${this.aktifSoruIndex >= TumSorular.length - 1 ? 'disabled' : ''}>Sonraki ▶</button>
          </div>
        </div>

        ${soruNesnesi.svg || ''}
        <div class="m5-soru-metin">${soruNesnesi.metin}</div>

        <div class="m5-siklar-grid" id="m5-siklar-kutu">
          ${['A', 'B', 'C', 'D'].map((harf) => `
            <button type="button" class="m5-sik-btn" data-sik="${harf}">
              <span class="m5-sik-harf">${harf}</span>
              <span>${soruNesnesi.siklar[harf]}</span>
            </button>
          `).join('')}
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;position:relative;z-index:5;">
          <button type="button" class="m5-btn m5-btn-ikincil" id="m5-btn-cozum">💡 Adım Adım Çözümü Gör</button>
          ${typeof soruNesnesi.ikizUret === 'function' ? `<button type="button" class="m5-btn m5-btn-altin" id="m5-btn-ikiz">♾️ Bana Bunun İkizini Sor</button>` : ''}
          <button type="button" class="m5-btn m5-btn-ikincil" id="m5-btn-konuozeti">📘 1 Dk Mini Konu Özeti</button>
        </div>

        <div id="m5-geri-bildirim"></div>
        <div id="m5-cozum-alani" style="display:none;"></div>
        <div id="m5-adaptif-ozet" style="display:none;"></div>
      `;

      setTimeout(() => this.ustCanvasMotor.boyutEsitle(), 50);

      // Şık tıklama olayları
      ic.querySelectorAll('.m5-sik-btn').forEach((btn) => {
        btn.addEventListener('click', () => this.sikKontrolEt(btn.dataset.sik, btn));
      });

      const oncekiBtn = document.getElementById('m5-onceki-soru');
      const sonrakiBtn = document.getElementById('m5-sonraki-soru');
      if (oncekiBtn) oncekiBtn.onclick = () => { if (this.aktifSoruIndex > 0) this.soruYukle(TumSorular[this.aktifSoruIndex - 1]); };
      if (sonrakiBtn) sonrakiBtn.onclick = () => { if (this.aktifSoruIndex < TumSorular.length - 1) this.soruYukle(TumSorular[this.aktifSoruIndex + 1]); };

      document.getElementById('m5-btn-cozum').onclick = () => {
        const al = document.getElementById('m5-cozum-alani');
        if (al.style.display === 'none') {
          al.style.display = 'block';
          al.innerHTML = `
            <div class="m5-cozum-kutu">
              <strong style="display:block;margin-bottom:6px;">💡 Adım Adım Çözüm:</strong>
              ${soruNesnesi.cozumAdimlari.map((a) => `<div style="margin-bottom:4px;">${a.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')}</div>`).join('')}
            </div>`;
        } else {
          al.style.display = 'none';
        }
      };

      const ikizBtn = document.getElementById('m5-btn-ikiz');
      if (ikizBtn) {
        ikizBtn.onclick = () => {
          const yeniSoru = soruNesnesi.ikizUret();
          this.soruYukle(yeniSoru);
        };
      }

      document.getElementById('m5-btn-konuozeti').onclick = () => this.adaptifMiniOzetAc(tema);
    },

    adaptifMiniOzetAc(tema, otomatikMi = false) {
      const kutu = document.getElementById('m5-adaptif-ozet');
      if (!kutu) return;
      kutu.style.display = 'block';
      kutu.innerHTML = `
        <div class="m5-miniozet-kutu">
          <strong>📘 ${otomatikMi ? 'Birlikte Hatırlayalım! — ' : ''}1 Dakikalık Mini Konu Özeti: ${tema.miniOzet.baslik}</strong>
          <div style="margin-top:6px;">${tema.miniOzet.icerik.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>')}</div>
          ${typeof this.aktifSoru.ikizUret === 'function' ? `
            <div style="margin-top:10px;">
              <button type="button" class="m5-btn m5-btn-altin" id="m5-ozet-ikiz-btn">♾️ Şimdi Pekiştirme İkiz Sorusuyla Dene!</button>
            </div>` : ''}
        </div>`;
      const b = document.getElementById('m5-ozet-ikiz-btn');
      if (b) b.onclick = () => this.soruYukle(this.aktifSoru.ikizUret());
    },

    sikKontrolEt(secilenHarf, btnEl) {
      const s = this.aktifSoru;
      const bildirimEl = document.getElementById('m5-geri-bildirim');
      const tema = MUFREDAT_TEMALARI.find((t) => t.no === s.temaNo) || MUFREDAT_TEMALARI[0];
      if (!Durum.altKonuTakip[s.altKonu]) {
        Durum.altKonuTakip[s.altKonu] = { ustUsteYanlis: 0, toplamYanlis: 0, toplamDogru: 0 };
      }
      const takip = Durum.altKonuTakip[s.altKonu];

      if (secilenHarf === s.dogru) {
        document.querySelectorAll('.m5-sik-btn').forEach((b) => { b.disabled = true; });
        btnEl.classList.add('dogru');
        Durum.seri += 1;
        if (Durum.seri > Durum.enYuksekSeri) Durum.enYuksekSeri = Durum.seri;
        Durum.temaIstatistik[s.temaNo].dogru += 1;
        Durum.cozulenSoruIdleri[s.id] = true;
        takip.ustUsteYanlis = 0;
        takip.toplamDogru += 1;

        const yeniRozetler = rozetKontrolEt();
        durumKaydet();
        this.ustBariGuncelle();
        SesMotoru.dogruSesi();
        this.konfetiPatlat();

        const adTemiz = htmlKacis(Durum.ogrenciAdi);
        const tebrikMesajlari = [
          `Harikasın ${adTemiz}! Tam isabet! 🌟`,
          `Süpersin ${adTemiz}! Matematik zekân parlıyor! 🚀`,
          `Bravo ${adTemiz}! Adım adım çok sağlam gidiyorsun! 🏆`,
          `Müthiş çözüm ${adTemiz}! Tam bir matematik ustası! 🎯`
        ];
        const mesaj = tebrikMesajlari[Math.floor(Math.random() * tebrikMesajlari.length)];
        const rozetNotu = yeniRozetler.length ? `<div style="margin-top:6px;color:#b45309;">🏅 Yeni Rozet Kazandın: <b>${yeniRozetler.join(', ')}</b></div>` : '';

        bildirimEl.innerHTML = `
          <div class="m5-bildirim-kutu m5-bildirim-dogru">
            <div>✅ ${mesaj}</div>
            ${rozetNotu}
          </div>`;
      } else {
        btnEl.classList.add('yanlis');
        btnEl.disabled = true;
        Durum.seri = 0;
        Durum.temaIstatistik[s.temaNo].yanlis += 1;
        takip.ustUsteYanlis += 1;
        takip.toplamYanlis += 1;
        durumKaydet();
        this.ustBariGuncelle();
        SesMotoru.yanlisSesi();

        const adTemiz = htmlKacis(Durum.ogrenciAdi);
        const ipucu = (s.hataAnalizi && s.hataAnalizi[secilenHarf])
          ? s.hataAnalizi[secilenHarf]
          : `🕵️ Hata Dedektifi: Küçük bir işlem ya da okuma detayı kaçmış olabilir ${adTemiz}. Verilenleri tekrar kontrol edip diğer şıkları inceleyelim!`;

        bildirimEl.innerHTML = `
          <div class="m5-bildirim-kutu m5-bildirim-yanlis">
            <div>💛 Hiç sorun değil ${adTemiz}, her hata yeni bir keşiftir!</div>
            <div style="margin-top:5px;">${ipucu}</div>
          </div>`;

        // Üst üste 2 kez takıldığında Otomatik Eksik Giderme Döngüsü
        if (takip.ustUsteYanlis >= 2) {
          this.adaptifMiniOzetAc(tema, true);
        }
      }
    },

    konfetiPatlat() {
      const semboller = ['⭐', '🌟', '🎉', '✨', '🚀', '🏆'];
      for (let i = 0; i < 20; i++) {
        const el = document.createElement('div');
        el.className = 'm5-konfeti';
        el.textContent = semboller[i % semboller.length];
        el.style.left = `${35 + Math.random() * 30}vw`;
        el.style.top = `${35 + Math.random() * 20}vh`;
        el.style.setProperty('--dx', `${(Math.random() - 0.5) * 340}px`);
        el.style.setProperty('--dy', `${-100 - Math.random() * 220}px`);
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1300);
      }
    },

    haritaGuncelle() {
      const el = document.getElementById('m5-gorunum-harita');
      el.innerHTML = `
        <div style="max-width:920px;margin:0 auto 14px;background:#fff;padding:16px 20px;border-radius:16px;border:2px solid var(--m5-kenar);">
          <h2 style="margin:0 0 6px;font-size:20px;">🗺️ ${htmlKacis(Durum.ogrenciAdi)}’ın 7 Temalı Matematik Keşif Haritası</h2>
          <div style="font-size:14px;color:#475569;">Süre baskısı yok! Kendi hızında ilerle, soruları ve ikizlerini çözerek 7 temanın tamamında ustalaş.</div>
        </div>
        <div class="m5-harita-grid">
          ${MUFREDAT_TEMALARI.map((t) => {
            const ist = Durum.temaIstatistik[t.no] || { dogru: 0, yanlis: 0 };
            const paketSoruSayisi = TumSorular.filter((s) => s.temaNo === t.no).length;
            const toplamDeneme = ist.dogru + ist.yanlis;
            const basari = toplamDeneme > 0 ? Math.round((ist.dogru / toplamDeneme) * 100) : 0;
            return `
              <div class="m5-harita-kart">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="font-size:24px;">${t.ikon}</span>
                  <span style="font-size:12px;font-weight:800;color:#64748b;">${t.sayfa}</span>
                </div>
                <strong style="font-size:15px;">${t.baslik}</strong>
                <div style="font-size:12.5px;color:#475569;">${t.altKonular.length} Alt Konu • Yüklü Soru: <b>${paketSoruSayisi}</b></div>
                <div class="m5-ilerleme-cubuk"><div class="m5-ilerleme-ic" style="width:${basari}%;"></div></div>
                <div style="font-size:12.5px;font-weight:700;display:flex;justify-content:space-between;">
                  <span style="color:#16a34a;">✅ ${ist.dogru} Doğru</span>
                  <span>Başarı: %${basari}</span>
                </div>
                <button type="button" class="m5-btn m5-btn-ana" style="margin-top:auto;justify-content:center;" data-harita-basla="${t.no}">
                  ${paketSoruSayisi > 0 ? 'Keşfe Başla ▶' : '📘 Konu Özeti & PDF'}
                </button>
              </div>`;
          }).join('')}
        </div>`;

      el.querySelectorAll('[data-harita-basla]').forEach((b) => {
        b.onclick = () => {
          const tNo = Number(b.dataset.haritaBasla);
          const ilkSoru = TumSorular.find((s) => s.temaNo === tNo);
          if (ilkSoru) {
            this.modDegistir('soru');
            this.soruYukle(ilkSoru);
          } else {
            this.miniOzetModalGoster(tNo, MUFREDAT_TEMALARI[tNo - 1].altKonular[0]);
          }
        };
      });
    },

    matbotTemaFiltre: 0,

    matbotCiz() {
      const filtreli = this.matbotTemaFiltre === 0
        ? MATBOT_GOREVLERI
        : MATBOT_GOREVLERI.filter((g) => g.temaNo === this.matbotTemaFiltre);
      if (!filtreli.some((g) => g === MATBOT_GOREVLERI[this.matbotIndex])) {
        const ilkIdx = MATBOT_GOREVLERI.indexOf(filtreli[0]);
        this.matbotIndex = ilkIdx >= 0 ? ilkIdx : 0;
      }
      const gorev = MATBOT_GOREVLERI[this.matbotIndex] || MATBOT_GOREVLERI[0];
      const cozulenSayisi = MATBOT_GOREVLERI.filter((g) => Durum.matbotCozulen[g.id]).length;
      const el = document.getElementById('m5-gorunum-matbot');
      el.innerHTML = `
        <div class="m5-soru-sarmal" style="max-width:980px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <div>
              <span style="background:#f59e0b;color:#fff;padding:4px 10px;border-radius:99px;font-size:12px;font-weight:800;">🤖 ŞİMDİ ÖĞRETMEN SENSİN! (${cozulenSayisi}/${MATBOT_GOREVLERI.length} Tamamlandı)</span>
              <h3 style="margin:8px 0 2px;font-size:18px;">${gorev.baslik}</h3>
              <small style="color:#64748b;font-weight:700;">${gorev.temaEtiket}</small>
            </div>
          </div>

          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="m5-btn ${this.matbotTemaFiltre === 0 ? 'm5-btn-ana' : 'm5-btn-ikincil'}" style="padding:4px 9px;font-size:12px;" data-matbot-tema="0">Tümü (${MATBOT_GOREVLERI.length})</button>
            ${[1, 2, 3, 4, 5, 6, 7].map((tNo) => `
              <button type="button" class="m5-btn ${this.matbotTemaFiltre === tNo ? 'm5-btn-ana' : 'm5-btn-ikincil'}" style="padding:4px 9px;font-size:12px;" data-matbot-tema="${tNo}">${tNo}. Tema</button>
            `).join('')}
          </div>

          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:12px;padding-bottom:10px;border-bottom:1.5px solid #e2e8f0;">
            ${filtreli.map((g) => {
              const gIdx = MATBOT_GOREVLERI.indexOf(g);
              return `
                <button type="button" class="m5-btn ${gIdx === this.matbotIndex ? 'm5-btn-altin' : 'm5-btn-ikincil'}" style="padding:5px 10px;font-size:12px;" data-matbot-sec="${gIdx}">
                  Görev ${gIdx + 1} ${Durum.matbotCozulen[g.id] ? '✅' : ''}
                </button>`;
            }).join('')}
          </div>

          ${gorev.svg || ''}
          <div class="m5-soru-metin" style="font-size:15.5px;">${gorev.soruAciklama.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')}</div>

          <div id="m5-matbot-adimlar">
            ${gorev.adimlar.map((ad, idx) => `
              <div class="m5-matbot-adim" data-adim-idx="${idx}">🔎 ${ad.metin}</div>
            `).join('')}
          </div>
          <div id="m5-matbot-geri"></div>
        </div>`;

      el.querySelectorAll('[data-matbot-tema]').forEach((b) => {
        b.onclick = () => {
          this.matbotTemaFiltre = Number(b.dataset.matbotTema);
          this.matbotCiz();
        };
      });

      el.querySelectorAll('[data-matbot-sec]').forEach((b) => {
        b.onclick = () => {
          this.matbotIndex = Number(b.dataset.matbotSec);
          this.matbotCiz();
        };
      });

      el.querySelectorAll('[data-adim-idx]').forEach((adimEl) => {
        adimEl.onclick = () => {
          const ad = gorev.adimlar[Number(adimEl.dataset.adimIdx)];
          const geri = document.getElementById('m5-matbot-geri');
          if (!ad.hataliMi) {
            adimEl.classList.add('temiz');
            SesMotoru.yanlisSesi();
            geri.innerHTML = `<div class="m5-bildirim-kutu" style="background:#f1f5f9;border:2px solid #94a3b8;">🤖 <b>MatBot:</b> "${ad.ipucu}"</div>`;
          } else {
            adimEl.classList.add('bulundu');
            SesMotoru.kutucukTikSesi(true);
            geri.innerHTML = `
              <div class="m5-miniozet-kutu">
                <strong>🎯 ${ad.duzeltmeSorusu}</strong>
                <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
                  ${ad.duzeltmeSecenekleri.map((sec, sIdx) => `
                    <button type="button" class="m5-btn m5-btn-ikincil" style="text-align:left;padding:10px 12px;" data-duzelt-idx="${sIdx}">
                      ${sec.metin}
                    </button>`).join('')}
                </div>
              </div>`;

            geri.querySelectorAll('[data-duzelt-idx]').forEach((dBtn) => {
              dBtn.onclick = () => {
                const sec = ad.duzeltmeSecenekleri[Number(dBtn.dataset.duzeltIdx)];
                if (sec.dogru) {
                  Durum.matbotCozulen[gorev.id] = true;
                  rozetKontrolEt();
                  durumKaydet();
                  this.ustBariGuncelle();
                  SesMotoru.dogruSesi();
                  this.konfetiPatlat();
                  const sonrakiIdx = (this.matbotIndex + 1) < MATBOT_GOREVLERI.length ? (this.matbotIndex + 1) : 0;
                  geri.innerHTML = `
                    <div class="m5-bildirim-kutu m5-bildirim-dogru">
                      <div>🏆 <b>Teşekkürler Öğretmenim ${htmlKacis(Durum.ogrenciAdi)}!</b> MatBot hatasını sayende düzeltti ve kuralı öğrendi!</div>
                      <button type="button" class="m5-btn m5-btn-ana" id="m5-matbot-siradaki" style="margin-top:8px;">Sıradaki MatBot Görevine Geç ▶</button>
                    </div>`;
                  document.getElementById('m5-matbot-siradaki').onclick = () => {
                    this.matbotIndex = sonrakiIdx;
                    this.matbotTemaFiltre = 0;
                    this.matbotCiz();
                  };
                } else {
                  SesMotoru.yanlisSesi();
                  dBtn.style.background = '#ffe4e6';
                }
              };
            });
          }
        };
      });
    },

    labCiz() {
      // 1) Kesir / Yüzde Çubuğu
      const cubuk = document.getElementById('m5-lab-kesir-cubuk');
      const bilgi = document.getElementById('m5-lab-kesir-bilgi');
      cubuk.replaceChildren();
      for (let i = 0; i < this.kesirPayda; i++) {
        const dilim = document.createElement('div');
        const aktif = this.kesirBoyali.has(i);
        dilim.style.flex = '1';
        dilim.style.background = aktif ? '#8b5cf6' : '#ffffff';
        dilim.style.borderRight = i < this.kesirPayda - 1 ? '1.5px solid #6b21a8' : 'none';
        dilim.onclick = () => {
          if (this.kesirBoyali.has(i)) this.kesirBoyali.delete(i);
          else this.kesirBoyali.add(i);
          this.labCiz();
        };
        cubuk.appendChild(dilim);
      }
      const pay = this.kesirBoyali.size;
      const ondalik = (pay / this.kesirPayda).toFixed(3).replace(/\.?0+$/, '').replace('.', ',');
      const yuzde = Math.round((pay / this.kesirPayda) * 1000) / 10;
      bilgi.innerHTML = `
        <span>Kesir: <b>${pay}/${this.kesirPayda}</b></span>
        <span>Ondalık: <b>${ondalik}</b></span>
        <span>Yüzde: <b>%${String(yuzde).replace('.', ',')}</b></span>`;

      // 2) Birim Kareli Alan & Çevre Izgarası (10x8)
      const izgara = document.getElementById('m5-lab-izgara');
      if (!izgara.children.length) {
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 10; c++) {
            const key = `${r},${c}`;
            const h = document.createElement('div');
            h.dataset.key = key;
            h.style.aspectRatio = '1 / 1';
            h.style.borderRadius = '3px';
            h.style.cursor = 'pointer';
            h.onclick = () => {
              if (this.izgaraSecili.has(key)) this.izgaraSecili.delete(key);
              else this.izgaraSecili.add(key);
              this.izgaraHesapla();
            };
            izgara.appendChild(h);
          }
        }
        // Başlangıçta örnek 4x3 dikdörtgen boyalı gelsin
        for (let r = 2; r < 5; r++) for (let c = 3; c < 7; c++) this.izgaraSecili.add(`${r},${c}`);
      }
      this.izgaraHesapla();
    },

    izgaraHesapla() {
      const izgara = document.getElementById('m5-lab-izgara');
      Array.from(izgara.children).forEach((h) => {
        const secili = this.izgaraSecili.has(h.dataset.key);
        h.style.background = secili ? '#10b981' : '#ffffff';
      });
      const alan = this.izgaraSecili.size;
      let cevre = 0;
      this.izgaraSecili.forEach((key) => {
        const [r, c] = key.split(',').map(Number);
        [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([nr, nc]) => {
          if (!this.izgaraSecili.has(`${nr},${nc}`)) cevre += 1;
        });
      });
      document.getElementById('m5-lab-izgara-bilgi').innerHTML = `
        <span>Alan: <b>${alan} birim kare</b></span>
        <span>Çevre: <b>${cevre} birim</b></span>`;
    },

    iletkiBagla() {
      const iletki = document.getElementById('m5-sanal-iletki');
      const svg = document.getElementById('m5-iletki-svg');
      const slider = document.getElementById('m5-iletki-aci');
      const derYazi = document.getElementById('m5-iletki-derece');

      let surukleniyor = false;
      let farkX = 0, farkY = 0;

      iletki.addEventListener('pointerdown', (e) => {
        if (e.target.closest('#m5-iletki-panel')) return;
        surukleniyor = true;
        iletki.setPointerCapture(e.pointerId);
        const r = iletki.getBoundingClientRect();
        farkX = e.clientX - r.left;
        farkY = e.clientY - r.top;
      });
      iletki.addEventListener('pointermove', (e) => {
        if (!surukleniyor) return;
        iletki.style.left = `${e.clientX - farkX}px`;
        iletki.style.top = `${e.clientY - farkY}px`;
      });
      iletki.addEventListener('pointerup', () => { surukleniyor = false; });

      const dondur = (aci) => {
        svg.style.transformOrigin = '160px 155px';
        svg.style.transform = `rotate(${aci}deg)`;
        derYazi.textContent = `${aci}°`;
      };
      slider.addEventListener('input', () => dondur(slider.value));
      document.getElementById('m5-iletki-sifirla').onclick = () => { slider.value = 0; dondur(0); };
      document.getElementById('m5-iletki-kapat').onclick = () => iletki.classList.remove('acik');
    },

    veliKarnesiAc() {
      const modal = document.getElementById('m5-veli-modal');
      const ic = document.getElementById('m5-veli-icerik');

      let topD = 0, topY = 0;
      MUFREDAT_TEMALARI.forEach((t) => {
        topD += Durum.temaIstatistik[t.no].dogru;
        topY += Durum.temaIstatistik[t.no].yanlis;
      });
      const genelYuzde = topD + topY > 0 ? Math.round((topD / (topD + topY)) * 100) : 0;

      const tekrarOnerilen = Object.entries(Durum.altKonuTakip)
        .filter(([, v]) => v.toplamYanlis > 0 && v.toplamYanlis >= v.toplamDogru)
        .map(([ad, v]) => `${ad} (${v.toplamDogru} D / ${v.toplamYanlis} Y)`);

      let sinavOzetHtml = '';
      try {
        const sinavHam = localStorage.getItem('mat5_sinav_ussu_v2');
        if (sinavHam) {
          const sv = JSON.parse(sinavHam) || {};
          const tkList = Object.values(sv.testKayitlari || {});
          const bitenler = tkList.filter((x) => x && x.tamamlandi && typeof x.puan === 'number');
          const ortPuan = bitenler.length ? Math.round(bitenler.reduce((t, x) => t + x.puan, 0) / bitenler.length) : null;
          const havuzSayi = Object.keys(sv.tekrarHavuzu || {}).length;
          sinavOzetHtml = `
            <div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:10px 14px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px;">
              <span>📊 <b>Tamamlanan Sınav:</b> ${bitenler.length} / 92</span>
              <span>🏆 <b>Sınav Ortalaması:</b> ${ortPuan !== null ? `${ortPuan} / 100` : '—'}</span>
              <span>⭐ <b>Tekrar Havuzu:</b> ${havuzSayi} Soru</span>
              <span>🤖 <b>MatBot Görevleri:</b> ${Object.keys(Durum.matbotCozulen || {}).length} / ${MATBOT_GOREVLERI.length}</span>
            </div>`;
        }
      } catch (_) {}

      ic.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <h2 style="margin:0;font-size:20px;">👨‍👦 Veli Gelişim Karnesi — ${htmlKacis(Durum.ogrenciAdi)}</h2>
          <button type="button" class="m5-btn m5-btn-ikincil" id="m5-veli-kapat">✕ Kapat</button>
        </div>
        ${sinavOzetHtml}

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin-bottom:14px;">
          <div style="background:#eff6ff;padding:12px;border-radius:12px;">
            <div style="font-size:12px;color:#475569;">Toplam Doğru / Çözüm</div>
            <strong style="font-size:20px;color:#1d4ed8;">${topD} / ${topD + topY}</strong>
          </div>
          <div style="background:#ecfdf5;padding:12px;border-radius:12px;">
            <div style="font-size:12px;color:#475569;">Genel Başarı Yüzdesi</div>
            <strong style="font-size:20px;color:#059669;">%${genelYuzde}</strong>
          </div>
          <div style="background:#fef3c7;padding:12px;border-radius:12px;">
            <div style="font-size:12px;color:#475569;">En Yüksek Doğru Serisi</div>
            <strong style="font-size:20px;color:#b45309;">🔥 ${Durum.enYuksekSeri}</strong>
          </div>
          <div style="background:#faf5ff;padding:12px;border-radius:12px;">
            <div style="font-size:12px;color:#475569;">Kazanılan Rozetler</div>
            <strong style="font-size:20px;color:#6d28d9;">🏅 ${Durum.rozetler.length}</strong>
          </div>
        </div>

        <table style="width:100%;border-collapse:collapse;font-size:13.5px;margin-bottom:14px;">
          <thead>
            <tr style="background:#f1f5f9;text-align:left;">
              <th style="padding:8px;">Tema</th>
              <th style="padding:8px;">Doğru</th>
              <th style="padding:8px;">Yanlış</th>
              <th style="padding:8px;">Başarı</th>
            </tr>
          </thead>
          <tbody>
            ${MUFREDAT_TEMALARI.map((t) => {
              const st = Durum.temaIstatistik[t.no];
              const top = st.dogru + st.yanlis;
              const yz = top > 0 ? Math.round((st.dogru / top) * 100) : 0;
              return `<tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:8px;font-weight:700;">${t.ikon} ${t.baslik}</td>
                <td style="padding:8px;color:#16a34a;font-weight:800;">${st.dogru}</td>
                <td style="padding:8px;color:#e11d48;font-weight:700;">${st.yanlis}</td>
                <td style="padding:8px;font-weight:800;">${top > 0 ? `%${yz}` : '-'}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>

        <div style="background:#fff7ed;border:1.5px solid #fdba74;border-radius:12px;padding:12px;margin-bottom:14px;font-size:13.5px;">
          <strong>📌 Tekrar Edilmesi Önerilen Alt Konular:</strong>
          <div style="margin-top:4px;color:#7c2d12;">
            ${tekrarOnerilen.length ? tekrarOnerilen.join(' • ') : 'Harika! Şu an için kritik eksik görünen bir alt konu bulunmuyor.'}
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;align-items:center;border-top:1.5px solid #e2e8f0;padding-top:14px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="m5-btn m5-btn-ana" id="m5-json-indir">📦 Yedek İndir (.json)</button>
            <label class="m5-btn m5-btn-ikincil" style="cursor:pointer;">
              📂 Yedek Yükle (.json)
              <input type="file" id="m5-json-yukle" accept="application/json,.json" style="display:none;"/>
            </label>
          </div>
          <button type="button" class="m5-btn" style="background:#fee2e2;color:#991b1b;" id="m5-veri-sifirla">🗑️ İstatistikleri Sıfırla</button>
        </div>`;

      modal.classList.add('acik');
      document.getElementById('m5-veli-kapat').onclick = () => modal.classList.remove('acik');

      document.getElementById('m5-json-indir').onclick = () => {
        let sinavVerisi = null;
        try {
          const sHam = localStorage.getItem('mat5_sinav_ussu_v2');
          if (sHam) sinavVerisi = JSON.parse(sHam);
        } catch (_) {}
        const birlesikYedek = {
          yedekSurumu: 2,
          yedekTarihi: new Date().toISOString(),
          durum: Durum,
          sinavUssu: sinavVerisi
        };
        const veriStr = JSON.stringify(birlesikYedek, null, 2);
        const blob = new Blob([veriStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const tarih = new Date().toISOString().slice(0, 10);
        const dosyaAdTemiz = String(Durum.ogrenciAdi || 'Ogrenci').replace(/[^a-zA-Z0-9ğüşöçıİĞÜŞÖÇ_-]/g, '_');
        a.href = url;
        a.download = `Matematik5_TamYedek_${dosyaAdTemiz}_${tarih}.json`;
        a.click();
        URL.revokeObjectURL(url);
      };

      document.getElementById('m5-json-yukle').onchange = (e) => {
        const dosya = e.target.files && e.target.files[0];
        if (!dosya) return;
        const ok = new FileReader();
        ok.onload = () => {
          try {
            const yuklenen = JSON.parse(ok.result);
            const yeniDurum = (yuklenen && yuklenen.durum && yuklenen.durum.temaIstatistik)
              ? yuklenen.durum
              : (yuklenen && yuklenen.temaIstatistik ? yuklenen : null);
            if (!yeniDurum) {
              alert('Geçerli bir Matematik 5 .json yedek dosyası seçilmedi.');
              return;
            }
            Object.assign(Durum, yeniDurum);
            durumKaydet();
            if (yuklenen && yuklenen.sinavUssu && typeof yuklenen.sinavUssu === 'object') {
              localStorage.setItem('mat5_sinav_ussu_v2', JSON.stringify(yuklenen.sinavUssu));
            } else {
              // Eski v1 yedeği yüklendiyse sınav üssünün yeniden göç etmesini sağla
              localStorage.removeItem('mat5_sinav_ussu_v2');
            }
            location.reload();
          } catch (_) {
            alert('Geçerli bir .json yedek dosyası seçilmedi.');
          }
        };
        ok.readAsText(dosya);
      };

      document.getElementById('m5-veri-sifirla').onclick = () => {
        if (!confirm('Tüm çözülen soru istatistikleri, 92 sınav puanı, Tekrar Havuzu ve rozetler sıfırlansın mı?')) return;
        localStorage.removeItem(KAYIT_ANAHTARI);
        localStorage.removeItem('mat5_sinav_ussu_v2');
        location.reload();
      };
    },

    olaylariBagla() {
      // Öğrenci adı
      const adInput = document.getElementById('m5-ogrenci-adi');
      adInput.addEventListener('input', () => {
        Durum.ogrenciAdi = adInput.value.trim() || 'Şampiyon';
        durumKaydet();
      });

      // 3 Görsel Tema seçimi
      document.querySelectorAll('[data-tema-sec]').forEach((b) => {
        b.addEventListener('click', () => {
          Durum.gorselTema = b.dataset.temaSec;
          durumKaydet();
          this.ustBariGuncelle();
        });
      });

      // Ses aç/kapat
      document.getElementById('m5-btn-ses').onclick = () => {
        Durum.sessiz = !Durum.sessiz;
        SesMotoru.sessiz = Durum.sessiz;
        durumKaydet();
        this.ustBariGuncelle();
      };

      // Sol fihrist & Sağ panel aç/kapat
      document.getElementById('m5-btn-fihrist').onclick = () => {
        document.getElementById('m5-sol-fihrist').classList.toggle('kapali');
        setTimeout(() => this.ustCanvasMotor.boyutEsitle(), 240);
      };
      document.getElementById('m5-btn-sagpanel').onclick = () => {
        document.getElementById('m5-sag-panel').classList.toggle('kapali');
        setTimeout(() => {
          this.ustCanvasMotor.boyutEsitle();
          this.sagCanvasMotor.boyutEsitle();
        }, 240);
      };

      // Sol sahne mod geçişleri
      document.querySelectorAll('[data-sahne-mod]').forEach((b) => {
        b.addEventListener('click', () => this.modDegistir(b.dataset.sahneMod));
      });

      // Üst şeffaf soru kalemi
      const ustKalemBtn = document.getElementById('m5-btn-ustkalem');
      const ustCanvas = document.getElementById('m5-soru-ust-canvas');
      const ustArac = document.getElementById('m5-ustkalem-aracCubugu');
      ustKalemBtn.onclick = () => {
        this.ustCizimAcik = !this.ustCizimAcik;
        ustCanvas.classList.toggle('cizim-aktif', this.ustCizimAcik);
        ustArac.style.display = this.ustCizimAcik ? 'flex' : 'none';
        ustKalemBtn.textContent = this.ustCizimAcik ? '✏️ Soru Üstü Kalem: Açık' : '✏️ Soru Üstü Kalem: Kapalı';
        ustKalemBtn.className = `m5-btn ${this.ustCizimAcik ? 'm5-btn-altin' : 'm5-btn-ikincil'}`;
        this.ustCanvasMotor.boyutEsitle();
      };
      document.getElementById('m5-btn-usttemizle').onclick = () => this.ustCanvasMotor.temizle();
      document.getElementById('m5-ust-geri').onclick = () => this.ustCanvasMotor.geriAl();
      document.querySelectorAll('[data-ust-renk]').forEach((b) => {
        b.onclick = () => {
          this.ustCanvasMotor.ayar.mod = 'kalem';
          this.ustCanvasMotor.ayar.renk = b.dataset.ustRenk;
        };
      });
      document.querySelectorAll('[data-ust-mod]').forEach((b) => {
        b.onclick = () => {
          this.ustCanvasMotor.ayar.mod = b.dataset.ustMod;
          if (b.dataset.ustMod === 'fosforlu') this.ustCanvasMotor.ayar.renk = '#eab308';
        };
      });

      // İletki aç/kapat
      const iletkiToggle = () => document.getElementById('m5-sanal-iletki').classList.toggle('acik');
      document.getElementById('m5-btn-iletki-ac').onclick = iletkiToggle;
      document.getElementById('m5-lab-iletki-btn').onclick = iletkiToggle;

      // Sağ panel sekmeleri
      document.querySelectorAll('[data-sag-sekme]').forEach((b) => {
        b.onclick = () => {
          const hedef = b.dataset.sagSekme;
          document.querySelectorAll('[data-sag-sekme]').forEach((x) => x.classList.toggle('aktif', x === b));
          ['islem', 'defter', 'lab'].forEach((k) => {
            document.getElementById(`m5-sag-${k}`).style.display = k === hedef ? 'flex' : 'none';
          });
          if (hedef === 'defter') setTimeout(() => this.sagCanvasMotor.boyutEsitle(), 40);
        };
      });

      // Akıllı 4 İşlem kontrolleri
      const ifadeInput = document.getElementById('m5-islem-ifade');
      const dizCalistir = () => dortIslemSahnesiUret(ifadeInput.value, document.getElementById('m5-islem-defter'), document.getElementById('m5-islem-durum'));
      document.getElementById('m5-btn-islemdiz').onclick = dizCalistir;
      ifadeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
          e.preventDefault();
          dizCalistir();
        }
      });
      document.querySelectorAll('[data-hazir-islem]').forEach((b) => {
        b.onclick = () => {
          ifadeInput.value = b.dataset.hazirIslem;
          dizCalistir();
        };
      });

      // Sağ karalama tahtası araçları
      document.querySelectorAll('[data-sag-renk]').forEach((b) => {
        b.onclick = () => {
          this.sagCanvasMotor.ayar.mod = 'kalem';
          this.sagCanvasMotor.ayar.renk = b.dataset.sagRenk;
        };
      });
      document.querySelectorAll('[data-sag-mod]').forEach((b) => {
        b.onclick = () => {
          this.sagCanvasMotor.ayar.mod = b.dataset.sagMod;
          if (b.dataset.sagMod === 'fosforlu') this.sagCanvasMotor.ayar.renk = '#facc15';
        };
      });
      document.getElementById('m5-sag-geri').onclick = () => this.sagCanvasMotor.geriAl();
      document.getElementById('m5-sag-temizle').onclick = () => this.sagCanvasMotor.temizle();
      document.getElementById('m5-sag-zemin').onclick = (e) => {
        const sarmal = document.getElementById('m5-karalama-sarmal');
        sarmal.classList.toggle('kareli');
        e.currentTarget.textContent = sarmal.classList.contains('kareli') ? '▦ Kareli' : '⬜ Boş';
      };

      // Görsel Lab olayları
      document.getElementById('m5-lab-payda').onchange = (e) => {
        this.kesirPayda = Number(e.target.value);
        this.kesirBoyali = new Set([0]);
        this.labCiz();
      };
      document.getElementById('m5-lab-izgara-temizle').onclick = () => {
        this.izgaraSecili.clear();
        this.izgaraHesapla();
      };

      // Canlı PDF Kitap Sahnesi
      document.getElementById('m5-pdf-dosya').onchange = (e) => {
        const dosya = e.target.files && e.target.files[0];
        if (!dosya) return;
        if (this.pdfUrl) URL.revokeObjectURL(this.pdfUrl);
        this.pdfUrl = URL.createObjectURL(dosya);
        document.getElementById('m5-pdf-sahne').innerHTML = `<embed src="${this.pdfUrl}" type="application/pdf" width="100%" height="100%"/>`;
      };

      document.querySelectorAll('[data-pdf-sik]').forEach((btn) => {
        btn.onclick = () => {
          const secilen = btn.dataset.pdfSik;
          const tNo = Number(document.getElementById('m5-pdf-tema').value);
          const sNoInput = document.getElementById('m5-pdf-soruno');
          const sNo = String(sNoInput.value).trim();
          const anahtarMetin = document.getElementById('m5-pdf-anahtar').value.toUpperCase();
          const bildirim = document.getElementById('m5-pdf-bildirim');

          const harita = {};
          anahtarMetin.split(/[,;\s]+/).forEach((parca) => {
            const m = parca.match(/^(\d+)[:\-=]?([ABCD])$/);
            if (m) harita[m[1]] = m[2];
          });

          if (!harita[sNo]) {
            bildirim.innerHTML = `<div class="m5-miniozet-kutu" style="margin-bottom:8px;padding:8px 12px;">ℹ️ ${sNo}. soru için cevap anahtarı kutusuna <b>${sNo}:B</b> gibi doğru şıkkı yazarsan otomatik kontrol edebilirim!</div>`;
            return;
          }

          if (harita[sNo] === secilen) {
            Durum.seri += 1;
            if (Durum.seri > Durum.enYuksekSeri) Durum.enYuksekSeri = Durum.seri;
            Durum.temaIstatistik[tNo].dogru += 1;
            rozetKontrolEt();
            durumKaydet();
            this.ustBariGuncelle();
            SesMotoru.dogruSesi();
            this.konfetiPatlat();
            bildirim.innerHTML = `<div class="m5-bildirim-kutu m5-bildirim-dogru" style="margin-bottom:8px;padding:8px 12px;">✅ Harika ${htmlKacis(Durum.ogrenciAdi)}! PDF Soru ${sNo} (${secilen}) DOĞRU! Sıradaki soruya geçebilirsin.</div>`;
            sNoInput.value = Number(sNo) + 1;
          } else {
            Durum.seri = 0;
            Durum.temaIstatistik[tNo].yanlis += 1;
            durumKaydet();
            this.ustBariGuncelle();
            SesMotoru.yanlisSesi();
            bildirim.innerHTML = `<div class="m5-bildirim-kutu m5-bildirim-yanlis" style="margin-bottom:8px;padding:8px 12px;">💛 PDF Soru ${sNo} için <b>${secilen}</b> şıkkı doğru görünmüyor ${htmlKacis(Durum.ogrenciAdi)}. İşlemini sağ panelde kontrol edip tekrar dene!</div>`;
          }
        };
      });

      // Veli Karnesi modalı
      document.getElementById('m5-btn-veli').onclick = () => this.veliKarnesiAc();
      document.getElementById('m5-veli-modal').addEventListener('click', (e) => {
        if (e.target.id === 'm5-veli-modal') e.currentTarget.classList.remove('acik');
      });
    }
  };

  window.Mat5Uygulama = Uygulama;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Uygulama.baslat());
  } else {
    Uygulama.baslat();
  }
})();
/* ============================================================================
 * EKRAN YERLEŞİMİ, KOPYASIZ OPTİK ŞIKLAR, SABİT ÇİZİM HİZASI VE PUAN DİSİPLİNİ
 * motor_ve_tahta.js dosyasının en altına eklenir.
 * ============================================================================ */
(function () {
  'use strict';

  const KAYIT_ANAHTARI = 'mat5_maarif_kesif_ussu_v1';

  function kayitliCozulenleriAl() {
    try {
      const ham = localStorage.getItem(KAYIT_ANAHTARI);
      if (ham) return (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
    } catch (_) {}
    return {};
  }

  function tekEkranStilYukle() {
    if (document.getElementById('mat5-tek-ekran-zirhi')) return;
    const st = document.createElement('style');
    st.id = 'mat5-tek-ekran-zirhi';
    st.textContent = `
      /* 1) ÜST BARLAR: TEK SATIR KOMPAKT YÜKSEKLİK */
      .m5-ustbar { padding: 5px 12px !important; gap: 8px !important; }
      .m5-sahne-sekmeler { padding: 5px 12px !important; gap: 6px !important; }
      .m5-sahne-sekmeler .m5-btn { padding: 5px 10px !important; font-size: 12px !important; }
      .m5-sahne-icerik { padding: 8px 12px !important; container-type: inline-size; }

      /* 2) SOL FİHRİST: GÖRÜNÜR KAYDIRMA ÇUBUĞU VE TAM KAPANMA */
      .m5-fihrist {
        width: 258px !important;
        min-width: 258px !important;
        height: 100% !important;
        min-height: 0 !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
        padding: 8px 8px 28px 8px !important;
        gap: 6px !important;
        flex-shrink: 0 !important;
      }
      .m5-fihrist::-webkit-scrollbar { width: 7px; }
      .m5-fihrist::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 99px; }
      .m5-fihrist::-webkit-scrollbar-thumb { background: #94a3b8; border-radius: 99px; }
      .m5-fihrist::-webkit-scrollbar-thumb:hover { background: #64748b; }
      .m5-fihrist.kapali { display: none !important; margin-left: 0 !important; }

      .m5-tema-kart { flex-shrink: 0 !important; overflow: visible !important; border-radius: 11px !important; }
      .m5-tema-baslik { padding: 7px 10px !important; font-size: 12.5px !important; border-radius: 9.5px !important; }
      .m5-altkonu-liste.acik {
        display: flex !important;
        padding: 5px 7px !important;
        gap: 2px !important;
        border-top: 1px solid var(--m5-kenar);
        border-radius: 0 0 9.5px 9.5px;
      }
      .m5-altkonu-item { padding: 4px 7px !important; font-size: 11.8px !important; line-height: 1.3 !important; }

      #m5-fihrist-kulakcik {
        position: absolute; left: 0; top: 50%; transform: translateY(-50%); z-index: 25;
        background: var(--m5-vurgu); color: #fff; border: none; border-radius: 0 10px 10px 0;
        padding: 10px 7px; font-weight: 800; font-size: 12px; cursor: pointer;
        box-shadow: 3px 3px 12px rgba(15,23,42,0.18);
        writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.5px; display: none;
      }
      #m5-fihrist-kulakcik.gorunur { display: block; }

      .m5-sag-panel { width: 380px !important; min-width: 335px !important; }
      .m5-sag-panel.kapali { display: none !important; margin-right: 0 !important; }

      /* 3) SORU SAHNESİ: SOL ÜSTE SABİTLİ GÖRSEL (ÇİZİM VE İLETKİ KAYMAZ) */
      #m5-gorunum-soru .m5-soru-sarmal {
        max-width: 1360px !important; width: 100% !important;
        padding: 10px 14px !important; border-radius: 15px !important;
      }
      #m5-ustkalem-aracCubugu { padding: 4px 10px !important; margin-bottom: 6px !important; z-index: 16 !important; }
      #m5-soru-ic > div:not(.m5-soru-split) {
        padding: 5px 9px !important; margin-bottom: 8px !important;
        border-radius: 10px !important; position: relative !important; z-index: 15 !important;
      }

      .m5-soru-split {
        display: grid;
        grid-template-columns: minmax(0, 1.18fr) minmax(305px, 0.88fr);
        gap: 14px;
        align-items: start !important;
      }
      .m5-soru-split.gorsel-tam { grid-template-columns: 1fr !important; }

      .m5-soru-sol-sutun {
        position: relative;
        background: #ffffff;
        border: 1.5px solid #e2e8f0;
        border-radius: 12px;
        padding: 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start !important;
        max-height: calc(100vh - 172px);
        overflow: auto;
      }
      .m5-soru-split.gorsel-tam .m5-soru-sol-sutun { max-height: none; }
      .m5-soru-sol-sutun .m5-kitap-kart-sarmal {
        margin-bottom: 0 !important; width: 100%;
        display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
      }
      .m5-soru-sol-sutun .m5-kitap-kart-sarmal img {
        max-width: 100% !important;
        max-height: calc(100vh - 192px) !important;
        width: auto !important; height: auto !important;
        object-fit: contain !important;
        border: none !important; box-shadow: none !important;
        padding: 2px !important; margin: 0 auto !important; background: #ffffff !important;
      }
      .m5-soru-split.gorsel-tam .m5-kitap-kart-sarmal img { max-height: 76vh !important; }
      .m5-soru-sol-sutun .soru-svg { max-height: calc(100vh - 315px) !important; margin: 0 auto 8px !important; }
      .m5-soru-sol-sutun .m5-soru-metin { font-size: 15px !important; line-height: 1.48 !important; margin-bottom: 4px !important; width: 100%; }

      .m5-gorsel-buyut-btn {
        position: absolute; top: 7px; right: 7px; z-index: 15;
        background: rgba(15,23,42,0.72); color: #fff; border: none; border-radius: 7px;
        padding: 3px 8px; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .m5-gorsel-buyut-btn:hover { background: #0f172a; }

      /* 4) SAĞ SÜTUN VE KOPYASIZ 4'LÜ OPTİK ŞIK DÜZENİ */
      .m5-soru-sag-sutun {
        position: relative; z-index: 15;
        display: flex; flex-direction: column; gap: 8px;
        max-height: calc(100vh - 172px);
      }
      .m5-sag-ust-bilgi { margin-bottom: 0 !important; padding-bottom: 6px; border-bottom: 1.5px solid #e2e8f0; }
      .m5-sag-ust-bilgi .m5-btn { padding: 4px 9px !important; font-size: 12px !important; }

      .m5-soru-sag-sutun .m5-siklar-grid { gap: 8px !important; margin-bottom: 0 !important; }
      .m5-soru-sag-sutun .m5-siklar-grid.optik-mod {
        grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
      }
      .m5-soru-sag-sutun .m5-sik-btn {
        padding: 8px 11px !important; font-size: 14px !important;
        border-radius: 11px !important; gap: 8px !important; min-height: 44px;
      }
      .m5-soru-sag-sutun .m5-siklar-grid.optik-mod .m5-sik-btn {
        justify-content: center !important; padding: 9px 6px !important; gap: 6px !important;
      }
      .m5-soru-sag-sutun .m5-sik-harf { width: 28px !important; height: 28px !important; font-size: 14px !important; }

      .m5-aksiyon-satir { gap: 6px !important; }
      .m5-aksiyon-satir .m5-btn { padding: 6px 10px !important; font-size: 12.2px !important; }
      #m5-btn-cozum { background: #dbeafe !important; color: #1e3a8a !important; border-color: #93c5fd !important; }

      .m5-sag-bildirim-akisi {
        flex: 1; min-height: 0; overflow-y: auto;
        display: flex; flex-direction: column; gap: 6px; padding-right: 2px;
      }
      .m5-sag-bildirim-akisi .m5-bildirim-kutu,
      .m5-sag-bildirim-akisi .m5-cozum-kutu,
      .m5-sag-bildirim-akisi .m5-miniozet-kutu {
        margin-top: 0 !important; padding: 9px 12px !important;
        font-size: 13.5px !important; line-height: 1.46 !important; border-radius: 11px !important;
      }

      @container (max-width: 650px) {
        .m5-soru-split { grid-template-columns: 1fr; }
        .m5-soru-sol-sutun { max-height: 42vh; }
        .m5-soru-sol-sutun .m5-kitap-kart-sarmal img { max-height: 39vh !important; }
        .m5-soru-sag-sutun { max-height: none; }
      }
    `;
    document.head.appendChild(st);
  }

  function yamayiUygula() {
    const app = window.Mat5Uygulama;
    if (!app || app._tekEkranYamasiKuruldu) return;
    app._tekEkranYamasiKuruldu = true;

    tekEkranStilYukle();

    const ACIK_TEMALAR = new Set([1]);
    let ilkFihristCizimi = true;

    // 1) FİHRİST ÇİZİMİ
    const orjFihristCiz = app.fihristCiz.bind(app);
    app.fihristCiz = function () {
      if (app.aktifSoru && app.aktifSoru.temaNo) {
        ACIK_TEMALAR.add(Number(app.aktifSoru.temaNo));
      }
      orjFihristCiz();

      const fihristEl = document.getElementById('m5-sol-fihrist');
      if (!fihristEl) return;

      for (let tNo = 1; tNo <= 7; tNo++) {
        const liste = document.getElementById(`m5-fihrist-liste-${tNo}`);
        if (liste) {
          liste.classList.toggle('acik', ilkFihristCizimi ? tNo === 1 : ACIK_TEMALAR.has(tNo));
        }
      }
      ilkFihristCizimi = false;

      fihristEl.querySelectorAll('[data-fihrist-tema]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const no = Number(btn.dataset.fihristTema);
          const liste = document.getElementById(`m5-fihrist-liste-${no}`);
          if (liste && liste.classList.contains('acik')) ACIK_TEMALAR.add(no);
          else ACIK_TEMALAR.delete(no);
        });
      });

      const baslikDiv = fihristEl.firstElementChild;
      if (baslikDiv && !baslikDiv.querySelector('#m5-fihrist-ic-kapat')) {
        baslikDiv.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:3px 4px;font-weight:900;font-size:13px;color:var(--m5-vurgu);flex-shrink:0;';
        baslikDiv.innerHTML = `
          <span>📘 Müfredat Fihristi</span>
          <button type="button" id="m5-fihrist-ic-kapat" class="m5-btn m5-btn-ikincil" style="padding:3px 8px;font-size:11.5px;" title="Fihristi Kapat">◀ Gizle</button>
        `;
        document.getElementById('m5-fihrist-ic-kapat').onclick = () => app.fihristDurumAyarla(true);
      }
    };

    // 2) PUAN VE SERİ DİSİPLİNİ (MÜKERRER PUAN ŞİŞMESİNİ ÖNLER)
    const orjSikKontrolEt = app.sikKontrolEt.bind(app);
    app.sikKontrolEt = function (secilenHarf, btnEl) {
      const s = app.aktifSoru;
      if (!s) return;
      const oncedenCozulmus = Boolean(kayitliCozulenleriAl()[s.id]);

      if (oncedenCozulmus && secilenHarf === s.dogru) {
        document.querySelectorAll('.m5-sik-btn').forEach((b) => { b.disabled = true; });
        btnEl.classList.add('dogru');
        const bildirimEl = document.getElementById('m5-geri-bildirim');
        if (bildirimEl) {
          bildirimEl.innerHTML = `
            <div class="m5-bildirim-kutu m5-bildirim-dogru">
              ✅ Doğru cevap! (Bu soruyu daha önce çözdüğün için Veli Karnesi ve Seri puanına ikinci kez eklenmedi. Yeni puan için sıradaki soruya veya <b>♾️ İkiz Soruya</b> geçebilirsin!)
            </div>`;
        }
        return;
      }

      orjSikKontrolEt(secilenHarf, btnEl);

      // Doğru bilindiyse üstteki hızlı soru numarası kutusunu anında yeşile çevir
      if (secilenHarf === s.dogru) {
        const hizliBtn = document.querySelector(`[data-hizli-soru="${s.id}"]`);
        if (hizliBtn && !hizliBtn.textContent.includes('✓')) {
          hizliBtn.textContent = `${s.soruNo}✓`;
          hizliBtn.style.borderColor = '#22c55e';
        }
      }
    };

    // 3) SORU SAHNESİ: İKİ SÜTUN + KOPYASIZ OPTİK ŞIKLAR + KORUMALI ÇÖZÜM BUTONU
    const orjSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      orjSoruYukle(soruNesnesi);

      const ic = document.getElementById('m5-soru-ic');
      if (!ic || ic.querySelector('.m5-soru-split')) return;

      const ustSatir = ic.firstElementChild;
      const kitapGorsel = ic.querySelector('.m5-kitap-kart-sarmal');
      const svgEl = ic.querySelector('.soru-svg');
      const metinEl = ic.querySelector('.m5-soru-metin');
      const siklarEl = document.getElementById('m5-siklar-kutu');
      const cozumBtn = document.getElementById('m5-btn-cozum');
      const aksiyonSatiri = cozumBtn ? cozumBtn.parentElement : null;
      const geriEl = document.getElementById('m5-geri-bildirim');
      const cozumAlaniEl = document.getElementById('m5-cozum-alani');
      const ozetEl = document.getElementById('m5-adaptif-ozet');

      // Kitap görseli olan sorularda şık metinlerini gizle (kopya vermesin, optik A-B-C-D olsun)
      if (kitapGorsel && siklarEl) {
        siklarEl.classList.add('optik-mod');
        siklarEl.querySelectorAll('.m5-sik-btn').forEach((btn) => {
          const harf = btn.dataset.sik;
          btn.innerHTML = `<span class="m5-sik-harf">${harf}</span><span>Şıkkı</span>`;
        });
      }

      // Daha önce çözülmüş bir soruysa ufak bilgi rozeti göster
      if (soruNesnesi && kayitliCozulenleriAl()[soruNesnesi.id] && geriEl) {
        geriEl.innerHTML = `<div style="font-size:12px;font-weight:700;color:#15803d;background:#f0fdf4;border:1px solid #bbf7d0;padding:5px 10px;border-radius:8px;">✓ Bu soruyu daha önce doğru çözdün.</div>`;
      }

      // Çözüm açıldığında henüz cevaplanmadıysa şıkları kilitle (cevaba bakıp bedava seri kasılmasın)
      if (cozumBtn && soruNesnesi) {
        const orjCozumClick = cozumBtn.onclick;
        cozumBtn.onclick = (e) => {
          const cevaplanmisMi = Array.from(document.querySelectorAll('.m5-sik-btn')).some((b) => b.classList.contains('dogru'));
          const oncedenTamam = Boolean(kayitliCozulenleriAl()[soruNesnesi.id]);

          if (orjCozumClick) orjCozumClick(e);

          if (!cevaplanmisMi && !oncedenTamam && cozumAlaniEl && cozumAlaniEl.style.display !== 'none') {
            document.querySelectorAll('.m5-sik-btn').forEach((b) => {
              b.disabled = true;
              if (b.dataset.sik === soruNesnesi.dogru) b.classList.add('dogru');
            });
            if (geriEl) {
              geriEl.innerHTML = `
                <div class="m5-miniozet-kutu">
                  📘 Çözümü inceledin! Şimdi kuralı kavradığını kanıtlayıp puan kazanmak için <b>♾️ Bana Bunun İkizini Sor</b> butonuna tıkla!
                </div>`;
            }
          }
        };
      }

      const splitEl = document.createElement('div');
      splitEl.className = 'm5-soru-split';

      const solSutun = document.createElement('div');
      solSutun.className = 'm5-soru-sol-sutun';

      const sagSutun = document.createElement('div');
      sagSutun.className = 'm5-soru-sag-sutun';

      if (kitapGorsel) {
        const buyutBtn = document.createElement('button');
        buyutBtn.type = 'button';
        buyutBtn.className = 'm5-gorsel-buyut-btn';
        buyutBtn.textContent = '🔍 Büyüt';
        buyutBtn.onclick = () => {
          const tamMi = splitEl.classList.toggle('gorsel-tam');
          buyutBtn.textContent = tamMi ? '🗕 Yan Yana Gör' : '🔍 Büyüt';
          if (app.ustCanvasMotor) setTimeout(() => app.ustCanvasMotor.boyutEsitle(), 40);
        };
        solSutun.appendChild(buyutBtn);
        solSutun.appendChild(kitapGorsel);
        if (metinEl) metinEl.style.display = 'none';
      } else {
        if (svgEl) solSutun.appendChild(svgEl);
        if (metinEl) solSutun.appendChild(metinEl);
      }

      if (ustSatir) {
        ustSatir.classList.add('m5-sag-ust-bilgi');
        sagSutun.appendChild(ustSatir);
      }
      if (siklarEl) sagSutun.appendChild(siklarEl);
      if (aksiyonSatiri) {
        aksiyonSatiri.classList.add('m5-aksiyon-satir');
        sagSutun.appendChild(aksiyonSatiri);
      }

      const bildirimAkisi = document.createElement('div');
      bildirimAkisi.className = 'm5-sag-bildirim-akisi';
      if (geriEl) bildirimAkisi.appendChild(geriEl);
      if (cozumAlaniEl) bildirimAkisi.appendChild(cozumAlaniEl);
      if (ozetEl) bildirimAkisi.appendChild(ozetEl);
      sagSutun.appendChild(bildirimAkisi);

      splitEl.appendChild(solSutun);
      splitEl.appendChild(sagSutun);
      ic.appendChild(splitEl);

      if (app.ustCanvasMotor) {
        setTimeout(() => app.ustCanvasMotor.boyutEsitle(), 50);
      }
    };

    // 4) FİHRİST AÇ / KAPAT KONTROLLERİ
    app.fihristDurumAyarla = function (kapatilsinMi) {
      const fihristEl = document.getElementById('m5-sol-fihrist');
      const ustBtn = document.getElementById('m5-btn-fihrist');
      const kulakcik = document.getElementById('m5-fihrist-kulakcik');
      if (!fihristEl) return;

      const kapali = typeof kapatilsinMi === 'boolean'
        ? kapatilsinMi
        : !fihristEl.classList.contains('kapali');

      fihristEl.classList.toggle('kapali', kapali);
      if (ustBtn) {
        ustBtn.textContent = kapali ? '📚 Fihristi Aç' : '📚 Fihristi Kapat';
        ustBtn.classList.toggle('aktif', !kapali);
      }
      if (kulakcik) kulakcik.classList.toggle('gorunur', kapali);

      try { localStorage.setItem('mat5_fihrist_kapali', kapali ? '1' : '0'); } catch (_) {}
      if (app.ustCanvasMotor) setTimeout(() => app.ustCanvasMotor.boyutEsitle(), 60);
    };

    function sahneKontrolleriniBagla() {
      const govde = document.querySelector('.m5-govde');
      if (govde && !document.getElementById('m5-fihrist-kulakcik')) {
        const kulak = document.createElement('button');
        kulak.type = 'button';
        kulak.id = 'm5-fihrist-kulakcik';
        kulak.title = 'Müfredat Fihristini Aç';
        kulak.textContent = '📚 Fihrist ▸';
        kulak.onclick = () => app.fihristDurumAyarla(false);
        govde.appendChild(kulak);
      }

      const ustBtn = document.getElementById('m5-btn-fihrist');
      if (ustBtn) ustBtn.onclick = () => app.fihristDurumAyarla();

      const kalemArac = document.getElementById('m5-ustkalem-aracCubugu');
      if (kalemArac && kalemArac.lastElementChild) {
        kalemArac.lastElementChild.textContent = '(Sorunun üstüne çizebilir, sağdan doğrudan şık seçebilirsin)';
      }

      let kayitliKapali = false;
      try { kayitliKapali = localStorage.getItem('mat5_fihrist_kapali') === '1'; } catch (_) {}
      app.fihristDurumAyarla(kayitliKapali);
      app.fihristCiz();
      if (app.aktifSoru) app.soruYukle(app.aktifSoru);
    }

    if (app.hazir) {
      sahneKontrolleriniBagla();
    } else {
      const orjBaslat = app.baslat.bind(app);
      app.baslat = function () {
        orjBaslat();
        sahneKontrolleriniBagla();
      };
    }
  }

  yamayiUygula();
})();