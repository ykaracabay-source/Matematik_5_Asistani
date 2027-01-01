/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - 1. TEMA PAKET 1 (TEST 1–9 | 90 SORU | s. 8–35)
 * Konular: Nokta-Doğru-Işın, Eş Doğru Parçaları, Çember-Daire, Dikme-Paralel,
 *          Açı Çeşitleri ve Açı Ölçme, Bir Açıya Eş Açı Çizme
 * Dosya: tema1_paket1.js
 * ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. MİNİ KONU ÖZETİ LATEX SEMBOL TEMİZLEYİCİ ($0^\circ$ -> 0° DÜZELTMESİ)
   * -------------------------------------------------------------------------- */
  function sembolleriTemizle(metin) {
    if (!metin) return '';
    return String(metin)
      .replace(/\\text\{([^}]*)\}/g, '$1')
      .replace(/\^\\circ/g, '°')
      .replace(/\\times/g, '×')
      .replace(/\\div/g, '÷')
      .replace(/\\%/g, '%')
      .replace(/\$/g, '');
  }

  /* --------------------------------------------------------------------------
   * 2. KONU BAZLI 6 ADET VEKTÖREL SVG İKİZ SORU ÜRETİCİSİ
   * -------------------------------------------------------------------------- */
  function rastgeleSec(dizi) {
    return dizi[Math.floor(Math.random() * dizi.length)];
  }

  function benzersizDegerUret(deger, kullanilan) {
    const ham = String(deger);
    const kesir = ham.match(/^(\d+)\/(\d+)$/);
    if (kesir) {
      let pay = Number(kesir[1]);
      const payda = kesir[2];
      for (let i = 1; i <= 25; i++) {
        const aday = `${pay + i}/${payda}`;
        if (!kullanilan.has(aday)) return aday;
      }
    }
    const sayiEslesme = ham.match(/^([^0-9-]*)(\d[\d\s]*)(.*)$/);
    if (sayiEslesme) {
      const onEk = sayiEslesme[1];
      const boslukluMu = /\s/.test(sayiEslesme[2]);
      const temel = Number(sayiEslesme[2].replace(/\s+/g, ''));
      const sonEk = sayiEslesme[3];
      const adim = temel >= 1000 && temel % 100 === 0 ? 200 : (sonEk.includes('°') || onEk.includes('%') ? 5 : 2);
      const farklar = [adim, -adim, adim * 2, -adim * 2, adim * 3, 1, -1, 3, 7, 11];
      for (const f of farklar) {
        const yeniSayi = temel + f;
        if (yeniSayi <= 0) continue;
        if (onEk.includes('%') && yeniSayi > 100) continue;
        const formatli = boslukluMu ? String(yeniSayi).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(yeniSayi);
        const aday = `${onEk}${formatli}${sonEk}`;
        if (!kullanilan.has(aday)) return aday;
      }
    }
    let sayac = 2;
    while (kullanilan.has(`${ham} (${sayac})`)) sayac++;
    return `${ham} (${sayac})`;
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

  // İkiz Üretici 1: Nokta, Doğru, Doğru Parçası ve Işın Sembolleri
  function ikizNoktaDogruIsin() {
    const ciftler = [['K', 'L'], ['P', 'R'], ['M', 'N'], ['T', 'S'], ['D', 'E']];
    const [H1, H2] = rastgeleSec(ciftler);
    const mod = rastgeleSec(['isin_sol', 'isin_sag', 'parca', 'dogru']);

    let cizim = '';
    let soruKok = '';
    let secenekler = [];
    let cozum = [];

    if (mod === 'isin_sol') {
      cizim = `
        <svg viewBox="0 0 380 110" class="soru-svg">
          <defs><marker id="ikOk1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#1d4ed8"/></marker></defs>
          <line x1="295" y1="55" x2="75" y2="55" stroke="#1d4ed8" stroke-width="3.2" marker-end="url(#ikOk1)"/>
          <circle cx="125" cy="55" r="4.5" fill="#0f172a"/>
          <circle cx="295" cy="55" r="4.5" fill="#dc2626"/>
          <text x="125" y="82" text-anchor="middle" font-weight="800" font-size="16">${H1}</text>
          <text x="295" y="82" text-anchor="middle" font-weight="800" font-size="16">${H2}</text>
        </svg>`;
      soruKok = `Yukarıda verilen geometrik şeklin sembolle doğru gösterimi aşağıdakilerden hangisidir?`;
      secenekler = [
        { deger: `[${H2}${H1}`, dogruMu: true },
        { deger: `[${H1}${H2}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Işın sembolünde kapalı köşeli parantez "[" her zaman BAŞLANGIÇ noktasına konur! Ok ${H1} tarafına uzandığı için başlangıç noktası ${H2}’dir.` },
        { deger: `[${H1}${H2}]`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: İki tarafı da kapalı "[${H1}${H2}]" doğru parçası demektir; oysa sol uçta sonsuza giden ok var!` },
        { deger: `${H1}${H2}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Parantezsiz "${H1}${H2}" iki ucu da sonsuza giden doğru gösterimidir.` }
      ];
      cozum = [
        `1. Şeklin sağ ucu **${H2}** noktasında sabit (kapalı), sol ucu ise **${H1}** yönünde sonsuza uzanmaktadır.`,
        `2. Bir ucu kapalı, diğer ucu sonsuza giden şekil **ışındır** ve önce başlangıç noktası yazılır: **[${H2}${H1}**.`
      ];
    } else if (mod === 'isin_sag') {
      cizim = `
        <svg viewBox="0 0 380 110" class="soru-svg">
          <defs><marker id="ikOk2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#1d4ed8"/></marker></defs>
          <line x1="85" y1="55" x2="305" y2="55" stroke="#1d4ed8" stroke-width="3.2" marker-end="url(#ikOk2)"/>
          <circle cx="85" cy="55" r="4.5" fill="#dc2626"/>
          <circle cx="255" cy="55" r="4.5" fill="#0f172a"/>
          <text x="85" y="82" text-anchor="middle" font-weight="800" font-size="16">${H1}</text>
          <text x="255" y="82" text-anchor="middle" font-weight="800" font-size="16">${H2}</text>
        </svg>`;
      soruKok = `Yukarıda verilen ışının sembolle gösterimi aşağıdakilerden hangisidir?`;
      secenekler = [
        { deger: `[${H1}${H2}`, dogruMu: true },
        { deger: `[${H2}${H1}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Başlangıç noktası ${H1} olduğu için önce ${H1} harfi yazılmalıdır.` },
        { deger: `[${H1}${H2}]`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Sağ uçta ok bulunduğu için ${H2} tarafı kapatılmaz.` },
        { deger: `${H1}${H2}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: "${H1}${H2}" iki ucu sonsuza giden doğru sembolüdür.` }
      ];
      cozum = [
        `1. Işın **${H1}** noktasından başlayıp **${H2}** yönünde sonsuza gitmektedir.`,
        `2. Başlangıç noktası köşeli parantezle kapatılır: **[${H1}${H2}**.`
      ];
    } else if (mod === 'parca') {
      const bas = rastgeleSec([1, 2, 3]);
      const boy = rastgeleSec([4, 5, 6]);
      const bit = bas + boy;
      cizim = `
        <svg viewBox="0 0 400 125" class="soru-svg">
          <rect x="25" y="62" width="350" height="38" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          ${Array.from({ length: 11 }, (_, i) => {
            const x = 45 + i * 31;
            return `<line x1="${x}" y1="62" x2="${x}" y2="74" stroke="#0f172a" stroke-width="1.8"/><text x="${x}" y="91" text-anchor="middle" font-size="12" font-weight="800">${i}</text>`;
          }).join('')}
          <line x1="${45 + bas * 31}" y1="36" x2="${45 + bit * 31}" y2="36" stroke="#dc2626" stroke-width="3.5"/>
          <circle cx="${45 + bas * 31}" cy="36" r="4.5" fill="#dc2626"/>
          <circle cx="${45 + bit * 31}" cy="36" r="4.5" fill="#dc2626"/>
          <text x="${45 + bas * 31}" y="24" text-anchor="middle" font-weight="800" font-size="14">${H1}</text>
          <text x="${45 + bit * 31}" y="24" text-anchor="middle" font-weight="800" font-size="14">${H2}</text>
        </svg>`;
      soruKok = `Cetvel üzerinde çizilen [${H1}${H2}] doğru parçasının uzunluğu |${H1}${H2}| kaç santimetredir?`;
      secenekler = [
        { deger: `${boy} cm`, dogruMu: true },
        { deger: `${bit} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Doğru parçası 0 noktasından değil ${bas} cm noktasından başlıyor! ${bit} - ${bas} işlemini yapmalısın.` },
        { deger: `${boy + 1} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Çizgi sayılarını değil aralık sayısını saymalısın: ${bit} - ${bas} = ${boy} cm.` },
        { deger: `${bit + bas} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Uç noktaları toplamak yerine birbirinden çıkarmalısın (${bit} - ${bas}).` }
      ];
      cozum = [
        `1. **${H1}** noktası **${bas} cm**, **${H2}** noktası **${bit} cm** hizasındadır.`,
        `2. Uzunluk farkı: **|${H1}${H2}| = ${bit} - ${bas} = ${boy} cm** bulunur.`
      ];
    } else {
      cizim = `
        <svg viewBox="0 0 380 110" class="soru-svg">
          <defs><marker id="ikOk3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>
          <line x1="190" y1="55" x2="315" y2="55" stroke="#059669" stroke-width="3.2" marker-end="url(#ikOk3)"/>
          <line x1="190" y1="55" x2="65" y2="55" stroke="#059669" stroke-width="3.2" marker-end="url(#ikOk3)"/>
          <circle cx="120" cy="55" r="4" fill="#0f172a"/><circle cx="260" cy="55" r="4" fill="#0f172a"/>
          <text x="120" y="82" text-anchor="middle" font-weight="800" font-size="16">${H1}</text>
          <text x="260" y="82" text-anchor="middle" font-weight="800" font-size="16">${H2}</text>
        </svg>`;
      soruKok = `İki ucu da sınırsız uzayan yukarıdaki geometrik şeklin sembolle gösterimi hangisidir?`;
      secenekler = [
        { deger: `${H1}${H2}`, dogruMu: true },
        { deger: `[${H1}${H2}]`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Köşeli parantez "[${H1}${H2}]" iki ucu sınırlı doğru parçasını gösterir.` },
        { deger: `[${H1}${H2}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: "[${H1}${H2}" yalnızca tek ucu sonsuza giden ışın sembolüdür.` },
        { deger: `|${H1}${H2}|`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: "|${H1}${H2}|" uzunluk sembolüdür; doğrunun uzunluğu ölçülemez.` }
      ];
      cozum = [
        `1. Her iki uçta da ok bulunduğu için şekil **doğrudur**.`,
        `2. Doğrular parantez koymadan **${H1}${H2}** (veya üzerinde çift yönlü ok ile) gösterilir.`
      ];
    }

    const { siklar, dogru, hataAnalizi } = siklariKaristir(secenekler);
    return {
      id: 'ikiz_t1_ndi_' + Date.now(),
      temaNo: 1,
      altKonu: 'Nokta, Doğru, Doğru Parçası ve Işın',
      sayfaNo: '♾️ İkiz Soru • Test 1–2',
      zorluk: 'İkiz Pekiştirme',
      metin: soruKok,
      svg: cizim,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: cozum,
      ikizUret: ikizNoktaDogruIsin
    };
  }

  // İkiz Üretici 2: Eş Doğru Parçaları ve Doğrusal Duraklar
  function ikizEsDogruParcalari() {
    if (Math.random() < 0.5) {
      const km = rastgeleSec([32, 38, 42, 45]);
      const ln = rastgeleSec([28, 34, 36]);
      const lm = rastgeleSec([12, 14, 16, 18]);
      const kn = km + ln - lm;
      const svg = `
        <svg viewBox="0 0 410 115" class="soru-svg">
          <line x1="45" y1="58" x2="365" y2="58" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
          ${[['K', 65], ['L', 165], ['M', 255], ['N', 345]].map(([h, x]) => `
            <circle cx="${x}" cy="58" r="6" fill="#dc2626"/>
            <text x="${x}" y="86" text-anchor="middle" font-weight="900" font-size="16">${h}</text>
          `).join('')}
          <text x="205" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">|KM| = ${km} m  •  |LN| = ${ln} m  •  |KN| = ${kn} m</text>
        </svg>`;
      const { siklar, dogru, hataAnalizi } = siklariKaristir([
        { deger: `${lm}`, dogruMu: true },
        { deger: `${kn - km}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${kn} - ${km} = ${kn - km} m uzunluğu |MN| aralığıdır! |LM| için ${ln}’den ${kn - km}’i çıkarmalısın.` },
        { deger: `${kn - ln}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${kn} - ${ln} = ${kn - ln} m uzunluğu |KL| aralığıdır!` },
        { deger: `${km - ln + 10}`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Ortadaki |LM| bölgesi hem |KM| hem |LN| içinde sayıldığı için (${km} + ${ln}) - ${kn} işlemini yapabilirsin.` }
      ]);
      return {
        id: 'ikiz_t1_es_' + Date.now(),
        temaNo: 1,
        altKonu: 'Eş Doğru Parçaları',
        sayfaNo: '♾️ İkiz Soru • Test 3',
        zorluk: 'İkiz Pekiştirme',
        metin: `Aynı doğrusal hat üzerindeki K, L, M ve N duraklarında |KM| = ${km} m, |LN| = ${ln} m ve |KN| = ${kn} m’dir. Buna göre |LM| kaç metredir?`,
        svg,
        siklar,
        dogru,
        hataAnalizi,
        cozumAdimlari: [
          `1. Toplam uzunluktan |KM|’yi çıkarırsak |MN| kalır: **${kn} - ${km} = ${kn - km} m**.`,
          `2. |LN| uzunluğundan |MN|’yi çıkaralım: **|LM| = ${ln} - ${kn - km} = ${lm} m** bulunur.`
        ],
        ikizUret: ikizEsDogruParcalari
      };
    }

    // Kareli zeminde (dx, dy) eş doğru parçası
    const [dx, dy] = rastgeleSec([[2, 3], [1, 3], [2, 4], [3, 4]]);
    const s = 22, ox = 35, oy = 18;
    let iz = '';
    for (let c = 0; c <= 14; c++) iz += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + 6 * s}" stroke="#fed7aa" stroke-width="1"/>`;
    for (let r = 0; r <= 6; r++) iz += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + 14 * s}" y2="${oy + r * s}" stroke="#fed7aa" stroke-width="1"/>`;
    const cizParca = (c1, r1, c2, r2, ad1, ad2, renk) => `
      <line x1="${ox + c1 * s}" y1="${oy + r1 * s}" x2="${ox + c2 * s}" y2="${oy + r2 * s}" stroke="${renk}" stroke-width="3"/>
      <circle cx="${ox + c1 * s}" cy="${oy + r1 * s}" r="3.5" fill="#0f172a"/><circle cx="${ox + c2 * s}" cy="${oy + r2 * s}" r="3.5" fill="#0f172a"/>
      <text x="${ox + c1 * s - 6}" y="${oy + r1 * s - 5}" font-size="12" font-weight="800">${ad1}</text>
      <text x="${ox + c2 * s + 5}" y="${oy + r2 * s + 12}" font-size="12" font-weight="800">${ad2}</text>`;
    const svg = `<svg viewBox="0 0 385 170" class="soru-svg">${iz}
      ${cizParca(1, 1, 1 + dx, 1 + dy, 'A', 'B', '#0284c7')}
      ${cizParca(5, 5, 5 + dy, 5 - dx, 'C', 'D', '#059669')}
      ${cizParca(10, 1, 10 + dx, 1 + dy - 1, 'E', 'F', '#dc2626')}
      ${cizParca(1, 5, 5, 5, 'K', 'L', '#7c3aed')}
    </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: '[AB] ile [CD]', dogruMu: true },
      { deger: '[AB] ile [EF]', dogruMu: false, ipucu: `🕵️ Hata Dedektifi: [AB] yatay-dikey (${dx} br, ${dy} br) giderken [EF] (${dx} br, ${dy - 1} br) gidiyor; dikeyde 1 birim eksik!` },
      { deger: '[CD] ile [KL]', dogruMu: false, ipucu: `🕵️ Hata Dedektifi: [KL] düz 4 birim iken [CD] eğik (${dy} br, ${dx} br) uzanıyor.` },
      { deger: '[EF] ile [KL]', dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Uç noktaların yatay ve dikey birim farklarını karşılaştırmalısın.` }
    ]);
    return {
      id: 'ikiz_t1_eskare_' + Date.now(),
      temaNo: 1,
      altKonu: 'Eş Doğru Parçaları',
      sayfaNo: '♾️ İkiz Soru • Test 3',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Kareli zeminde verilen doğru parçalarından hangileri birbirine eş uzunluktadır?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. **[AB]** doğru parçası **${dx} birim yatay, ${dy} birim dikey** uzanmaktadır.`,
        `2. **[CD]** doğru parçası ise **${dy} birim yatay, ${dx} birim dikey** uzanır. Yatay-dikey sayıları aynı (${dx} ve ${dy}) olduğundan **|AB| = |CD|** olur.`
      ],
      ikizUret: ikizEsDogruParcalari
    };
  }

  // İkiz Üretici 3: Çember ve Daire (Yarıçap, Çap, Pergel Açıklığı)
  function ikizCemberDaire() {
    const bas = rastgeleSec([1, 2, 3]);
    const r = rastgeleSec([4, 5, 6, 7]);
    const bit = bas + r;
    const cap = 2 * r;
    const svg = `
      <svg viewBox="0 0 400 155" class="soru-svg">
        <rect x="20" y="98" width="360" height="38" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        ${Array.from({ length: 11 }, (_, i) => {
          const x = 40 + i * 32;
          return `<line x1="${x}" y1="98" x2="${x}" y2="110" stroke="#0f172a" stroke-width="1.8"/><text x="${x}" y="128" text-anchor="middle" font-size="12" font-weight="800">${i}</text>`;
        }).join('')}
        <!-- Pergel -->
        <line x1="${40 + (bas + bit) * 16}" y1="26" x2="${40 + bas * 32}" y2="96" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
        <line x1="${40 + (bas + bit) * 16}" y1="26" x2="${40 + bit * 32}" y2="96" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
        <circle cx="${40 + (bas + bit) * 16}" cy="24" r="8" fill="#334155"/>
      </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${cap} cm`, dogruMu: true },
      { deger: `${r} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Pergelin açıklığı (${bit} - ${bas} = ${r} cm) çemberin YARIÇAPIDIR! Soruda ÇAP (R = 2 × r) soruluyor.` },
      { deger: `${bit * 2} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Pergelin sol ucu 0’da değil ${bas} cm üzerinde! Önce ${bit} - ${bas} = ${r} cm yarıçapı bulmalısın.` },
      { deger: `${cap + 2} cm`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Yarıçap ${bit} - ${bas} = ${r} cm ve çap 2 × ${r} = ${cap} cm olur.` }
    ]);
    return {
      id: 'ikiz_t1_cmb_' + Date.now(),
      temaNo: 1,
      altKonu: 'Çember ve Daire',
      sayfaNo: '♾️ İkiz Soru • Test 4–5',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Yukarıdaki pergelin kolları arasındaki açıklık değiştirilmeden çizilecek çemberin çap uzunluğu (R) kaç santimetredir?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. Pergelin uçları cetvelde **${bas} cm** ve **${bit} cm** üzerindedir; açıklık yarıçapı verir: **r = ${bit} - ${bas} = ${r} cm**.`,
        `2. Çap uzunluğu yarıçapın 2 katıdır: **R = 2 × ${r} = ${cap} cm**.`
      ],
      ikizUret: ikizCemberDaire
    };
  }

  // İkiz Üretici 4: Bir Doğruya Dikme ve Paralel Çizme
  function ikizDikmeParalel() {
    const s = 24, ox = 45, oy = 18;
    const pSutun = rastgeleSec([5, 6, 7, 8]);
    let iz = '';
    for (let c = 0; c <= 12; c++) iz += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + 6 * s}" stroke="#cbd5e1" stroke-width="1"/>`;
    for (let r = 0; r <= 6; r++) iz += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + 12 * s}" y2="${oy + r * s}" stroke="#cbd5e1" stroke-width="1"/>`;

    const noktalar = [
      { ad: 'K', c: pSutun - 2 },
      { ad: 'L', c: pSutun - 1 },
      { ad: 'M', c: pSutun },
      { ad: 'N', c: pSutun + 2 }
    ];
    const svg = `<svg viewBox="0 0 385 180" class="soru-svg">${iz}
      <line x1="${ox + 10}" y1="${oy + 5 * s}" x2="${ox + 12 * s - 10}" y2="${oy + 5 * s}" stroke="#0f172a" stroke-width="2.8"/>
      <text x="${ox + 12 * s - 2}" y="${oy + 5 * s + 5}" font-weight="800" font-size="14">d</text>
      <circle cx="${ox + pSutun * s}" cy="${oy + 1 * s}" r="4.5" fill="#dc2626"/>
      <text x="${ox + pSutun * s + 7}" y="${oy + 1 * s + 4}" font-weight="800" font-size="14" fill="#dc2626">P</text>
      ${noktalar.map((n) => `
        <circle cx="${ox + n.c * s}" cy="${oy + 5 * s}" r="4" fill="#1d4ed8"/>
        <text x="${ox + n.c * s}" y="${oy + 5 * s + 18}" text-anchor="middle" font-weight="800" font-size="13">${n.ad}</text>
      `).join('')}
    </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: 'M noktası', dogruMu: true },
      { deger: 'K noktası', dogruMu: false, ipucu: '🕵️ Hata Dedektifi: En kısa doğru parçası DİKMEDİR. K noktası P’nin 2 birim solunda kalıyor!' },
      { deger: 'L noktası', dogruMu: false, ipucu: '🕵️ Hata Dedektifi: L noktası P’nin 1 birim solundadır; tam dikey çizgiyi takip etmelisin.' },
      { deger: 'N noktası', dogruMu: false, ipucu: '🕵️ Hata Dedektifi: N noktası P’nin 2 birim sağında kaldığı için eğik çizgi oluşturur.' }
    ]);
    return {
      id: 'ikiz_t1_dik_' + Date.now(),
      temaNo: 1,
      altKonu: 'Bir Doğruya Dikme ve Paralel Çizme',
      sayfaNo: '♾️ İkiz Soru • Test 6',
      zorluk: 'İkiz Pekiştirme',
      metin: 'Kareli zeminde verilen P noktasından d doğrusuna en kısa doğru parçasını (dikmeyi) çizmek için P noktası hangi nokta ile birleştirilmelidir?',
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        '1. Bir noktadan bir doğruya çizilen **en kısa doğru parçası dikmedir** (90°).',
        '2. Yatay d doğrusuna P noktasından tam dikey kare çizgisi boyunca inildiğinde **M noktasına** ulaşılır.'
      ],
      ikizUret: ikizDikmeParalel
    };
  }

  // İkiz Üretici 5: Açı Çeşitleri ve Açı Ölçme (Doğrusal + Dik Açı)
  function ikizAciOlcme() {
    const kucuk = rastgeleSec([18, 24, 28, 32, 37, 41, 53]);
    const kalan = 90 - kucuk;
    const cx = 200, cy = 150, r = 120;
    const radM = (kucuk * Math.PI) / 180;
    const mx = (cx + r * Math.cos(radM)).toFixed(1);
    const my = (cy - r * Math.sin(radM)).toFixed(1);
    const svg = `
      <svg viewBox="0 0 400 185" class="soru-svg">
        <line x1="55" y1="${cy}" x2="345" y2="${cy}" stroke="#1e3a8a" stroke-width="3"/>
        <line x1="${cx}" y1="${cy}" x2="${cx}" y2="28" stroke="#1e3a8a" stroke-width="2.8"/>
        <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#dc2626" stroke-width="2.8"/>
        <rect x="${cx - 18}" y="${cy - 18}" width="18" height="18" fill="none" stroke="#dc2626" stroke-width="2"/>
        <circle cx="${cx - 9}" cy="${cy - 9}" r="2" fill="#dc2626"/>
        <circle cx="${cx}" cy="${cy}" r="4" fill="#0f172a"/>
        <text x="65" y="${cy + 20}" font-weight="800" font-size="14">K</text>
        <text x="${cx - 5}" y="${cy + 20}" font-weight="800" font-size="14">O</text>
        <text x="332" y="${cy + 20}" font-weight="800" font-size="14">L</text>
        <text x="${cx - 16}" y="34" font-weight="800" font-size="14">N</text>
        <text x="${Number(mx) + 8}" y="${Number(my)}" font-weight="800" font-size="14">M</text>
        <text x="${cx + 46}" y="${cy - 8}" font-weight="800" font-size="13.5" fill="#dc2626">${kucuk}°</text>
      </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${kalan}°`, dogruMu: true },
      { deger: `${180 - kucuk}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 180°’den sadece ${kucuk}°’yi çıkardın; soldaki 90° dik açıyı (KON) da çıkarmalısın!` },
      { deger: `${kalan + 10}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 90° - ${kucuk}° çıkarırken onluk bozmada 10° fazla buldun! Sağ paneldeki 4 işlem kutusunu deneyebilirsin.` },
      { deger: `${kucuk}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: ${kucuk}° MOL açısının ölçüsüdür; soruda üstteki NOM açısı soruluyor.` }
    ]);
    return {
      id: 'ikiz_t1_aci_' + Date.now(),
      temaNo: 1,
      altKonu: 'Açı Çeşitleri ve Açı Ölçme',
      sayfaNo: '♾️ İkiz Soru • Test 7–8',
      zorluk: 'İkiz Pekiştirme',
      metin: `Şekilde K, O ve L noktaları doğrusaldır. [ON ⊥ KL ve m(MOL) = ${kucuk}° olduğuna göre m(NOM) kaç derecedir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. K, O, L doğrusal (180°) ve **m(KON) = 90°** olduğu için sağ taraf **m(NOL) = 90°**’dir.`,
        `2. **m(NOM) = 90° - ${kucuk}° = ${kalan}°** bulunur.`
      ],
      ikizUret: ikizAciOlcme
    };
  }

  // İkiz Üretici 6: Bir Açıya Eş Açı Çizme
  function ikizEsAci() {
    const ortaAci = rastgeleSec([76, 84, 92, 96, 104, 112]);
    const esAci = (180 - ortaAci) / 2;
    const cx = 200, cy = 148, r = 115;
    const rad1 = ((180 - esAci) * Math.PI) / 180;
    const rad2 = (esAci * Math.PI) / 180;
    const bX = (cx + r * Math.cos(rad1)).toFixed(1), bY = (cy - r * Math.sin(rad1)).toFixed(1);
    const cX = (cx + r * Math.cos(rad2)).toFixed(1), cY = (cy - r * Math.sin(rad2)).toFixed(1);
    const svg = `
      <svg viewBox="0 0 400 180" class="soru-svg">
        <line x1="50" y1="${cy}" x2="350" y2="${cy}" stroke="#0f172a" stroke-width="3"/>
        <line x1="${cx}" y1="${cy}" x2="${bX}" y2="${bY}" stroke="#2563eb" stroke-width="2.8"/>
        <line x1="${cx}" y1="${cy}" x2="${cX}" y2="${cY}" stroke="#2563eb" stroke-width="2.8"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="#0f172a"/>
        <text x="60" y="${cy + 20}" font-weight="800" font-size="14">A</text>
        <text x="${cx - 5}" y="${cy + 20}" font-weight="800" font-size="14">O</text>
        <text x="335" y="${cy + 20}" font-weight="800" font-size="14">D</text>
        <text x="${Number(bX) - 14}" y="${Number(bY) - 4}" font-weight="800" font-size="14">B</text>
        <text x="${Number(cX) + 8}" y="${Number(cY) - 4}" font-weight="800" font-size="14">C</text>
        <text x="${cx}" y="${cy - 34}" text-anchor="middle" font-weight="800" font-size="14" fill="#dc2626">${ortaAci}°</text>
      </svg>`;
    const { siklar, dogru, hataAnalizi } = siklariKaristir([
      { deger: `${esAci}°`, dogruMu: true },
      { deger: `${180 - ortaAci}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: 180° - ${ortaAci}° = ${180 - ortaAci}° iki eş açının TOPLAMIDIR! Tek bir açıyı bulmak için 2’ye bölmelisin.` },
      { deger: `${ortaAci / 2}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Ortadaki ${ortaAci}°’yi doğrudan 2’ye böldün! Önce 180°’den ${ortaAci}°’yi çıkarmalısın.` },
      { deger: `${esAci + 4}°`, dogruMu: false, ipucu: `🕵️ Hata Dedektifi: Bölme işleminde küçük bir hata var: ${180 - ortaAci} ÷ 2 = ${esAci}° olur.` }
    ]);
    return {
      id: 'ikiz_t1_esaci_' + Date.now(),
      temaNo: 1,
      altKonu: 'Eş Açı Çizme',
      sayfaNo: '♾️ İkiz Soru • Test 9',
      zorluk: 'İkiz Pekiştirme',
      metin: `Şekilde A, O ve D noktaları doğrusal, AOB ve COD eş açılardır. m(BOC) = ${ortaAci}° olduğuna göre m(AOB) kaç derecedir?`,
      svg,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `1. A, O, D doğrusal olduğu için toplam açı **180°**’dir.`,
        `2. Geriye kalan iki eş açının toplamı: **180° - ${ortaAci}° = ${180 - ortaAci}°**.`,
        `3. AOB ve COD eş olduğundan ikiye böleriz: **${180 - ortaAci}° ÷ 2 = ${esAci}°**.`
      ],
      ikizUret: ikizEsAci
    };
  }

  const IKIZ_HARITASI = {
    'Nokta, Doğru, Doğru Parçası ve Işın': ikizNoktaDogruIsin,
    'Eş Doğru Parçaları': ikizEsDogruParcalari,
    'Çember ve Daire': ikizCemberDaire,
    'Bir Doğruya Dikme ve Paralel Çizme': ikizDikmeParalel,
    'Açı Çeşitleri ve Açı Ölçme': ikizAciOlcme,
    'Eş Açı Çizme': ikizEsAci
  };

  /* --------------------------------------------------------------------------
   * 3. TEST 1–9 TÜM 90 SORUNUN TAM VERİ TABANI (HİÇBİR SORU ATLANMAMIŞTIR)
   * [testNo, soruNo, sayfa, altKonu, dogruSik, [A,B,C,D], cozum, ozelIpucu]
   * -------------------------------------------------------------------------- */
  const KONU_1 = 'Nokta, Doğru, Doğru Parçası ve Işın';
  const KONU_2 = 'Eş Doğru Parçaları';
  const KONU_3 = 'Çember ve Daire';
  const KONU_4 = 'Bir Doğruya Dikme ve Paralel Çizme';
  const KONU_5 = 'Açı Çeşitleri ve Açı Ölçme';
  const KONU_6 = 'Eş Açı Çizme';

  const HAM_SORULAR = [
    // ==================== TEST 1 (12 SORU | s. 8–9) ====================
    [1, 1, 8, KONU_1, 'D', ['A Şıkkı ([AB] parçası)', 'B Şıkkı ([AB ışını)', 'C Şıkkı ([BA ışını)', 'D Şıkkı (AB doğrusu)'],
      'Parantezsiz **"AB"** sembolü iki ucu da sınırsız uzayan **AB doğrusunu** gösterir. Her iki ucunda ok bulunan model **D** şıkkıdır.',
      'Köşeli parantez olmadığında sembol iki ucu da oklu olan **doğruyu** temsil eder!'],
    [1, 2, 8, KONU_1, 'A', ['[AB', 'AB doğrusu', '[AB]', '[BA'],
      '1. şekil iki ucu sınırlı **[AB]** doğru parçası, 2. şekil B’den başlayıp A yönüne giden **[BA** ışını, 3. şekil iki ucu oklu **AB doğrusudur**. **[AB** ışını boşta kalır.',
      '2. şekildeki ışının ok yönüne dikkat et: Ok A tarafında olduğu için başlangıç noktası B’dir ([BA)!'],
    [1, 3, 8, KONU_1, 'B', ['A) [CD]', 'B) [FE', 'C) [GH', 'D) KL'],
      'B şıkkındaki ışın **E noktasından başlayıp F yönüne** sonsuza gittiği için **[EF** ile gösterilmelidir; **[FE** yazılması hatalıdır.',
      'Işın sembolünde kapalı köşeli parantez "[" her zaman okun olmadığı başlangıç noktasına yazılır!'],
    [1, 4, 8, KONU_1, 'C', ['A) Noktanın boyutu yoktur', 'B) Doğru parçası ölçülür', 'C) Işının iki ucu sonsuzdur', 'D) AB doğru gösterimidir'],
      'Işının başlangıç noktası sabittir; yalnızca **bir ucu** sonsuza gider. İki ucu sonsuza giden şekil doğrudur (**C yanlış**).',
      'Işını el feneri ışığı gibi düşün: Fenerin olduğu başlangıç ucu sabit, diğer ucu sonsuzdur!'],
    [1, 5, 8, KONU_1, 'C', ['A) BOE açısı', 'B) COE açısı', 'C) DCO açısı', 'D) AOC açısı'],
      'Şekildeki tüm ışınlar **O köşesinde** birleşmektedir (köşe harfi ortada O olmalıdır). C noktasında açı köşesi olmadığı için **DCO** açısı yoktur.',
      'Üç harfli açı okunuşunda ortadaki harf mutlaka açının köşesi (O noktası) olmalıdır!'],
    [1, 6, 8, KONU_1, 'C', ['A) CBA açısı', 'B) KLM açısı', 'C) FDE açısı', 'D) VYZ açısı'],
      'C şıkkındaki açının köşesi **E** noktasıdır; bu yüzden ortada E harfi olacak şekilde **DEF** veya **FED** yazılmalıydı. **FDE** gösterimi yanlıştır.',
      'Açıyı isimlendirirken iki ışının birleştiği KÖŞE noktasını tam ortaya yazmalıyız!'],
    [1, 7, 9, KONU_1, 'A', ['[AC', '[DB', '[DC', '[DA'],
      'Işın sağdaki **D noktasından** başlayıp sola doğru gitmektedir. Başlangıç harfi mutlaka D olmalıdır ([DC, [DB, [DA olur); **[AC** ile ifade edilemez.',
      'Işının başlangıç noktası D olduğu için sembol mutlaka "[D" ile başlamalıdır!'],
    [1, 8, 9, KONU_1, 'A', ['9', '8', '7', '6'],
      'Üst kenarda **[CD], [DA], [CA]** (3 adet), alt kenarda **[CE], [EB], [CB]** (3 adet) ve diğer çizgiler **[DE], [DB], [AB]** (3 adet) olmak üzere toplam **3 + 3 + 3 = 9** doğru parçası vardır.',
      'Aynı düz çizgi üzerindeki küçük parçaların birleşimi olan büyük doğru parçalarını ([CA] ve [CB]) saymayı unutma!'],
    [1, 9, 9, KONU_1, 'B', ['Bahar', 'Miraç', 'Muhammet', 'Zümra'],
      '**Miraç** ışını R noktasından başlatıp M yönüne ok çizmiş; sembolü **RM ışını** olmalıydı ama ters şekilde **MR ışını** yazmıştır.',
      'Üzerindeki ok her zaman başlangıç harfinden sonsuza giden harfe doğru okunur!'],
    [1, 10, 9, KONU_1, 'B', ['PR', '[RP]', '[RP', '[PR'],
      'P ve R direkleri arasına gerilen çamaşır ipinin iki ucu da sınırlıdır; bu nedenle **doğru parçası** örneğidir ve **[RP]** (veya [PR]) ile gösterilir.',
      'İki ucu direklerle sınırlı olduğu için iki tarafı da kapalı köşeli parantez "[RP]" seçilmelidir!'],
    [1, 11, 9, KONU_1, 'C', ['Doğru', 'Işın', 'Doğru parçası', 'Eğri'],
      'Dokuz taş tahtasındaki düz çizgilerin başlangıç ve bitiş noktaları belirli (sınırlı) olduğu için **doğru parçası** ile oluşturulmuştur.',
      'Sonsuza uzamayan, iki nokta arasında çizilmiş düz çizgiler doğru parçasıdır!'],
    [1, 12, 9, KONU_1, 'D', ['A) Doğru parçası ölçülür', 'B) Noktanın uzunluğu yok', 'C) Noktadan sonsuz doğru geçer', 'D) Doğrunun iki ucu sınırlıdır'],
      'Doğrunun iki ucu sınırlı değil, **iki ucu da sınırsızdır** (sonsuza kadar uzar). İki ucu sınırlı olan doğru parçasıdır (**D yanlış**).',
      'Doğru ile doğru parçasını karıştırma: Doğrunun iki ucu da sonsuza gider!'],

    // ==================== TEST 2 (11 SORU | s. 10–11) ====================
    [2, 1, 10, KONU_1, 'D', ['I ve II', 'II ve III', 'II ve IV', 'III ve IV'],
      'I. şekil doğru olduğu için AB olmalıydı; II. şekil C’den başladığı için [CD olmalıydı. **III. [EF] doğru parçası** ve **IV. [GH ışını** doğrudur (**III ve IV**).',
      'Tablodaki ok uçlarına ve başlangıç harflerine tek tek dikkat et: IV’te G kapalı, H yönünde ok var ([GH doğru)!'],
    [2, 2, 10, KONU_1, 'D', ['[AB]', '[BC', '[BC]', 'AC'],
      'Şekil A’dan başlayıp sağa sonsuza giden bir ışındır. İçinde **[AB]**, **[BC]** doğru parçaları ve **[BC** ışını bulunur; ancak sol uç kapalı olduğu için iki ucu sonsuz **AC doğrusu** yoktur.',
      'A ucunda ok olmadığı için şekil sola doğru sonsuza uzamaz; dolayısıyla AC doğrusu içermez!'],
    [2, 3, 10, KONU_1, 'B', ['1', '2', '3', '4'],
      'Yalnızca **doğru parçalarının** uzunluğu ölçülebilir. Kutulardaki **[AB]** ve üstü çizgili **EF** doğru parçasıdır (**2 tanesi**). CD doğru, GH ise ışındır.',
      'Doğru ve ışınlar sonsuza uzadığı için cetvelle ölçülemez; sadece doğru parçaları ölçülür!'],
    [2, 4, 10, KONU_1, 'D', ['[AD]', '[CD]', '[BA', '[DC'],
      'Şekilde üstte AD doğrusu (içinde [AD]), solda [BA ışını, sağda iki ucu sınırlı [CD] doğru parçası vardır. C yönüne giden ok olmadığı için **[DC ışını** yoktur.',
      '[CD] kenarında C noktasından aşağıya devam eden bir ok ucu bulunmuyor!'],
    [2, 5, 10, KONU_1, 'D', ['A) B açının köşesidir', 'B) ABC sembolüyle gösterilir', 'C) [BC açının koludur', 'D) [AB açının koludur'],
      'Açının kolları köşe olan **B noktasından** başlayan ışınlardır: **[BA** ve **[BC**. D şıkkında başlangıç A imiş gibi **[AB** yazıldığı için yanlıştır.',
      'Açının kolları her zaman açının köşesinden (B noktasından) başlar: [BA ve [BC!'],
    [2, 6, 10, KONU_1, 'C', ['BDC', 'ABC', 'FDE', 'EAC'],
      'D noktasından yukarıya **[DF** ve sağ-yukarıya **[DE** ışınları çıktığı için köşesi D olan **FDE açısı** şekilde mevcuttur.',
      'Açı oluşması için iki ışının ortadaki köşe harfinden çıkması gerekir; D köşesinden [DF ve [DE çıkıyor!'],
    [2, 7, 11, KONU_1, 'B', ['[AB]', '[DC', 'EF', '[GH'],
      'Kareli zeminde [AB] doğru parçası, EF doğrusu ve G’den H’ye [GH ışını vardır. Sağ üstteki ışın C’den başlayıp D yönüne gittiği için **[CD** olmalıdır; **[DC** yanlıştır.',
      'C ve D noktalarındaki oka bak: Ok D ucunda olduğu için başlangıç noktası C’dir ([CD)!'],
    [2, 8, 11, KONU_1, 'B', ['A (5 cm)', 'B (9 cm)', 'C (6 cm)', 'D (7 cm)'],
      'Cetvelde **|AB| = 7 - 3 = 4 cm** ve **|CD| = 9 - 1 = 8 cm**’dir. |EF| uzunluğu 4 ile 8 cm arasında olmalıdır. B şıkkında **10 - 1 = 9 cm** olduğu için 8 cm’den uzundur, olamaz!',
      'Cetvelde başlangıç sayısını bitiş sayısından çıkarmayı unutma: |AB|=4 cm, |CD|=8 cm!'],
    [2, 9, 11, KONU_1, 'C', ['ABC', 'GBH', 'KBF', 'FAE'],
      'B köşesinden sadece yatay GK ve dikey EH doğruları geçmektedir; F noktasından geçen doğru B’den değil A ve C’den geçer. Bu nedenle **KBF** açısı oluşmaz.',
      'B noktası ile F noktasını birleştiren bir çizgi şekilde çizilmemiştir!'],
    [2, 10, 11, KONU_1, 'B', ['BCD açısı', '[CD ışını', 'BC doğru parçası', 'DCE açısı'],
      'Bilardo topu D noktasında durduğu için C ile D arasındaki yol sınırlıdır ([CD] doğru parçasıdır); sonsuza uzayan **[CD ışını** değildir.',
      'Top D noktasında duruyor; sonsuza devam etmediği için ışın oluşturmaz!'],
    [2, 11, 11, KONU_1, 'C', ['[AD]', 'BD doğru parçası', '[CD]', 'BAC açısı'],
      'Masa lambasının kolları eklem noktaları arasında sınırlı düz çubuklardır: [AB], [BC] ve **[CD]** doğru parçaları oluşur.',
      'A ile D veya B ile D arasında doğrudan düz bir çubuk yok; C ile D arasında [CD] çubuğu var!'],

    // ==================== TEST 3 (10 SORU | s. 14–15) ====================
    [3, 1, 14, KONU_2, 'B', ['[AB] ile [CD]', '[AB] ile [EF]', '[CD] ile [KL]', '[CD] ile [GH]'],
      'Noktalı kâğıtta **|AB| = 3 birim** (yatay) ve **|EF| = 3 birim** (dikey) olduğundan **[AB] ile [EF]** eş doğru parçalarıdır.',
      'Duruşları farklı (biri yatay, biri dikey) olsa bile ikisi de tam 3 birim uzunluğundadır!'],
    [3, 2, 14, KONU_2, 'A', ['I', 'II', 'III', 'IV'],
      '[AB] doğru parçası **3 birim yatay, 3 birim dikey** uzanmaktadır. C noktasından **3 birim aşağı ve 3 birim sola** gidildiğinde **I numaralı** noktaya ulaşılır.',
      'A’dan B’ye yatay ve dikey kaç nokta aralığı gidildiğini say: 3’e 3! C’den de 3 aşağı, 3 sola gitmelisin.'],
    [3, 3, 14, KONU_2, 'B', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'B şıkkındaki dörtgenin kenarları sırasıyla **2 birim**, **(1,1)**, **(2,2)** ve **(1,3)** konumlarında olup **4 kenarının tamamı farklı uzunluktadır**.',
      'Diğer şıklarda yatay-dikey birim sayıları aynı olan en az ikişer eş kenar bulunuyor!'],
    [3, 4, 14, KONU_2, 'C', ['[AB]', '[CD]', '[EF]', '[GH]'],
      '[AB], [CD] ve [GH] doğru parçalarının tümü **2 birime 3 birim** dik üçgen köşegenidir; oysa **[EF]** **1 birime 4 birim** uzandığı için uzunluğu farklıdır.',
      'Kareleri sayarken eğik çizgilerin yatay ve dikey farklarına bak: (2,3) olanlar eş, (1,4) olan farklıdır!'],
    [3, 5, 14, KONU_2, 'D', ['|AB| = |EF|', '|GH| = |PR|', '|CD| = |PR|', '|EF| = |MN|'],
      '**[EF]** (2 sağ, 1 aşağı) ve **[MN]** (1 sağ, 2 aşağı) doğru parçalarının her ikisi de **1 birime 2 birim** olduğundan **|EF| = |MN|** eşitliği doğrudur.',
      'Yatay ve dikey birim sayıları yer değiştirse de (2’ye 1 ile 1’e 2) uzunluklar birbirine eşittir!'],
    [3, 6, 15, KONU_2, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'C şıkkında **[AB]** doğru parçası **3 birime 1 birim**, **[CD]** doğru parçası ise **2 birime 2 birim** uzandığı için eşit uzunlukta değildir.',
      'A’da (2,1)-(1,2), B’de 3-3, D’de (2,2)-(2,2) eş iken C’de (3,1) ile (2,2) farklı uzunluktadır!'],
    [3, 7, 15, KONU_2, 'A', ['A) [AB] ile [FE] eştir', 'B) [CD] ile [EF] eştir', 'C) [FG] ile [GH] eştir', 'D) [AB] ile [KL] eştir'],
      '**[FE]** düz **3 birim**, **[AB]** ise **2 birime 3 birim** eğik doğru parçasıdır; birbirine eşit değildir (**A yanlış**).',
      '[AB] dikeyde 3, yatayda 2 birim gittiği için düz 3 birimlik [FE]’den daha uzundur!'],
    [3, 8, 15, KONU_2, 'B', ['2', '3', '4', '5'],
      'Noktalar arasındaki yatay-dikey konum farkları incelendiğinde **1 birime 2 birim** ölçüsünde **3 adet** eş uzunlukta doğru parçası oluşur.',
      'Yakın noktalar arasındaki (1,2) ve (2,1) komşuluklarını tek tek çizerek sayabilirsin!'],
    [3, 9, 15, KONU_2, 'D', ['32', '27', '22', '17'],
      '|KN| = 48 m ve |KM| = 35 m olduğundan **|MN| = 48 - 35 = 13 m** olur. |LN| = 30 m verildiğine göre **|LM| = 30 - 13 = 17 m** bulunur.',
      'Pratik yol: Ortadaki |LM| iki kez toplandığı için (35 + 30) - 48 = 65 - 48 = 17 m!'],
    [3, 10, 15, KONU_2, 'C', ['[GH]', '[KL]', '[PR]', '[EF]'],
      '|AB|=|EF|=3 br eşleşir; [CD] (2,1) ile [KL] (1,2) eşleşir; [GH] (2,2) ile [MN] (2,2) eşleşir. **3 birime 1 birim** olan **[PR]** tek başına dışarıda kalır.',
      'Çiviler arasındaki aralıkları say: [PR] 3 sağ 1 aşağı (3,1) ölçüsünde tek parçadır!'],

    // ==================== TEST 4 (10 SORU | s. 18–19) ====================
    [4, 1, 18, KONU_3, 'C', ['A (Can simidi)', 'B (Bilezik)', 'C (Pizza)', 'D (Simit)'],
      'İç bölgesi dolu olan şekil **daire**, içi boş halka şeklindeki model **çemberdir**. **Pizza (C)** içi dolu olduğu için daire modelidir.',
      'Ortası boş halkalar çember, içi dolu yuvarlak yüzeyler daire modelidir!'],
    [4, 2, 18, KONU_3, 'D', ['A (Duvar saati)', 'B (Trafik levhası)', 'C (1 TL para)', 'D (Yüzük)'],
      'Saat, levha ve madenî paranın içi doludur (daire); **yüzüğün (D)** ortası boş olduğu için **çember** modelidir.',
      'Parmağımızın geçtiği kısım boş olduğu için yüzük bir çember modelidir!'],
    [4, 3, 18, KONU_3, 'B', ['A) Çap - Yarıçap - Çap', 'B) Merkez - Yarıçap - Çap', 'C) Yarıçap - Merkez - Yarıçap', 'D) Merkez - Çap - Yarıçap'],
      '**▲** tam ortadaki noktayı (**Merkez**), **■** merkezden çembere inen parçayı (**Yarıçap**), **●** merkezden geçen tam doğru parçasını (**Çap**) gösterir.',
      'Çemberi iki eş parçaya bölen pembe tam çizgi Çap, mavi yarım çizgi Yarıçaptır!'],
    [4, 4, 18, KONU_3, 'B', ['6', '12', '36', '48'],
      'Yarıçap uzunluğu çapın yarısıdır: **r = 24 ÷ 2 = 12 cm**.',
      'Çap verildiyse 2 ile çarpmak yerine 2’ye bölmelisin (24 ÷ 2 = 12)!'],
    [4, 5, 18, KONU_3, 'D', ['25', '50', '75', '100'],
      'Çap uzunluğu yarıçapın 2 katıdır: **R = 50 × 2 = 100 cm**.',
      'Yarıçap (50 cm) merkeze kadar olan uzaklıktır; tam çap onun 2 katıdır!'],
    [4, 6, 18, KONU_3, 'C', ['4', '8', '32', '64'],
      'Küçük **r** yarıçapı, büyük **R** çapı gösterir: **R = 2 × r = 2 × 16 = 32 cm**.',
      'r = yarıçap, R = 2 × r = çap demektir; 16’yı 2’ye bölmek yerine 2 ile çarpmalısın!'],
    [4, 7, 18, KONU_3, 'C', ['3', '6', '9', '18'],
      'Merkezden çember kenarına kadar **3 birim kare** vardır. Her birim kare **3 cm** olduğundan yarıçap **3 × 3 = 9 cm** olur.',
      '1 birim kare 1 cm değil, sağ üstte verildiği gibi 3 cm’dir! 3 birim × 3 cm = 9 cm.'],
    [4, 8, 19, KONU_3, 'D', ['4', '8', '12', '16'],
      'Pergelin uçları **1 cm** ve **9 cm** üzerindedir; pergel açıklığı yarıçapı verir: **r = 9 - 1 = 8 cm**. Soruda **çap** sorulduğu için **R = 2 × 8 = 16 cm**.',
      'Çok dikkat: Pergel açıklığı (9 - 1 = 8 cm) yarıçaptır; soru ise ÇAPI soruyor (8 × 2 = 16)!'],
    [4, 9, 19, KONU_3, 'C', ['24', '36', '48', '60'],
      'Çap 24 cm ise yarıçap **r = 12 cm**’dir. Yan yana her çember diğerinin merkezinden geçtiği için |KL|=|LM|=|MN|=|NO|=12 cm olur. **|KO| = 4 × 12 = 48 cm**.',
      'K’dan O’ya kadar 4 adet yarıçap aralığı (KL, LM, MN, NO) vardır: 4 × 12 = 48 cm!'],
    [4, 10, 19, KONU_3, 'C', ['A (1–9 cm)', 'B (2–10 cm)', 'C (1–10 cm)', 'D (0–7 cm)'],
      'Çemberin çapı **18 cm** verildiğine göre yarıçapı (pergel açıklığı) **18 ÷ 2 = 9 cm** olmalıdır. **C şıkkındaki** mor pergel **1 ile 10 cm** arasına (**10 - 1 = 9 cm**) açılmıştır.',
      'A ve B şıklarındaki pergeller 8 cm (çap 16 cm) açılmış; 18 cm çap için 9 cm açıklık (1’den 10’a) gerekir!'],

    // ==================== TEST 5 (10 SORU | s. 20–21) ====================
    [5, 1, 20, KONU_3, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'A şıkkında çap 5 cm, B şıkkında merkez B noktası, C şıkkında yarıçap 10 cm’dir. Merkezi **A** ve yarıçapı **5 cm** olan çember **D** şıkkındadır.',
      'Merkezdeki noktanın harfi A olmalı ve merkezden kenara çizilen yarıçap 5 cm yazmalıdır!'],
    [5, 2, 20, KONU_3, 'B', ['Yüzük', 'Madenî para', 'Bilezik', 'Simit'],
      'Yüzük, bilezik ve simidin ortası boştur (çember modeli); **madenî paranın** içi dolu olduğu için **daire** modelidir.',
      'Daire içi dolu, çember içi boş halkadır!'],
    [5, 3, 20, KONU_3, 'C', ['[EF]', '[TN]', '[BC]', '[KL]'],
      'Bir daire veya çember üzerindeki en uzun doğru parçası merkezden geçen **çaptır**. A merkezinden geçen **[BC]** en uzundur.',
      'Merkezden uzaklaştıkça kirişler kısalır; tam merkezden (A’dan) geçen çap en uzundur!'],
    [5, 4, 20, KONU_3, 'A', ['2', '3', '4', '5'],
      'Çap olması için doğru parçasının mutlaka **M merkezinden geçmesi** gerekir. Şekilde M noktasından geçen **2 tane** çap vardır.',
      'Çemberin içindeki her çizgi çap değildir; yalnızca M merkez noktasından geçenleri saymalısın!'],
    [5, 5, 20, KONU_3, 'D', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      '📌 **Kitap Basım Notu:** Yayınevi cevap anahtarında **D** şıkkı işaretlenmiştir (kitap baskısında D şıkkında *"Yarıçap uzunluğu çapın iki katıdır"* yazılmak istenmiş ancak dizgi hatasıyla doğru cümle basılmıştır). Kural olarak **R = 2 × r** doğrudur.',
      'Bu soruda kitapta küçük bir dizgi hatası var; cevap anahtarı D şıkkı olarak tanımlanmıştır!'],
    [5, 6, 20, KONU_3, 'C', ['K ve L', 'N ve L', 'M ve N', 'P ve M'],
      'Yarıçap merkez ile **çember yayı üzerindeki** bir noktayı birleştirir. Yay üzerinde olan noktalar **M ve N**’dir (L içeride, P ve K dışarıdadır).',
      'Noktanın çember çizgisinin tam üzerinde olmasına dikkat et: L içeride, K ve P dışarıda!'],
    [5, 7, 21, KONU_3, 'B', ['A (Öykü)', 'B (Atlas)', 'C (Eren)', 'D (Defne)'],
      '**Atlas (B)** O merkezinden geçen **12 cm çaplı** çemberi doğru çizmiştir. Öykü merkezden geçirmemiş, Eren merkezi A yapmış, Defne ise yarıçapı 12 cm almıştır.',
      'Çap hem tam O merkezinden geçmeli hem de boydan boya 12 cm olmalıdır!'],
    [5, 8, 21, KONU_3, 'C', ['4', '3', '2', '1'],
      'Dikkat: Dairenin merkezi sabitlenmiş olan **O noktasıdır**! O noktasının alt kenar [CD]’ye uzaklığı kareli zeminde yalnızca **2 birimdir**. Yarıçap 2 birimi geçerse dikdörtgenin dışına taşar; en fazla **2 birim** olur.',
      'Süper dikkat tuzağı: Merkez tam ortada değil, verilen O noktasında! O’dan alt kenara kareleri sayarsan 2 birim olduğunu görürsün.'],
    [5, 9, 21, KONU_3, 'C', ['6', '9', '12', '15'],
      '[KL] doğru parçası **3 birim kare = 9 cm** olduğundan **1 birim kare = 9 ÷ 3 = 3 cm**’dir. M merkezli çemberin yarıçapı **4 birim kare** olduğu için **4 × 3 = 12 cm** bulunur.',
      'Önce 1 karenin kaç cm olduğunu bul: 9 ÷ 3 = 3 cm. Sonra yarıçaptaki 4 kareyi 3 ile çarp!'],
    [5, 10, 21, KONU_3, 'A', ['6', '5', '4', '3'],
      'Çevresi 40 cm olan karenin bir kenarı **40 ÷ 4 = 10 cm**’dir. İçine çizilecek çemberin çapı en fazla 10 cm, yani yarıçapı en fazla **10 ÷ 2 = 5 cm** olabilir. **6 cm** yarıçap (12 cm çap) karenin dışına taşar!',
      'Karenin kenarı 10 cm ise çemberin ÇAPI en çok 10 cm, YARIÇAPI en çok 5 cm olabilir!'],

    // ==================== TEST 6 (10 SORU | s. 24–25) ====================
    [6, 1, 24, KONU_4, 'D', ['A', 'B', 'C', 'D'],
      'Yatay d doğrusuna üzerindeki **H** noktasından dikme çizmek için H ile aynı düşey kare çizgisi üzerindeki **D noktası** birleştirilmelidir.',
      'Kareli kâğıtta yatay çizgiye dik olan çizgi tam yukarı doğru dikey çizgidir!'],
    [6, 2, 24, KONU_4, 'B', ['C ile F', 'D ile G', 'D ile H', 'E ile H'],
      'CE doğrusu karelerin tam köşegenlerinden (sol-üstten sağ-alta) geçmektedir. Buna dik doğru parçası ters yöndeki köşegenlerden (sol-alttan sağ-üste) geçmelidir: **D’den 2 sağ, 2 yukarı** gidince **G**’ye ulaşılır (**D ile G**).',
      'Birim karelerin köşegenleri birbirini 90° dik keser! D’den köşegen boyunca çıkarsan G’ye varırsın.'],
    [6, 3, 24, KONU_4, 'C', ['A (F harfi)', 'B (U harfi)', 'C (A harfi)', 'D (L harfi)'],
      'F, köşeli U ve L harflerinde yatay ve dikey parçalar birbirine diktir (90°); **A harfinde (C)** yan kollar eğik olduğu için dik doğru parçası yoktur.',
      'A harfinin yan çizgileri eğik olduğu için yatay çizgiyle dar ve geniş açılar yapar, 90° dik açı yapmaz!'],
    [6, 4, 24, KONU_4, 'C', ['A ile D', 'B ile C', 'A ile E', 'D ile C'],
      'MN doğrusu M’den N’ye **4 birim sağ, 3 birim aşağı** eğimle gitmektedir. **A noktasından** da **4 birim sağ, 3 birim aşağı** gidildiğinde **E noktasına** ulaşılır (**A ile E** paraleldir).',
      'Paralel çizmek için M’den N’ye gidiş kuralını (4 sağ, 3 aşağı) aynı şekilde uygulamalısın!'],
    [6, 5, 24, KONU_4, 'C', ['A (D-D-D)', 'B (D-D-Y)', 'C (D-Y-D)', 'D (D-Y-Y)'],
      '1) En kısa uzaklık dikmedir (**D**). 2) Paralel doğru parçalarının boyları eşit olmak zorunda değildir (**Y**). 3) Dik doğrular arası 90°’dir (**D**). Doğru sıralama **D - Y - D (C)**.',
      '2. maddeye dikkat: İki doğru parçası farklı uzunlukta olsa bile birbirine paralel olabilir!'],
    [6, 6, 24, KONU_4, 'B', ['1 saat', '2 saat', '3 saat', '4 saat'],
      'Saat şu an **19.00**’dur. **2 saat** geçtiğinde saat **21.00** (akrep 9’da, yelkovan 12’de) olur ve aralarında tam **90° dik açı** oluşur.',
      'Saatte 12 ile 9 arası (saat 21.00) tam çeyrek tur yani 90° dik açıdır: 21 - 19 = 2 saat!'],
    [6, 7, 25, KONU_4, 'B', ['B ve A', 'C ve E', 'E ve D', 'F ve D'],
      'Dikey d doğrusuna dik olan doğrular tam yatay olmalıdır. (B,A), (E,D) ve (F,D) aynı yatay satır üzerindedir; ancak **C noktası** 1 birim yukarıda kaldığı için **C ve E** dik değildir.',
      'E ile C noktaları aynı yatay kare çizgisi üzerinde değil; birleştirirsen eğik olur!'],
    [6, 8, 25, KONU_4, 'C', ['Seyfi → K', 'Zümra → L', 'Ceren → M', 'Bilge → N'],
      'P noktasından d doğrusuna en kısa doğru parçası **dikmedir**. P’nin tam düşey hizasındaki nokta **M** olduğundan doğru cevabı **Ceren → M** vermiştir.',
      'En kısa yol her zaman 90° dik inen yoldur; P’den dümdüz aşağı inersen M noktasına gelirsin!'],
    [6, 9, 25, KONU_4, 'D', ['A) Eren→B, Atlas→E', 'B) Eren→D, Atlas→B', 'C) Eren→C, Atlas→E', 'D) Eren→A, Atlas→C'],
      'Eren’den **A**’ya gidiş **4 sağ, 2 yukarı** (yani 2’ye 1 oranında); Atlas’tan **C**’ye gidiş ise **6 sağ, 3 yukarı** (yine 2’ye 1 oranında!) olduğu için bu iki atış birbirine **paraleldir**.',
      'Eren 4 kare, Atlas 6 kare uzakta! Paralel olmaları için(4 sağ, 2 yukarı) ile (6 sağ, 3 yukarı) eş eğimde olmalı.'],
    [6, 10, 25, KONU_4, 'D', ['A ile B', 'C ile E', 'B ile E', 'A ile D'],
      '**A** gemisinin rotası **1 birim sağ, 3 birim aşağı**; **D** gemisinin rotası da **1 birim sağ, 3 birim aşağı** yönündedir. Dolayısıyla **A ile D** birbirine paraleldir.',
      'Okların kare köşelerinden geçişini say: Hem A hem D gemisi 1 sağa, 3 aşağıya ilerliyor!'],

    // ==================== TEST 7 (9 SORU | s. 28–29) ====================
    [7, 1, 28, KONU_5, 'D', ['A) m(AOC) = 70°', 'B) m(BOE) = 67°', 'C) m(DOA) = 97°', 'D) m(AOE) = 117°'],
      'Tüm komşu açıları topladığımızda **m(AOE) = 40° + 30° + 27° + 10° = 107°** bulunur. D şıkkında **117°** yazıldığı için yanlıştır.',
      'Toplamayı kontrol et: 40 + 30 = 70, 70 + 27 = 97, 97 + 10 = 107° (117° değil)!'],
    [7, 2, 28, KONU_5, 'D', ['dar', 'dik', 'geniş', 'tam'],
      '90° olan **dik**, 90°’den küçük **dar**, 90°–180° arası **geniş** açıdır. Kutulardaki **tam** (360°) açıkta kalır.',
      'Ölçüsü 360° olan tam açının tanımı cümlelerde verilmemiştir!'],
    [7, 3, 28, KONU_5, 'C', ['A) AOC dar açıdır', 'B) BOD dik açıdır', 'C) COD geniş açıdır', 'D) DOA geniş açıdır'],
      'Şekilde **m(COD) = 50°** verilmiştir. 50° doksan dereceden küçük olduğu için **dar açıdır**; "geniş açıdır" ifadesi yanlıştır (**C**).',
      'COD açısı sadece 50°’lik tek dilimdir ve 90°’den küçük olduğu için dar açıdır!'],
    [7, 4, 28, KONU_5, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'A, B ve D şıklarındaki açılar 90°’den küçük **dar açılardır**; **C şıkkındaki** açı kareli kâğıdın yatay ve dikey çizgileri üzerinde tam **90° dik açıdır**.',
      'C şıkkında bir kol tam yatay, diğer kol tam dikey olduğu için 90° dik açı oluşmuştur!'],
    [7, 5, 29, KONU_5, 'C', ['AFE', 'DFE', 'CFE', 'BFC'],
      'B-F-E yatay doğru ve [FD aşağıya diktir (m(DFE) = 90°). [FC ışını [FD’nin soluna açıldığı için **CFE açısı 90°’den büyüktür (geniş açıdır)**.',
      '90° dik olan DFE açısını referans al: [FC kolu dik çizginin dışına açıldığı için CFE geniş açı olur!'],
    [7, 6, 29, KONU_5, 'B', ['Yiğit', 'Hidayet', 'Sibel', 'Zeynep'],
      'Doğru açı **180°**, ölçüsü doğal sayı olan en büyük dar açı ise **89°**’dir. Toplamları **180° + 89° = 269°** (**Hidayet**) olur.',
      '90° dik açıdır; doğal sayı olan en büyük dar açı 89°’dir! 180 + 89 = 269°.'],
    [7, 7, 29, KONU_5, 'A', ['36', '34', '32', '30'],
      '**m(AOD) = m(AOB) + m(BOD) = 125°**’dir. m(AOB)’nin **en az** olması için dar açı olan **BOD** en büyük doğal sayı değerini (**89°**) almalıdır: **125° - 89° = 36°**.',
      'BOD dar açı olduğu için en fazla 89° olabilir (içindeki 42° bu şarta uygundur): 125° - 89° = 36°!'],
    [7, 8, 29, KONU_5, 'D', ['A) LON dik açıdır', 'B) MON dar açıdır', 'C) KON geniş açıdır', 'D) LOM dik açıdır'],
      'Gönyenin dik köşesine göre **LON açısı 90° dik açıdır**. [OM ışını bu dik açının iç bölgesinden geçtiği için **LOM açısı 90°’den küçüktür (dar açıdır)**; D şıkkı yanlıştır.',
      'LON tam 90° iken onun bir parçası olan LOM açısı 90° olamaz, dar açıdır!'],
    [7, 9, 29, KONU_5, 'D', ['2', '3', '4', '5'],
      '1 ve 4 numaralı çubuklar birbirine diktir (90°). Çubuk çiftlerinin oluşturduğu tüm açılar: **(1,2), (1,3), (2,3), (2,4), (3,4)** olmak üzere **5 tanesi dar açıdır** (yalnızca (1,4) dik açıdır).',
      'Sadece yan yana komşu boşlukları (3 tane) değil, (1,3) ve (2,4) birleşik dar açılarını da saymalısın: Toplam 5 dar açı!'],

    // ==================== TEST 8 (9 SORU | s. 30–31) ====================
    [8, 1, 30, KONU_5, 'D', ['A) KOL dik açıdır', 'B) m(LOM) = 120°', 'C) m(KOL) = 60°', 'D) KOL geniş açıdır'],
      'İletkide sağdaki M tarafı 0°’dan başladığında [OL ışını **60°**’yi (**m(LOM) = 60°**), soldaki K tarafı 0°’dan sayıldığında ise **120°**’yi (**m(KOL) = 120°**) gösterir. 120° > 90° olduğundan **KOL geniş açıdır (D doğru)**.',
      'İletki okurken açının kolunun geçtiği 0° dizisini takip et: Sağdan LOM=60°, soldan KOL=120°!'],
    [8, 2, 30, KONU_5, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'C şıkkındaki saat **09.00**’u göstermektedir; akrep ile yelkovan arasındaki açı tam **90° dik açıdır** (geniş açı değildir).',
      'Saat tam 9.00 iken akrep 9, yelkovan 12 üzerindedir ve açı 90° dik açıdır!'],
    [8, 3, 30, KONU_5, 'C', ['A) Dik - Dar - Doğru', 'B) Dar - Dik - Geniş', 'C) Dik - Dar - Geniş', 'D) Dar - Geniş - Dik'],
      'Gönyenin 90° köşesine göre: **ABC** gönyeyle tam çakışıyor (**Dik**), **DEF** gönye köşesinden küçük (**Dar**), **KLM** gönye köşesinden büyük (**Geniş**) -> **C**.',
      'Üçüncü şekilde [LM kolu gönyenin yatay kenarının daha aşağısına açıldığı için 90°’den büyük (Geniş) olur!'],
    [8, 4, 30, KONU_5, 'B', ['55', '65', '75', '85'],
      'K, O, L doğrusal (180°) ve soldaki **m(KON) = 90°** olduğundan sağdaki **m(NOL) = 90°**’dir. **m(NOM) = 90° - 25° = 65°** bulunur.',
      'Doğru açı 180°’den soldaki 90°’yi düşersen sağ tarafa 90° kalır: 90° - 25° = 65°!'],
    [8, 5, 31, KONU_5, 'B', ['75', '85', '95', '105'],
      'A, O, D doğrusal (180°) ve gönyenin dik köşesi **m(COD) = 90°** olduğundan sol tarafa **m(AOC) = 90°** kalır. **m(BOC) = 90° - 5° = 85°** olur.',
      'Gönyenin dik açısı 90°’dir; sol taraftaki 5° ile BOC açısının toplamı 90° olmalıdır (90 - 5 = 85)!'],
    [8, 6, 31, KONU_5, 'C', ['48', '58', '68', '78'],
      'E, C, F doğrusal (**180°**) ve ABCD **kare** olduğu için **m(DCB) = 90°**’dir. **m(DCE) = 180° - (90° + 22°) = 180° - 112° = 68°** bulunur.',
      'Karenin bir köşe açısı 90°’dir! Doğrusal çizgide 90° + 22° = 112°’yi 180°’den çıkarmalısın.'],
    [8, 7, 31, KONU_5, 'D', ['60', '90', '120', '150'],
      'Yer üzerindeki E, A, D noktaları doğrusaldır (**180°**). Uçağın kalkış açısı 30° olduğuna göre geriye kalan **m(EAB) = 180° - 30° = 150°**’dir.',
      'E-A-D yer çizgisi 180° doğru açıdır; 90°’den değil 180°’den 30°’yi çıkarmalısın!'],
    [8, 8, 31, KONU_5, 'B', ['45', '55', '65', '75'],
      'Sahne kenarı A, B, C doğrusaldır (**180°**). Verilen açıları toplayalım: **30° + 55° + 40° = 125°**. Aradaki **m(EBF) = 180° - 125° = 55°** bulunur.',
      'B köşesindeki dört komşu açının toplamı 180° doğru açı yapar: 180 - (30 + 55 + 40) = 55°!'],
    [8, 9, 31, KONU_5, 'C', ['A) m(BAF) = 135°', 'B) ABC geniş açıdır', 'C) BCE doğru açıdır', 'D) DAB dar açıdır'],
      'Şekilde **m(BCE) = 160°** verilmiştir. Doğru açı **180°** olmalıdır; 160° geniş açı olduğu için **C şıkkı yanlıştır** (A’da 180-45=135° doğrudur).',
      'Doğru açı tam dümdüz 180° olur; C noktasında balon yön değiştirmiş ve açı 160° (geniş açı) kalmıştır!'],

    // ==================== TEST 9 (9 SORU | s. 34–35) ====================
    [9, 1, 34, KONU_6, 'C', ['[DG', '[DF', '[DE', '[DH'],
      'BAC açısının üst kolu A’dan B’ye **2 birim sağ, 4 birim yukarı** gitmektedir. Yatay doğru üzerindeki **D noktasından** da **2 birim sağ, 4 birim yukarı** gidildiğinde **E noktasına** ulaşılır (**[DE**).',
      'A’dan B’ye yatay ve dikey kare sayısını say (2 sağ, 4 yukarı) ve aynısını D noktasından uygula!'],
    [9, 2, 34, KONU_6, 'C', ['A Şıkkı', 'B Şıkkı', 'C Şıkkı', 'D Şıkkı'],
      'B ve D şıkları yatay-dikey **90°**, A şıkkı da tam kare köşegenlerinden geçtiği için (45°+45°) **90° dik açıdır**. **C şıkkındaki** sol kol köşegenden saptığı için 90°’den farklıdır.',
      'A şıkkının her iki kolu da bire bir kare köşegenlerinden geçtiği için 90° dik açı oluşturur; farklı olan C’dir!'],
    [9, 3, 34, KONU_6, 'B', ['ABC ile DCB', 'FED ile BAF', 'FAB ile EDC', 'CBA ile EFA'],
      '[ED] ve [AB] yatay, [EF] ve [AF] ise bire bir kare köşegenleri (45°) üzerindedir. Bu nedenle hem **FED** hem **BAF** açısı **135°** olup birbirine **eştir**.',
      'Sol taraftaki E ve A köşelerine dikkat et: İkisi de yatay kenarla tam kare köşegeninin birleşimidir!'],
    [9, 4, 34, KONU_6, 'A', ['20.00', '17.00', '13.00', '09.00'],
      'Saatte 04.00 iken akrep ile yelkovan arasında **4 saat bölmesi** (4 × 30° = 120°) vardır. Saat **20.00** (akrep 8, yelkovan 12) olduğunda da yine **4 saat bölmesi (120°)** eş açı oluşur.',
      '12’den 4’e 4 birim varsa, 12’den geriye 4 birim saydığında saat 8’e (yani 20.00’ye) gelirsin!'],
    [9, 5, 35, KONU_6, 'D', ['72°', '66°', '60°', '54°'],
      'NLM ve KLN komşu **eş açılar** olup birleşimleri 108°’lik KLM açısını oluşturmaktadır: **m(KLN) = 108° ÷ 2 = 54°**.',
      'İki eş parça toplam 108° yaptığı için 108’i 2’ye bölmelisin (108 ÷ 2 = 54°)!'],
    [9, 6, 35, KONU_6, 'D', ['23°', '32°', '40°', '46°'],
      'AOB ve BOC eş açılar olduğundan ikisi de **23°**’dir. Büyük açı **m(COA) = 23° + 23° = 46°** bulunur.',
      'Soruda küçük eş açı (23°) verilmiş, ikisinin birleşimi olan büyük COA açısı soruluyor: 23 × 2 = 46°!'],
    [9, 7, 35, KONU_6, 'D', ['48°', '46°', '44°', '42°'],
      'A, O, D doğrusal (**180°**) olduğundan iki eş açıya toplam **180° - 96° = 84°** kalır. Eş oldukları için **m(BOA) = 84° ÷ 2 = 42°** olur.',
      '96°’yi ikiye bölmek yerine önce 180°’den 96°’yi çıkarıp (84°), kalanı 2’ye bölmelisin!'],
    [9, 8, 35, KONU_6, 'A', ['N, K ve L', 'K, L ve P', 'M, L ve K', 'M, N ve L'],
      'Hedef açıda bir kol dikey, diğer kol **4 birime 1 birim** eğimlidir. Sağda **L köşesi** seçilip **[LK** (yatay) ile **[LN** (**1 birim sol, 4 birim yukarı**) çizildiğinde hedef açıya birebir **eş açı** oluşur (**N, K ve L**).',
      'L noktasını köşe yap: L’den K’ya düz yatay, L’den N’ye ise 1 sola 4 yukarı gidildiğinde hedef açının aynısı elde edilir!'],
    [9, 9, 35, KONU_6, 'B', ['A) m(COE) = m(AOB)', 'B) m(BOD) = m(AOF)', 'C) m(EOF) = m(DOC)', 'D) m(AOE) = m(BOD)'],
      '**m(BOD) = 90° + 28° = 118°** ve şekilde **m(AOF) = 118°** verildiğinden **m(BOD) = m(AOF)** eşitliği doğrudur (**B**).',
      'Ortadaki diklik sembolü m(BOC) = 90° demektir! 90° + 28° = 118° olup alttaki 118°’lik AOF açısına eştir.']
  ];

  /* --------------------------------------------------------------------------
   * 4. SORU NESNELERİNİ MOTOR FORMATINA DÖNÜŞTÜRME
   * -------------------------------------------------------------------------- */
  const sorular = HAM_SORULAR.map((k) => {
    const [testNo, soruNo, sayfa, altKonu, dogru, sikDizi, cozumMetni, ozelIpucu] = k;
    const sNoPad = String(soruNo).padStart(2, '0');
    const dosyaYolu = `sorular/tema1/test${testNo}_s${sNoPad}.png`;
    const genisMi = testNo === 4 && soruNo === 10;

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
      id: `t1_test${testNo}_s${soruNo}`,
      temaNo: 1,
      testNo,
      soruNo,
      altKonu,
      sayfaNo: `Test ${testNo} • Soru ${soruNo} (s. ${sayfa})`,
      zorluk: `Test ${testNo}`,
      svg: `
        <div class="m5-kitap-kart-sarmal" style="text-align:center;margin-bottom:10px;">
          <img
            src="${dosyaYolu}"
            alt="1. Tema Test ${testNo} Soru ${soruNo} (Sayfa ${sayfa})"
            onload="if(window.Mat5Uygulama&&window.Mat5Uygulama.ustCanvasMotor)window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            style="width:100%;max-width:${genisMi ? '760px' : '535px'};max-height:58vh;object-fit:contain;display:block;margin:0 auto;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;padding:8px;box-shadow:0 3px 10px rgba(15,23,42,0.05);"
          />
          <div style="display:none;background:#fff7ed;border:2px dashed #fb923c;border-radius:12px;padding:14px;color:#9a3412;font-size:13.5px;font-weight:700;">
            📂 <b>${dosyaYolu}</b> görseli bekleniyor.<br/>
            <span style="font-weight:600;font-size:12.5px;">Görsel ZIP paketini proje klasörüne çıkardığında orijinal kitap sorusu tam burada görünecek. Hemen alttaki <b>♾️ Bana Bunun İkizini Sor</b> veya <b>💡 Adım Adım Çözümü Gör</b> butonlarını şimdi de kullanabilirsin!</span>
          </div>
        </div>`,
      metin: `<div style="font-size:14px;color:#475569;font-weight:700;">📌 Yukarıdaki kitap sorusunu incele (istersen <b>✏️ Soru Üstü Kalem</b> veya <b>📐 İletki</b> kullan) ve doğru seçeneği işaretle:</div>`,
      siklar,
      dogru,
      hataAnalizi,
      cozumAdimlari: [
        `**Test ${testNo} • Soru ${soruNo} (Sayfa ${sayfa}) Çözümü:**`,
        cozumMetni,
        `✅ Doğru Cevap: **${dogru} Şıkkı**`
      ],
      ikizUret: IKIZ_HARITASI[altKonu] || ikizAciOlcme
    };
  });

  /* --------------------------------------------------------------------------
   * 5. ANA MOTORA KAYIT VE HIZLI TEST (TEST 1–9) SEÇİCİ BARI ENTEGRASYONU
   * -------------------------------------------------------------------------- */
  const paket = {
    paketId: 'tema1_paket1_test1_9',
    paketAdi: '1. Tema Paket 1 (Test 1–9 | s. 8–35)',
    sorular
  };

  window.SORU_PAKETLERI = window.SORU_PAKETLERI || [];
  window.SORU_PAKETLERI.push(paket);
  if (typeof window.soruPaketiKaydet === 'function') {
    window.soruPaketiKaydet(paket);
  }

  function hizliTestBariBagla() {
    const app = window.Mat5Uygulama;
    if (!app || app._tema1BarBaglandi) return;
    app._tema1BarBaglandi = true;

    // Adaptif Mini Konu Özeti kutusundaki kalan LaTeX sembollerini temizle
    if (typeof app.adaptifMiniOzetAc === 'function') {
      const orjOzet = app.adaptifMiniOzetAc.bind(app);
      app.adaptifMiniOzetAc = function (tema, otomatikMi) {
        if (tema && tema.miniOzet && tema.miniOzet.icerik) {
          tema.miniOzet.icerik = sembolleriTemizle(tema.miniOzet.icerik);
        }
        return orjOzet(tema, otomatikMi);
      };
    }

    // Soru sahnesinin üstüne Test 1..9 ve Soru No hızlı geçiş barı ekle
    const orjSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      orjSoruYukle(soruNesnesi);
      if (!soruNesnesi || soruNesnesi.temaNo !== 1) return;

      const ic = document.getElementById('m5-soru-ic');
      if (!ic) return;

      const aktifTest = soruNesnesi.testNo || soruNesnesi._kaynakTestNo || 1;
      const testSorulari = sorular.filter((s) => s.testNo === aktifTest);

      let kayitliCozulen = {};
      try {
        const ham = localStorage.getItem('mat5_maarif_kesif_ussu_v1');
        if (ham) kayitliCozulen = (JSON.parse(ham) || {}).cozulenSoruIdleri || {};
      } catch (_) {}

      const bar = document.createElement('div');
      bar.style.cssText = 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;margin-bottom:12px;position:relative;z-index:6;';
      bar.innerHTML = `
        <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
          <span style="font-size:12px;font-weight:800;color:#1e3a8a;margin-right:4px;">🎯 1. Tema Testleri:</span>
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((tNo) => `
            <button type="button" data-hizli-test="${tNo}" style="border:none;border-radius:7px;padding:4px 8px;font-size:12px;font-weight:800;cursor:pointer;background:${tNo === aktifTest ? 'var(--m5-vurgu)' : '#e2e8f0'};color:${tNo === aktifTest ? '#fff' : '#334155'};">
              Test ${tNo}
            </button>
          `).join('')}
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

      bar.querySelectorAll('[data-hizli-test]').forEach((btn) => {
        btn.onclick = () => {
          const hedefT = Number(btn.dataset.hizliTest);
          const ilk = sorular.find((x) => x.testNo === hedefT);
          if (ilk) app.soruYukle(ilk);
        };
      });
      bar.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
        btn.onclick = () => {
          const hedefS = sorular.find((x) => x.id === btn.dataset.hizliSoru);
          if (hedefS) app.soruYukle(hedefS);
        };
      });
    };

    // Başlangıçta ilk paketin ilk sorusunu sahneye al
    if (sorular.length > 0 && app.aktifSoru && app.aktifSoru.id === 'ornek_t1_s1') {
      app.soruYukle(sorular[0]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hizliTestBariBagla);
  } else {
    setTimeout(hizliTestBariBagla, 0);
  }
})();