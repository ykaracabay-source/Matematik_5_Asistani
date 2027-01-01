/* ============================================================================
 * 5. SINIF MATEMATİK KEŞİF ÜSSÜ - SINAV, TEKRAR HAVUZU VE FORMÜL ÜSSÜ MODÜLÜ
 * Dosya: sinav_ve_formul_ussu.js
 *
 * Özellikler:
 *  1) Üst Sekme Yenilemesi: "Şimdi Öğretmen Sensin" ve "Canlı PDF" kaldırıldı;
 *     4 Ana Sekme: [Soru & Sınav Sahnesi] | [Sınavlar & Puan Tablosu (92 Test)]
 *                  [Tekrar Havuzu (Zorlandıklarım)] | [Formüller & Tablolar]
 *  2) Soru Sahnesi Ergonomisi:
 *     - "Büyüt" butonu soru metninin üstüne binmeyecek şekilde sol kutunun
 *       kendi ince üst şeridine alındı (+ Zorlandım ve Hızlı Formül butonlarıyla).
 *     - "Önceki" ve "Sonraki" butonları sağ sütundan çıkarılıp soru bloğunun
 *       altında tam genişlikli bağımsız gezinme ve sınav durum barına taşındı.
 *  3) Gerçek Sınav Disiplini ve 100'lük Puanlama:
 *     - İşaretlenen şıklar kalıcı kaydedilir; yanlış yapılan soru kilitlenir ve
 *       düzeltilemez (seçilen kırmızı, doğru şık yeşil çerçeveli gösterilir).
 *     - Test bittiğinde 100 üzerinden sınav notu hesaplanır; öğrenci isterse
 *       "Sınavı Tekrar Başlat" ile testi sıfırlayıp yeni puanını yazdırabilir.
 *  4) 42+ Alt Konuya Özel Tutarlı "1 Dk Mini Konu Özeti" Kütüphanesi.
 * ============================================================================ */

(function () {
  'use strict';

  const SINAV_KAYIT_KEY = 'mat5_sinav_ussu_v2';
  const ESKI_KAYIT_KEY = 'mat5_maarif_kesif_ussu_v1';

  const TEMA_BILGILERI = {
    1: { ad: '1. TEMA: Geometrik Şekiller', kisa: 'Geometrik Şekiller', renk: '#2563eb', ikon: '📐' },
    2: { ad: '2. TEMA: Doğal Sayılar ve Dört İşlem', kisa: 'Doğal Sayılar & 4 İşlem', renk: '#0f766e', ikon: '🔢' },
    3: { ad: '3. TEMA: Çevre ve Alan', kisa: 'Çevre ve Alan', renk: '#15803d', ikon: '📏' },
    4: { ad: '4. TEMA: Kesirler, Ondalık ve Yüzde', kisa: 'Kesirler, Ondalık & Yüzde', renk: '#7c3aed', ikon: '🍕' },
    5: { ad: '5. TEMA: İstatistiksel Araştırma ve Grafikler', kisa: 'İstatistik & Grafikler', renk: '#0369a1', ikon: '📊' },
    6: { ad: '6. TEMA: Cebirsel Düşünme ve Algoritma', kisa: 'Cebirsel Düşünme & Algoritma', renk: '#4338ca', ikon: '⚙️' },
    7: { ad: '7. TEMA: Veriden Olasılığa', kisa: 'Veriden Olasılığa', renk: '#be123c', ikon: '🎲' }
  };

  /* --------------------------------------------------------------------------
   * 1. ALT KONU BAZLI TUTARLI "1 DK MİNİ KONU ÖZETİ" VE FORMÜL KÜTÜPHANESİ
   * -------------------------------------------------------------------------- */
  const KONU_KUTUPHANESI = [
    // 1. TEMA
    {
      tema: 1, baslik: 'Nokta, Doğru, Doğru Parçası ve Işın',
      anahtar: ['nokta', 'doğru parçası', 'ışın'],
      formul: 'AB (Doğru)  |  [AB] (Doğru Parçası)  |  [AB (Işın)',
      maddeler: [
        '<b>Doğru (AB):</b> İki ucu okla gösterilir, her iki yönde sınırsız uzar, boyu ölçülemez.',
        '<b>Doğru Parçası ([AB]):</b> İki ucu kapalıdır (köşeli parantez), başlangıcı ve bitişi bellidir, uzunluğu ölçülür (|AB|).',
        '<b>Işın ([AB):</b> Kapalı olan harf (A) başlangıç noktasıdır; açık olan harf (B) yönünde sınırsız uzar.'
      ]
    },
    {
      tema: 1, baslik: 'Eş Doğru Parçaları',
      anahtar: ['eş doğru'],
      formul: '|AB| = |CD|  ⇔  AB ≅ CD',
      maddeler: [
        'Uzunlukları birbirine eşit olan doğru parçalarına <b>eş doğru parçaları</b> denir ve <b>≅</b> sembolüyle gösterilir.',
        'Kareli veya noktalı zeminde eğik parçaların boyunu karşılaştırırken bir uçtan diğerine <b>yatay ve dikey birim adımlarını</b> say!'
      ]
    },
    {
      tema: 1, baslik: 'Çember ve Daire',
      anahtar: ['çember ve daire', 'yarıçap', 'çap'],
      formul: 'Çap (R) = 2 × Yarıçap (r)   |   r = R ÷ 2',
      maddeler: [
        '<b>Yarıçap (r):</b> Merkez (O) ile çember üzerindeki herhangi bir noktayı birleştiren doğru parçasıdır.',
        '<b>Çap (R):</b> Merkezden geçen ve çemberin iki noktasını birleştiren en uzun doğru parçasıdır (2 yarıçapa eşittir).',
        '<b>Çember</b> içi boş halkadır (simit, yüzük); <b>daire</b> ise çemberin iç bölgesiyle birlikte dolu halidir (madeni para).'
      ]
    },
    {
      tema: 1, baslik: 'Bir Doğruya Dikme ve Paralel Çizme',
      anahtar: ['dikme', 'paralel çizme'],
      formul: 'd // k (Paralel)   |   d ⊥ k (Dik)',
      maddeler: [
        '<b>Paralel Doğrular (//):</b> Hiçbir noktada kesişmeyen ve aralarındaki dik uzaklık her yerde sabit kalan doğrulardır.',
        '<b>Dik Doğrular (⊥):</b> Birbirini <b>90°</b> açıyla kesen doğrulardır. Bir noktanın bir doğruya en kısa uzaklığı dikmedir.'
      ]
    },
    {
      tema: 1, baslik: 'Açı Çeşitleri ve Açı Ölçme',
      anahtar: ['açı çeşitleri', 'açı ölçme'],
      formul: 'Dar: < 90°  |  Dik: 90°  |  Geniş: 90°–180°  |  Doğru: 180°',
      maddeler: [
        'Başlangıç noktaları ortak olan iki ışının birleşimine <b>açı</b> denir; ortak noktaya açının köşesi denir.',
        '<b>Dar açı:</b> 0° ile 90° arası • <b>Dik açı:</b> Tam 90° • <b>Geniş açı:</b> 90° ile 180° arası • <b>Doğru açı:</b> Tam 180°.',
        'İletki (açıölçer) ile ölçüm yaparken merkez noktası açının köşesine tam hizalanır.'
      ]
    },
    {
      tema: 1, baslik: 'Eş Açı Çizme',
      anahtar: ['eş açı'],
      formul: 'm(ABC) = m(DEF)  ⇔  ABC ≅ DEF',
      maddeler: [
        'Ölçüleri birbirine eşit olan açılara <b>eş açılar</b> denir (kolların uzunluğu açı ölçüsünü değiştirmez!).',
        'Kareli zeminde eş açı çizmek için köşeden itibaren kolların geçtiği yatay ve dikey kare sayıları birebir korunur.'
      ]
    },
    {
      tema: 1, baslik: 'İki ve Üç Doğrunun Birbirine Göre Durumları ve Açılar',
      anahtar: ['üç doğrunun', 'iki ve üç doğrunun', 'ters açı', 'bütünler'],
      formul: 'Tümler Toplamı = 90°  |  Bütünler (Doğru Açı) = 180°  |  Ters Açılar Eşittir',
      maddeler: [
        'Bir doğru üzerinde yan yana duran komşu açıların (doğru açı) toplamı her zaman <b>180°</b>’dir.',
        'Kesişen iki doğrunun sırt sırta bakan <b>ters açılarının ölçüleri birbirine eşittir</b>.',
        'Dik açı oluşturan komşu açıların toplamı <b>90°</b>, bir tam tur oluşturan açıların toplamı <b>360°</b>’dir.'
      ]
    },
    {
      tema: 1, baslik: 'Çokgenler',
      anahtar: ['çokgenler'],
      formul: 'Kenar Sayısı = Köşe Sayısı = İç Açı Sayısı',
      maddeler: [
        'En az 3 doğru parçasının uç uca eklenerek oluşturduğu kapalı şekillere <b>çokgen</b> denir (eğri kenar içermez!).',
        'Çokgenler kenar sayılarına göre adlandırılır (Üçgen, Dörtgen, Beşgen, Altıgen...).',
        'Komşu olmayan iki köşeyi birleştiren doğru parçasına <b>köşegen</b> denir. <b>Üçgenin köşegeni yoktur!</b>'
      ]
    },
    {
      tema: 1, baslik: 'Üçgenler ve Sınıflandırılması',
      anahtar: ['üçgenler ve sınıflandırılması', 'üçgenin iç açıları'],
      formul: 'Üçgenin İç Açıları Toplamı = 180°',
      maddeler: [
        '<b>Açılarına Göre:</b> Dar açılı (3 açısı da <90°), Dik açılı (bir açısı 90°), Geniş açılı (bir açısı >90°).',
        '<b>Kenarlarına Göre:</b> Eşkenar (3 kenar eşit, her açı <b>60°</b>), İkizkenar (2 kenar ve taban açıları eşit), Çeşitkenar.',
        'Bir üçgende en fazla 1 dik açı veya en fazla 1 geniş açı bulunabilir!'
      ]
    },
    {
      tema: 1, baslik: 'İki Çemberin Kesişmesiyle Oluşan Üçgenler',
      anahtar: ['çemberin kesişmesi', 'kesişmesiyle oluşan üçgen'],
      formul: '|OA| = |OB| = r₁   ve   |MA| = |MB| = r₂',
      maddeler: [
        'Bir çemberin merkezinden çember üzerindeki her noktaya çizilen uzunluklar <b>yarıçaptır</b> ve birbirine eşittir.',
        'Eş yarıçaplı iki çember birbirinin merkezinden geçecek şekilde kesişirse merkezler ve kesişim noktası <b>eşkenar üçgen</b> oluşturur!'
      ]
    },

    // 2. TEMA
    {
      tema: 2, baslik: 'Doğal Sayıları Okuma ve Yazma',
      anahtar: ['okuma', 'yazma'],
      formul: 'Milyarlar Bölüğü | Milyonlar Bölüğü | Binler Bölüğü | Birler Bölüğü',
      maddeler: [
        'Sayılar <b>sağdan sola</b> doğru 3’erli gruplara (bölüklere) ayrılır.',
        'Okunurken en soldaki bölükten başlanır; bölükteki sayı okunup bölük adı söylenir (<b>Birler bölüğünün adı söylenmez!</b>).',
        'En soldaki bölük hariç her bölükte mutlaka <b>3 basamak</b> bulunur; söylenmeyen basamaklara <b>0</b> yazılır.'
      ]
    },
    {
      tema: 2, baslik: 'Bölükler, Basamak Değeri ve Çözümleme',
      anahtar: ['bölükler', 'basamak değeri', 'çözümleme'],
      formul: 'Basamak Değeri = Rakam × Basamak Birimi  |  Sayı Değeri = Rakamın Kendisi',
      maddeler: [
        '<b>Sayı Değeri:</b> Rakamın bulunduğu basamağa bakılmaksızın kendi değeridir.',
        '<b>Basamak Değeri:</b> Rakamın bulunduğu basamakla çarpımıdır (Örn. On milyarlar basamağında 10 sıfır vardır).',
        '<b>Çözümleme:</b> Sayının basamak değerlerinin toplamı şeklinde yazılmasıdır.'
      ]
    },
    {
      tema: 2, baslik: 'Doğal Sayıları Karşılaştırma ve Sıralama',
      anahtar: ['karşılaştırma ve sıralama'],
      formul: '1) Önce Basamak Sayısını Say!   2) Eşitse En Soldan Karşılaştır!',
      maddeler: [
        'Basamak sayısı fazla olan doğal sayı her zaman daha büyüktür.',
        'Basamak sayıları eşitse <b>en soldaki</b> (en büyük) basamaktan başlanarak rakamlar sırayla karşılaştırılır.',
        'Rakamlarla en küçük doğal sayı yazılırken <b>en başa 0 yazılamaz</b> (örn. 10 234 568).'
      ]
    },
    {
      tema: 2, baslik: 'Doğal Sayılarla Toplama ve Çıkarma',
      anahtar: ['toplama ve çıkarma'],
      formul: 'Eksilen = Çıkan + Fark   |   Çıkan = Eksilen − Fark',
      maddeler: [
        'Toplamada verilmeyen toplananı bulmak için toplamdan verilen toplanan çıkarılır.',
        'Çıkarmada <b>eksilen</b> azalırsa fark azalır; <b>çıkan</b> artarsa fark yine azalır!'
      ]
    },
    {
      tema: 2, baslik: 'Zihinden Toplama/Çıkarma ve Tahmin',
      anahtar: ['zihinden toplama', 'tahmin'],
      formul: 'Sağdaki İlk Rakam ≥ 5 ise Üste (+1)  |  < 5 ise Aynen Kalır',
      maddeler: [
        '<b>Zihinden İşlem:</b> Sayıları onluk-birliklerine ayırma, üzerine onar ekleme veya 10’un katına tamamlama kullanılır.',
        '<b>Yuvarlama ile Tahmin:</b> Yuvarlanacak basamağın hemen sağındaki rakam 5, 6, 7, 8, 9 ise basamak 1 artırılıp sağ taraf sıfırlanır.'
      ]
    },
    {
      tema: 2, baslik: 'Çarpma, Tahmin ve Zihinden Çarpma',
      anahtar: ['zihinden çarpma', 'çarpma, tahmin'],
      formul: '×5: (×10 ÷ 2) | ×9: (×10 − kendisi) | ×11: (×10 + kendisi) | ×8: (3 kez ×2)',
      maddeler: [
        'Alt alta çarpmada 2. basamağın ara çarpımı <b>1 basamak sola</b>, 3. basamağınki <b>2 basamak sola</b> kaydırılır!',
        '<b>25 ile zihinden çarpmak:</b> Sayıyı 100 ile çarpıp (iki sıfır ekleyip) 4’e böleriz.',
        'Tahminde çarpmayı yapmadan <b>önce</b> çarpanlar istenen basamağa yuvarlanır.'
      ]
    },
    {
      tema: 2, baslik: 'Bölme, Zihinden Bölme ve Kalanı Yorumlama',
      anahtar: ['kalanı yorumlama', 'zihinden bölme'],
      formul: '÷8: (3 kez ÷2)  |  ÷5: (×2 ÷ 10)  |  ÷25: (×4 ÷ 100)',
      maddeler: [
        '<b>Sıfır Kuralı:</b> Bölmede yukarıdan indirilen rakamın içinde bölen yoksa bölüme mutlaka <b>0</b> yazılır (örn. 428 ÷ 4 = 107)!',
        '<b>Kalanı Yorumlama:</b> Servis, çadır, oda, koli sorularında kalan kişi/ürün açıkta kalamayacağı için <b>Bölüm + 1</b> alınır.',
        '"En fazla kaç tane alınabilir" sorularında kalan para yetmediği için kalan ihmal edilir; kesilebilir çokluklarda kesir yapılır.'
      ]
    },
    {
      tema: 2, baslik: 'Çarpma ve Bölmede Verilmeyeni Bulma',
      anahtar: ['verilmeyeni bulma'],
      formul: 'Bölünen = (Bölen × Bölüm) + Kalan   ve   Kalan < Bölen',
      maddeler: [
        'Çarpmada verilmeyen çarpan = <b>Çarpım ÷ Verilen Çarpan</b>.',
        'Bir bölme işleminde <b>Kalan her zaman Bölenden küçüktür!</b> Bölünenin en çok olması için Kalan = Bölen − 1 seçilir.'
      ]
    },
    {
      tema: 2, baslik: 'Doğal Sayı Problemleri',
      anahtar: ['doğal sayı problemleri'],
      formul: 'Kesim Sayısı = Parça Sayısı − 1   |   Karşılaşma Yolu = (Hız₁ + Hız₂) × Süre',
      maddeler: [
        '<b>Kat ve Fazlalık:</b> Fazlalık toplamdan çıkarılıp toplam kat sayısına bölünerek 1 kat (küçük sayı) bulunur.',
        '<b>Kesim ve Aralık:</b> Bir çubuğu 5 parçaya ayırmak için <b>4 kesim</b> yapılır; 9 ağaç arasında <b>8 aralık</b> vardır!'
      ]
    },

    // 3. TEMA
    {
      tema: 3, baslik: 'Dikdörtgenin Çevre Uzunluğu',
      anahtar: ['dikdörtgenin çevre'],
      formul: 'Dikdörtgen Çevresi = 2 × (a + b)   |   Kare Çevresi = 4 × a',
      maddeler: [
        'Dikdörtgenin ardışık iki kenarının (kısa + uzun) toplamı çevrenin tam <b>yarısıdır</b>.',
        'Bahçenin etrafına <b>k sıra tel</b> çekilecekse bulunan çevre uzunluğu k ile çarpılır.'
      ]
    },
    {
      tema: 3, baslik: 'Çevresi Aynı Olan Dikdörtgenler',
      anahtar: ['çevresi aynı', 'çevre uzunluğu aynı'],
      formul: 'Kısa Kenar + Uzun Kenar = Çevre ÷ 2',
      maddeler: [
        'Çevresi verilen dikdörtgenin kaç farklı şekilde çizileceğini bulmak için önce çevre 2’ye bölünür.',
        'Toplamları yarı çevreyi veren doğal sayı çiftleri (1’den başlayarak) sırayla yazılır.'
      ]
    },
    {
      tema: 3, baslik: 'Dikdörtgenin Alanı',
      anahtar: ['dikdörtgenin alanı'],
      formul: 'Dikdörtgen Alanı = Kısa × Uzun   |   Kare Alanı = a × a',
      maddeler: [
        'Bir şeklin kapladığı yüzey miktarına <b>alan</b> denir (cm², m² ile ölçülür).',
        'İçinden parça kesilen veya boşluk bulunan şekillerde: <b>Boyalı Alan = Tüm Alan − Boşlukların Alanı</b>.'
      ]
    },
    {
      tema: 3, baslik: 'Alanları Aynı Olan Dikdörtgenler',
      anahtar: ['alanları aynı'],
      formul: 'Kenarlar Yaklaştıkça Çevre KÜÇÜLÜR  |  Uzaklaştıkça Çevre BÜYÜR',
      maddeler: [
        'Alanı sabit doğal sayı kenarlı dikdörtgenlerde <b>en büyük çevre</b> için kenarlar <b>1 ve Alan</b> seçilir.',
        '<b>En küçük çevre</b> için çarpımları alanı veren birbirine <b>en yakın</b> iki doğal sayı seçilir.'
      ]
    },
    {
      tema: 3, baslik: 'Çevre ve Alan Problemleri',
      anahtar: ['çevre ve alan problemleri'],
      formul: 'Köşeden Kare Kesilirse: Alan Azalır, Çevre DEĞİŞMEZ!',
      maddeler: [
        'L, T veya basamaklı birleşik şekillerin <b>alanı</b> bulunurken şekil çizgilerle bildiğimiz dikdörtgenlere ayrılır.',
        'Şeklin içindeki ortak yapışma çizgileri çevreye <b>dahil edilmez</b>; yalnızca dış sınır toplanır.'
      ]
    },

    // 4. TEMA
    {
      tema: 4, baslik: 'Kesirler ve Birim Kesir',
      anahtar: ['birim kesir'],
      formul: 'Birim Kesir = 1 / Payda   |   Paydası Küçük Olan Birim Kesir BÜYÜKTÜR',
      maddeler: [
        'Bir bütünün eş parçalarından yalnız 1 tanesini gösteren (payı 1 olan) kesirlere <b>birim kesir</b> denir.',
        'Pasta daha az dilime bölünürse 1 dilimi daha büyük olur: <b>1/3 > 1/5 > 1/10</b>.',
        'Bir çubuk <b>n yerinden</b> kesilirse <b>n + 1 eş parça</b> oluşur!'
      ]
    },
    {
      tema: 4, baslik: 'Denk Kesirler',
      anahtar: ['denk kesirler'],
      formul: 'Genişletme: (a×k) / (b×k)   |   Sadeleştirme: (a÷k) / (b÷k)',
      maddeler: [
        'Bir kesrin pay ve paydasını sıfırdan farklı aynı sayıyla çarpmaya <b>genişletme</b>, bölmeye <b>sadeleştirme</b> denir.',
        'Dikkat: Pay ve paydaya aynı sayıyı toplamak veya çıkarmak denk kesir <b>oluşturmaz</b>!'
      ]
    },
    {
      tema: 4, baslik: 'Basit, Bileşik ve Tam Sayılı Kesir',
      anahtar: ['bileşik ve tam sayılı', 'tam sayılı kesir'],
      formul: 'a tam b/c = (a × c + b) / c   |   Pay ≥ Payda ➔ Bileşik Kesir',
      maddeler: [
        '<b>Basit Kesir:</b> Pay < Payda (her zaman 0 ile 1 arasındadır; tüm birim kesirler aynı zamanda basit kesirdir).',
        '<b>Bileşik Kesir:</b> Pay ≥ Payda (<b>Payı paydasına eşit</b> olan 7/7, 13/13 gibi kesirler de bileşik kesirdir!).',
        'Bileşik kesri tam sayılıya çevirirken Pay ÷ Payda yapılır: <b>Bölüm</b> tam kısım, <b>Kalan</b> pay olur; payda değişmez.'
      ]
    },
    {
      tema: 4, baslik: 'Kesirlerde Sıralama',
      anahtar: ['kesirlerde sıralama', 'kesirlerde karşılaştırma'],
      formul: 'Paydalar Eşitse: Payı Büyük >   |   Paylar Eşitse: Paydası Küçük >',
      maddeler: [
        'Pay ve paydalar farklıysa kesirler genişletilerek <b>paydalar eşitlenir</b>.',
        'Bileşik kesirleri sıralarken tam sayılı kesre çevirip önce <b>tam kısımlarına</b> bakmak çok hız kazandırır!'
      ]
    },
    {
      tema: 4, baslik: 'Kesirlerin Ondalık Gösterimi ve Sayı Doğrusu',
      anahtar: ['ondalık gösterim'],
      formul: 'Altın Çarpanlar:  2×5 = 10  |  4×25 = 100  |  5×20 = 100  |  8×125 = 1000',
      maddeler: [
        'Payda 10 ise virgülden sonra <b>1</b>, 100 ise <b>2</b>, 1000 ise <b>3 basamak</b> bulunur (örn. 7/100 = 0,07).',
        'Paydası 75, 300, 700 gibi sayılarda önce <b>sadeleştirip</b> (25 veya 100 yapıp) sonra genişlet!',
        'Ondalık kısmın en sağına sıfır eklemek değeri değiştirmez: <b>5,4 = 5,40 = 5,400</b>.'
      ]
    },
    {
      tema: 4, baslik: 'Yüzdeler',
      anahtar: ['yüzdeler'],
      formul: 'a / 100 = 0,aa = %a   |   1/2 = %50  •  1/4 = %25  •  3/4 = %75  •  1/5 = %20',
      maddeler: [
        'Paydası 100 olan kesirler <b>% (yüzde)</b> sembolüyle yazılır. Payda 100 değilse genişletme/sadeleştirme ile 100 yapılır.',
        'Dikkat: <b>0,4 = 0,40 = %40</b> iken <b>0,04 = %4</b>’tür!'
      ]
    },
    {
      tema: 4, baslik: 'Kesir, Yüzde ve Ondalık Karşılaştırma',
      anahtar: ['kesir, yüzde ve ondalık'],
      formul: 'Altın Kural: Hepsini YÜZDE (%) Gösterimine Çevirip Sırala!',
      maddeler: [
        'Kesir, ondalık ve yüzde bir arada verildiğinde üçünü de paydası 100 olacak şekilde <b>%</b> cinsine çevir.',
        'Örnek: 0,4 = %40,  3/5 = 60/100 = %60,  %38 ➔ %60 > %40 > %38.'
      ]
    },

    // 5. TEMA
    {
      tema: 5, baslik: 'İstatistiksel Araştırma Süreci',
      anahtar: ['istatistiksel araştırma', 'araştırma sorusu'],
      formul: 'Araştırma Sorusu = Belirli Bir Örneklem Grubu + Birden Çok Değişen Veri',
      maddeler: [
        'Tek bir kişiye sorulan veya tek kesin cevabı olan sorular ("Türkiye’nin başkenti?", "Ali’nin yaşı?") araştırma sorusu <b>değildir</b>.',
        'Üzerinde araştırma yapılan hedef gruba <b>örneklem</b>, toplanan bilgilere <b>veri</b> denir.'
      ]
    },
    {
      tema: 5, baslik: 'Veri Toplama ve Görselleştirme (Çetele & Sıklık)',
      anahtar: ['veri toplama', 'analize hazırlama', 'çetele', 'sıklık'],
      formul: 'Çetele: 4 Dikey + 1 Çapraz Çizgi = 5 Veri',
      maddeler: [
        '<b>Çetele tablosu</b> verileri beşerli çizgi gruplarıyla, <b>sıklık tablosu</b> ise doğrudan sayılarla gösterir.',
        'Tablo başlığında <b>(×1000)</b> veya <b>(Her sembol = 2 kişi)</b> gibi ölçek uyarıları varsa mutlaka çarpmayı yap!'
      ]
    },
    {
      tema: 5, baslik: 'Nokta Grafiği',
      anahtar: ['nokta grafiği'],
      formul: 'Grup Değeri = Nokta Sayısı × (1 Noktanın Temsil Ettiği Miktar)',
      maddeler: [
        'Yatay eksendeki her kategori üzerine veri adedi kadar üst üste nokta konularak oluşturulur.',
        '"Her nokta 50 kg’ı göstermektedir" gibi ölçek açıklamalarını her zaman ilk önce oku!'
      ]
    },
    {
      tema: 5, baslik: 'Sütun Grafiği',
      anahtar: ['sütun grafiği'],
      formul: 'Toplam Gelir = Σ (Satış Adedi × Birim Fiyat)',
      maddeler: [
        'Dikey veya yatay sütunların hizalandığı sayı ekseni okunarak kategoriler karşılaştırılır.',
        'İkili grafik sorularında (1. grafik adet, 2. grafik fiyat/kütle) aynı ürünün iki grafikteki değerleri eşleştirilir.'
      ]
    },
    {
      tema: 5, baslik: 'Daire Grafiği',
      anahtar: ['daire grafiği'],
      formul: 'Tam Daire = %100 (360°) | Yarım = %50 (180°) | Çeyrek = %25 (90°)',
      maddeler: [
        'Bir verinin bütün içindeki payını görmek için en uygun grafiktir; en büyük dilim en çok veriyi gösterir.',
        'Başlangıç miktarları eşit ürünlerde "satılanlar" grafiğinde dilimi en küçük olandan geriye <b>en fazla kalır</b>!'
      ]
    },
    {
      tema: 5, baslik: 'Yanlış Yorumlamaya Yol Açan Grafikler',
      anahtar: ['yanlış yorumlamaya', 'yanıltıcı'],
      formul: 'Doğru Grafik: 0’dan Başlamalı + Eşit Artmalı + Eşit Sütun Genişliği',
      maddeler: [
        'Sayı ekseninin 0’dan başlamaması veya aralıkların düzensiz artması (0-6-7-8 gibi) sütun boylarını yanıltıcı yapar.',
        'Sütun genişliklerinin birbirinden farklı çizilmesi de görsel yanılgıya yol açar.'
      ]
    },
    {
      tema: 5, baslik: 'Verileri Yorumlama',
      anahtar: ['verileri yorumlama'],
      formul: '1 Birim Kare Değeri = Bilinen Miktar ÷ Sütunun Kare Sayısı',
      maddeler: [
        'Birim kareli zemindeki grafiklerde bilinen bir veriden 1 karenin kaç birime karşılık geldiği bulunur.',
        'Seçim sorularında toplam oy kullanan kişi sorulduğunda <b>geçersiz oyları</b> da eklemeyi unutma!'
      ]
    },

    // 6. TEMA
    {
      tema: 6, baslik: 'Eşitliğin Korunumu',
      anahtar: ['eşitliğin korunumu'],
      formul: 'Sol Kefe Toplamı = Sağ Kefe Toplamı   (Her İki Tarafa Aynı İşlem!)',
      maddeler: [
        'Bir eşitliğin her iki tarafına aynı sayı eklenir, çıkarılır, çarpılır veya bölünürse <b>eşitlik bozulmaz</b>.',
        'Dengedeki terazide her iki kefeden özdeş cisimleri aynı anda silerek bilinmeyeni kolayca bulabilirsin.',
        'İki kefe arasındaki farkı eşitlemek için ağır kefeden <b>farkın tamamı değil, YARISI</b> karşı kefeye aktarılır!'
      ]
    },
    {
      tema: 6, baslik: 'Değişme, Birleşme ve Dağılma Özelliği',
      anahtar: ['değişme', 'birleşme', 'dağılma'],
      formul: 'a × (b + c) = (a × b) + (a × c)   |   a × (b − c) = (a × b) − (a × c)',
      maddeler: [
        '<b>Değişme:</b> Toplama ve çarpmada sayıların yeri değişse de sonuç değişmez (a + b = b + a).',
        '<b>Birleşme:</b> Üçlü toplama veya çarpmada parantezin yeri kaydırılsa da sonuç değişmez.',
        '<b>Dağılma:</b> Parantez dışındaki çarpan, parantez içindeki <b>her iki terimle de</b> ayrı ayrı çarpılır!'
      ]
    },
    {
      tema: 6, baslik: 'Bir Sayının Karesi ve Küpü',
      anahtar: ['karesi ve küpü'],
      formul: 'a² = a × a ("a’nın karesi")   |   a³ = a × a × a ("a’nın küpü")',
      maddeler: [
        '<b>Dikkat:</b> 4² demek 4 × 2 = 8 değil, <b>4 × 4 = 16</b> demektir! 3³ demek 3 × 3 = 9 değil, <b>3 × 3 × 3 = 27</b> demektir!',
        '<b>1</b> sayısı tüm kuvvetlerinde 1’dir (hem tam kare hem tam küptür: 1² = 1³ = 1).',
        'Çok çıkanlar: 11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 4³=64, 5³=125, 6³=216.'
      ]
    },
    {
      tema: 6, baslik: 'İşlem Önceliği',
      anahtar: ['işlem önceliği'],
      formul: '1) Üslü Sayılar  ➔  2) Parantez İçi  ➔  3) × veya ÷  ➔  4) + veya −',
      maddeler: [
        'Çarpma ile bölme kendi arasında, toplama ile çıkarma kendi arasında <b>eşit önceliklidir</b>.',
        'Eşit öncelikli işlemler yan yana geldiğinde (örn. 44 − 7 + 4) işlem mutlaka <b>soldan sağa sırayla</b> yapılır!'
      ]
    },
    {
      tema: 6, baslik: 'Örüntüler',
      anahtar: ['örüntüler'],
      formul: 'n. Adım = 1. Adım + (n − 1) × Sabit Artış Miktarı',
      maddeler: [
        'Belirli bir kurala göre artan veya azalan sayı/şekil dizilerine <b>örüntü</b>, her öğeye <b>terim</b> denir.',
        'Sabit artış miktarı (+k) kuraldaki adım sayısının çarpanıdır (Örn. 4, 10, 16... +6 arttığı için <b>6 × Adım − 2</b>).'
      ]
    },
    {
      tema: 6, baslik: 'Algoritma ve Akış Şeması',
      anahtar: ['algoritma'],
      formul: 'Elips: Başla/Bitir | Paralelkenar: Veri Girişi | Dikdörtgen: İşlem | Eşkenar Dörtgen: Karar',
      maddeler: [
        'Bir problemi çözmek için izlenen sıralı adımlara <b>algoritma</b>, şekillerle gösterimine <b>akış şeması</b> denir.',
        'Akış şemasında oklar takip edilerek girilen sayılar işlem kutusundaki formülde yerine konulur.'
      ]
    },

    // 7. TEMA
    {
      tema: 7, baslik: 'Veriden Olasılığa ve Olasılık Spektrumu',
      anahtar: ['veriden olasılığa', 'olasılık spektrumu'],
      formul: 'İmkânsız: 0 (%0) | Az: 0–½ | Eşit: ½ (%50) | Çok: ½–1 | Kesin: 1 (%100)',
      maddeler: [
        'Bir olayın olasılık değeri <b>en az 0, en fazla 1</b> olabilir (1’den büyük bileşik kesir veya >%100 olamaz!).',
        'Miktarı eşit olan durumlar <b>eş olasılıklı</b>, yarımdan az olanlar <b>az olasılıklı</b>, yarımdan çok olanlar <b>çok olasılıklıdır</b>.'
      ]
    },
    {
      tema: 7, baslik: 'Olasılık Değerini Kesir, Yüzde ve Ondalıkla İfade Etme',
      anahtar: ['olasılık değerini kesir', 'ondalık gösterimle ifade'],
      formul: 'Olasılık = İstenen Durum Sayısı / Tüm Olası Durumların Sayısı',
      maddeler: [
        'Bulunan kesir genişletilerek veya sadeleştirilerek ondalık (0,25) ve yüzde (%25) şeklinde ifade edilir.',
        'Bir olayın <b>olma olasılığı ile olmama olasılığının toplamı daima 1 (%100)</b>’dir!'
      ]
    }
  ];

  function soruyaUygunKonuKartiBul(soru) {
    if (!soru) return KONU_KUTUPHANESI[0];
    const alt = String(soru.altKonu || '').toLocaleLowerCase('tr-TR');
    const tNo = Number(soru.temaNo) || 1;
    const testNo = Number(soru.testNo) || 1;

    // 1) Aynı temada anahtar kelime eşleşmesi
    const temaKartlari = KONU_KUTUPHANESI.filter((k) => k.tema === tNo);
    for (const kart of temaKartlari) {
      if (kart.anahtar.some((ak) => alt.includes(ak))) {
        return kart;
      }
    }

    // 2) Beceri testleri veya genel başlık için o temanın test numarasına göre en uygun özet
    if (/beceri/i.test(alt)) {
      return {
        tema: tNo,
        baslik: `${TEMA_BILGILERI[tNo].kisa} • Beceri Temelli Strateji Özeti`,
        formul: temaKartlari.map((k) => k.formul.split('|')[0].trim()).slice(0, 3).join('  •  '),
        maddeler: [
          `<b>1. Veriyi Parçala:</b> Yeni nesil sorularda üstteki kural/örnek kutusunu dikkatle oku; soru o kuralın birebir uygulamasıdır.`,
          `<b>2. Temel Kurallar:</b> ${temaKartlari.slice(0, 3).map((k) => `<b>${k.baslik.split(' ')[0]}:</b> ${k.formul}`).join(' | ')}`,
          `<b>3. Birim ve Kök Kontrolü:</b> Soru kökündeki <i>"en az, en fazla, olamaz, yanlıştır"</i> ifadelerine ve birim dönüşümlerine dikkat et!`
        ]
      };
    }

    // 3) Test numarasına göre akıllı yedek (7. Tema vb.)
    if (tNo === 7) {
      return testNo >= 3 ? temaKartlari[1] : temaKartlari[0];
    }
    return temaKartlari[0] || KONU_KUTUPHANESI[0];
  }

  /* --------------------------------------------------------------------------
   * 2. VERİ YÖNETİMİ (LOCALSTORAGE SINAV KAYITLARI VE TEKRAR HAVUZU)
   * -------------------------------------------------------------------------- */
  function bosVeriSablonu() {
    return {
      surum: 2,
      gocTamamlandi: false,
      testKayitlari: {},
      tekrarHavuzu: {}
    };
  }

  function veriOku() {
    try {
      const ham = localStorage.getItem(SINAV_KAYIT_KEY);
      if (ham) {
        const v = JSON.parse(ham);
        if (v && typeof v === 'object') {
          v.testKayitlari = v.testKayitlari || {};
          v.tekrarHavuzu = v.tekrarHavuzu || {};
          return v;
        }
      }
    } catch (_) {}
    return bosVeriSablonu();
  }

  function veriYaz(veri) {
    try {
      localStorage.setItem(SINAV_KAYIT_KEY, JSON.stringify(veri));
    } catch (_) {}
  }

  function testAnahtari(temaNo, testNo) {
    return `t${temaNo}_test${testNo}`;
  }

  // Tüm 868 kitap sorusunu eksiksiz topla
  function tumKitapSorulariniAl() {
    const liste = [];
    const gorulen = new Set();

    const ekle = (s) => {
      if (!s || !s.id || String(s.id).startsWith('ornek_t') || String(s.id).startsWith('ikiz_')) return;
      if (!s.temaNo || !s.testNo) return;
      if (gorulen.has(s.id)) return;
      gorulen.add(s.id);
      liste.push(s);
    };

    (window.SORU_PAKETLERI || []).forEach((pk) => (pk.sorular || []).forEach(ekle));

    const app = window.Mat5Uygulama;
    if (app && typeof app === 'object') {
      Object.keys(app).forEach((k) => {
        if (Array.isArray(app[k])) app[k].forEach(ekle);
      });
    }

    return liste.sort((a, b) => (a.temaNo - b.temaNo) || (a.testNo - b.testNo) || (a.soruNo - b.soruNo));
  }

  function testSorulariniAl(temaNo, testNo) {
    return tumKitapSorulariniAl().filter((s) => s.temaNo === Number(temaNo) && s.testNo === Number(testNo));
  }

  function testEtiketiOlustur(temaNo, testNo) {
    const sinirlar = { 1: 21, 2: 21, 3: 7, 4: 11, 5: 7, 6: 11, 7: 4 };
    const bSinir = sinirlar[temaNo] || 99;
    if (testNo >= bSinir) {
      if (temaNo === 5) return 'Beceri Testi (Test 7)';
      return `Beceri Testi ${testNo - bSinir + 1} (Test ${testNo})`;
    }
    return `Test ${testNo}`;
  }

  // İlk kurulumda eski kayıttaki doğru çözülmüş soruları koruyarak aktar
  function eskiKayitlariAktar() {
    const veri = veriOku();
    if (veri.gocTamamlandi) return;
    veri.gocTamamlandi = true;

    try {
      const eskiHam = localStorage.getItem(ESKI_KAYIT_KEY);
      if (eskiHam) {
        const eski = JSON.parse(eskiHam) || {};
        const cozulen = eski.cozulenSoruIdleri || {};
        const tum = tumKitapSorulariniAl();
        const harita = new Map(tum.map((s) => [s.id, s]));

        Object.keys(cozulen).forEach((sId) => {
          if (!cozulen[sId]) return;
          const s = harita.get(sId);
          if (!s) return;
          const tKey = testAnahtari(s.temaNo, s.testNo);
          if (!veri.testKayitlari[tKey]) {
            veri.testKayitlari[tKey] = {
              temaNo: s.temaNo,
              testNo: s.testNo,
              cevaplar: {},
              tamamlandi: false,
              puan: null,
              oncekiPuan: null,
              denemeSayisi: 1,
              sonGuncelleme: Date.now()
            };
          }
          if (!veri.testKayitlari[tKey].cevaplar[s.id]) {
            veri.testKayitlari[tKey].cevaplar[s.id] = {
              secilen: s.dogru,
              dogruSik: s.dogru,
              durum: 'dogru',
              zaman: Date.now()
            };
          }
        });

        // Eğer bir testin tüm soruları çözülmüşse puanını hesapla
        Object.keys(veri.testKayitlari).forEach((tKey) => {
          const tk = veri.testKayitlari[tKey];
          const tSorular = testSorulariniAl(tk.temaNo, tk.testNo);
          if (tSorular.length > 0 && Object.keys(tk.cevaplar).length >= tSorular.length) {
            const dSayi = tSorular.filter((x) => tk.cevaplar[x.id] && tk.cevaplar[x.id].durum === 'dogru').length;
            tk.tamamlandi = true;
            tk.puan = Math.round((dSayi / tSorular.length) * 100);
          }
        });
      }
    } catch (_) {}

    veriYaz(veri);
  }

  function testIstatistikHesapla(temaNo, testNo, veriNesnesi) {
    const veri = veriNesnesi || veriOku();
    const tSorular = testSorulariniAl(temaNo, testNo);
    const tKey = testAnahtari(temaNo, testNo);
    const tk = veri.testKayitlari[tKey] || { cevaplar: {}, tamamlandi: false, puan: null, oncekiPuan: null, denemeSayisi: 1 };

    let dogru = 0, yanlis = 0, cozumeBakildi = 0;
    tSorular.forEach((s) => {
      const cv = tk.cevaplar[s.id];
      if (!cv) return;
      if (cv.durum === 'dogru') dogru++;
      else if (cv.durum === 'yanlis') yanlis++;
      else if (cv.durum === 'cozume_bakildi') cozumeBakildi++;
    });

    const cevaplanan = dogru + yanlis + cozumeBakildi;
    const toplam = tSorular.length;
    const bos = Math.max(0, toplam - cevaplanan);
    const canliPuan = toplam > 0 ? Math.round((dogru / toplam) * 100) : 0;

    return {
      tKey,
      toplam,
      dogru,
      yanlis,
      cozumeBakildi,
      cevaplanan,
      bos,
      tamamlandi: Boolean(tk.tamamlandi),
      puan: tk.puan !== null && tk.puan !== undefined ? tk.puan : canliPuan,
      oncekiPuan: tk.oncekiPuan,
      denemeSayisi: tk.denemeSayisi || 1,
      kayit: tk
    };
  }

  // Sınavı Bitir ve 100 Üzerinden Puanla
  function sinaviBitirVePuanla(temaNo, testNo) {
    const veri = veriOku();
    const tKey = testAnahtari(temaNo, testNo);
    const tSorular = testSorulariniAl(temaNo, testNo);
    if (!tSorular.length) return;

    if (!veri.testKayitlari[tKey]) {
      veri.testKayitlari[tKey] = {
        temaNo, testNo, cevaplar: {}, tamamlandi: false,
        puan: null, oncekiPuan: null, denemeSayisi: 1, sonGuncelleme: Date.now()
      };
    }
    const tk = veri.testKayitlari[tKey];
    let dogru = 0;
    tSorular.forEach((s) => {
      if (tk.cevaplar[s.id] && tk.cevaplar[s.id].durum === 'dogru') dogru++;
    });
    tk.tamamlandi = true;
    tk.puan = Math.round((dogru / tSorular.length) * 100);
    tk.sonGuncelleme = Date.now();
    veriYaz(veri);
  }

  // Sınavı Tekrar Başlat (Önceki puanı hatırlar, sadece ilgili testin şıklarını sıfırlar)
  function sinaviTekrarBaslat(temaNo, testNo) {
    const veri = veriOku();
    const tKey = testAnahtari(temaNo, testNo);
    const tSorular = testSorulariniAl(temaNo, testNo);
    if (!tSorular.length) return;

    const mevcut = veri.testKayitlari[tKey];
    const eskiPuan = mevcut && mevcut.puan !== null ? mevcut.puan : null;
    const yeniDeneme = mevcut ? (mevcut.denemeSayisi || 1) + 1 : 1;

    veri.testKayitlari[tKey] = {
      temaNo: Number(temaNo),
      testNo: Number(testNo),
      cevaplar: {},
      tamamlandi: false,
      puan: null,
      oncekiPuan: eskiPuan,
      denemeSayisi: yeniDeneme,
      sonGuncelleme: Date.now()
    };
    veriYaz(veri);

    // Eski motordaki cozulenSoruIdleri kaydından da bu testin sorularını temizle ki tekrar puan alabilsin
    try {
      const eskiHam = localStorage.getItem(ESKI_KAYIT_KEY);
      if (eskiHam) {
        const eski = JSON.parse(eskiHam) || {};
        if (eski.cozulenSoruIdleri) {
          tSorular.forEach((s) => { delete eski.cozulenSoruIdleri[s.id]; });
          localStorage.setItem(ESKI_KAYIT_KEY, JSON.stringify(eski));
        }
      }
    } catch (_) {}

    tekrarModuAktifSoruId = null;
    const app = window.Mat5Uygulama;
    if (app) {
      sekmeAc('soru');
      app.soruYukle(tSorular[0]);
    }
  }

  function havuzaEkleVeyaCikar(soru, neden, zorlaEkle) {
    if (!soru || !soru.id || String(soru.id).startsWith('ikiz_')) return false;
    const veri = veriOku();
    const mevcut = Boolean(veri.tekrarHavuzu[soru.id]);

    if (mevcut && !zorlaEkle) {
      delete veri.tekrarHavuzu[soru.id];
      veriYaz(veri);
      havuzSekmeRozetiGuncelle();
      return false;
    }

    veri.tekrarHavuzu[soru.id] = {
      id: soru.id,
      temaNo: soru.temaNo,
      testNo: soru.testNo,
      soruNo: soru.soruNo,
      altKonu: soru.altKonu || '',
      sayfaNo: soru.sayfaNo || '',
      neden: neden || (veri.tekrarHavuzu[soru.id] && veri.tekrarHavuzu[soru.id].neden) || 'manuel',
      eklenmeZamani: Date.now(),
      tekrarCozulduMu: false
    };
    veriYaz(veri);
    havuzSekmeRozetiGuncelle();
    return true;
  }

  /* --------------------------------------------------------------------------
   * 3. STİL KATMANI (YENİ YERLEŞİM, SINAV ROZETLERİ, TABLOLAR VE FORMÜLLER)
   * -------------------------------------------------------------------------- */
  function stilleriYukle() {
    if (document.getElementById('m5-sinav-formul-css')) return;
    const st = document.createElement('style');
    st.id = 'm5-sinav-formul-css';
    st.textContent = `
      /* Eski yüzen Büyüt butonunu tamamen devre dışı bırak */
      .m5-gorsel-buyut-btn { display: none !important; }

      /* Sol soru kutusu: Üstte ince kontrol şeridi + altta tertemiz görsel */
      .m5-soru-sol-sutun {
        padding: 0 !important;
        overflow: hidden !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
      }
      .m5-sol-ust-serit {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        background: #f1f5f9;
        border-bottom: 1.5px solid #e2e8f0;
        flex-shrink: 0;
        z-index: 16;
      }
      .m5-sol-gorsel-govde {
        padding: 8px;
        overflow: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
      }
      .m5-soru-sol-sutun .m5-kitap-kart-sarmal img {
        max-height: calc(100vh - 268px) !important;
        cursor: zoom-in;
      }
      .m5-soru-split.gorsel-tam .m5-soru-sol-sutun .m5-kitap-kart-sarmal img {
        max-height: 76vh !important;
        cursor: zoom-out;
      }
      .m5-soru-sag-sutun {
        max-height: calc(100vh - 232px) !important;
      }

      /* Şık kilit durumları (Doğru / Yanlış) */
      .m5-sik-btn.sinav-yanlis-secim {
        background: #fee2e2 !important;
        border-color: #ef4444 !important;
        color: #991b1b !important;
        opacity: 1 !important;
      }
      .m5-sik-btn.sinav-yanlis-secim .m5-sik-harf {
        background: #dc2626 !important;
        color: #ffffff !important;
      }
      .m5-sik-btn.sinav-dogru-goster {
        background: #dcfce7 !important;
        border: 2px solid #16a34a !important;
        color: #14532d !important;
        opacity: 1 !important;
      }
      .m5-sik-btn.sinav-dogru-goster .m5-sik-harf {
        background: #16a34a !important;
        color: #ffffff !important;
      }

      /* Soru bloğunun altında tam genişlikli bağımsız Önceki / Sonraki ve Sınav Barı */
      .m5-soru-alt-gezinme {
        margin-top: 10px;
        padding: 8px 12px !important;
        background: #f8fafc;
        border: 1.5px solid #cbd5e1;
        border-radius: 12px !important;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
        position: relative;
        z-index: 16;
      }
      .m5-gezinme-btn {
        border: 1.5px solid #cbd5e1;
        background: #ffffff;
        color: #0f172a;
        font-weight: 800;
        font-size: 13px;
        padding: 7px 15px;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .m5-gezinme-btn:hover:not(:disabled) {
        background: #e2e8f0;
      }
      .m5-gezinme-btn.sonraki-vurgu {
        background: var(--m5-vurgu, #2563eb);
        border-color: var(--m5-vurgu, #2563eb);
        color: #ffffff;
      }
      .m5-gezinme-btn.sonraki-vurgu:hover:not(:disabled) {
        filter: brightness(1.08);
      }
      .m5-gezinme-btn:disabled {
        opacity: 0.42;
        cursor: not-allowed;
      }

      /* Test Sonu 100 Puanlık Karne Bandı */
      .m5-sinav-sonuc-karti {
        background: linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%);
        border: 2px solid #3b82f6;
        border-radius: 13px !important;
        padding: 10px 14px !important;
        margin-bottom: 8px !important;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        z-index: 16;
      }

      /* Özel Görünüm Panelleri (Sınav Tablosu, Tekrar Havuzu, Formüller) */
      .m5-ozel-gorunum {
        max-width: 1360px;
        margin: 0 auto;
        width: 100%;
        display: none;
        flex-direction: column;
        gap: 14px;
        padding-bottom: 24px;
      }
      .m5-ozel-gorunum.aktif { display: flex; }

      .m5-panel-kart {
        background: #ffffff;
        border: 1.5px solid #e2e8f0;
        border-radius: 15px;
        padding: 14px 16px;
        box-shadow: 0 3px 10px rgba(15,23,42,0.04);
      }

      .m5-sinav-kutu-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(152px, 1fr));
        gap: 9px;
        margin-top: 10px;
      }
      .m5-sinav-kutu {
        border-radius: 11px;
        padding: 9px 10px;
        border: 1.5px solid #cbd5e1;
        background: #f8fafc;
        cursor: pointer;
        transition: transform 0.12s ease, box-shadow 0.12s ease;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .m5-sinav-kutu:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(15,23,42,0.09);
      }
      .m5-sinav-kutu.tamam {
        background: #f0fdf4;
        border-color: #22c55e;
      }
      .m5-sinav-kutu.yarim {
        background: #fffbeb;
        border-color: #f59e0b;
      }

      /* İnteraktif Çarpım Tablosu */
      .m5-carpim-tablo {
        border-collapse: collapse;
        width: 100%;
        max-width: 660px;
        font-size: 12.5px;
        text-align: center;
        user-select: none;
      }
      .m5-carpim-tablo th, .m5-carpim-tablo td {
        border: 1px solid #cbd5e1;
        padding: 6px 4px;
        font-weight: 700;
        transition: background 0.08s ease;
      }
      .m5-carpim-tablo th {
        background: #1e3a8a;
        color: #ffffff;
        font-weight: 900;
      }
      .m5-carpim-tablo td {
        background: #ffffff;
        cursor: pointer;
      }
      .m5-carpim-tablo td.eksen-vurgu {
        background: #dbeafe !important;
        color: #1e40af;
      }
      .m5-carpim-tablo td.kesisim-vurgu {
        background: #f59e0b !important;
        color: #ffffff !important;
        font-weight: 900;
        transform: scale(1.08);
      }
    `;
    document.head.appendChild(st);
  }

  /* --------------------------------------------------------------------------
   * 4. ÜST SEKMELERİ DÜZENLEME VE 4 ANA GÖRÜNÜM YÖNETİMİ
   * -------------------------------------------------------------------------- */
  let aktifGorunumAdi = 'soru';
  let tekrarModuAktifSoruId = null;
  let sonKitapSorusu = null;
  let ikizKaynakMod = 'soru'; // 'soru' | 'havuz'
  const onYuklenenGorseller = new Set();

  function komsuGorselleriOnYukle(soru) {
    if (!soru || !soru.temaNo || !soru.testNo) return;
    const tSorular = testSorulariniAl(soru.temaNo, soru.testNo);
    const idx = tSorular.findIndex((x) => x.id === soru.id);
    const adaylar = [];
    if (idx >= 0 && idx + 1 < tSorular.length) adaylar.push(tSorular[idx + 1]);
    if (idx >= 0 && idx + 2 < tSorular.length) adaylar.push(tSorular[idx + 2]);
    if (idx >= tSorular.length - 2) {
      const sonrakiTest = testSorulariniAl(soru.temaNo, soru.testNo + 1);
      if (sonrakiTest.length) adaylar.push(sonrakiTest[0]);
    }
    adaylar.forEach((ad) => {
      const m = String(ad.svg || '').match(/src="([^"]+)"/);
      if (m && m[1] && !onYuklenenGorseller.has(m[1])) {
        onYuklenenGorseller.add(m[1]);
        const img = new Image();
        img.decoding = 'async';
        img.src = m[1];
      }
    });
  }

  function havuzSekmeRozetiGuncelle() {
    const btn = document.getElementById('m5-sekme-havuz');
    if (!btn) return;
    const veri = veriOku();
    const adet = Object.keys(veri.tekrarHavuzu || {}).length;
    btn.innerHTML = `⭐ Tekrar Havuzu <span style="background:${adet > 0 ? '#f59e0b' : '#94a3b8'};color:#fff;padding:1px 6px;border-radius:99px;font-size:11px;margin-left:3px;">${adet}</span>`;
  }

  function sekmeAc(hedefAd) {
    aktifGorunumAdi = hedefAd;
    const sahneIcerik = document.querySelector('.m5-sahne-icerik');
    if (!sahneIcerik) return;

    // Mevcut tüm görünüm divlerini gizle
    Array.from(sahneIcerik.children).forEach((ch) => {
      if (ch.id && ch.id.startsWith('m5-gorunum-')) {
        ch.style.display = 'none';
        ch.classList.remove('aktif');
      }
      if (ch.classList && ch.classList.contains('m5-ozel-gorunum')) {
        ch.classList.remove('aktif');
        ch.style.display = 'none';
      }
    });

    // Sekme butonlarının aktifliğini güncelle
    ['soru', 'sinavlar', 'havuz', 'formuller', 'matbot'].forEach((k) => {
      const b = document.getElementById(`m5-sekme-${k}`);
      if (b) {
        const secili = k === hedefAd;
        b.classList.toggle('aktif', secili);
        b.style.background = secili ? 'var(--m5-vurgu, #2563eb)' : '#e2e8f0';
        b.style.color = secili ? '#ffffff' : '#1e293b';
      }
    });

    if (hedefAd === 'soru') {
      const soruEl = document.getElementById('m5-gorunum-soru');
      if (soruEl) {
        soruEl.style.display = '';
        soruEl.classList.add('aktif');
      }
      const app = window.Mat5Uygulama;
      if (app && app.ustCanvasMotor) {
        setTimeout(() => app.ustCanvasMotor.boyutEsitle(), 50);
      }
    } else if (hedefAd === 'sinavlar') {
      sinavTablosuCiz();
      const el = document.getElementById('m5-ozel-sinavlar');
      if (el) { el.style.display = 'flex'; el.classList.add('aktif'); }
    } else if (hedefAd === 'havuz') {
      tekrarHavuzuCiz();
      const el = document.getElementById('m5-ozel-havuz');
      if (el) { el.style.display = 'flex'; el.classList.add('aktif'); }
    } else if (hedefAd === 'formuller') {
      formullerSayfasiCiz();
      const el = document.getElementById('m5-ozel-formuller');
      if (el) { el.style.display = 'flex'; el.classList.add('aktif'); }
    } else if (hedefAd === 'matbot') {
      const app = window.Mat5Uygulama;
      if (app && typeof app.matbotCiz === 'function') app.matbotCiz();
      const el = document.getElementById('m5-gorunum-matbot');
      if (el) { el.style.display = 'block'; el.classList.add('aktif'); }
    }
  }

  function ustSekmeleriKur() {
    const sekmeBar = document.querySelector('.m5-sahne-sekmeler');
    const sahneIcerik = document.querySelector('.m5-sahne-icerik');
    if (!sekmeBar || !sahneIcerik) return;

    // Eski "Soru Sahnesi", "7 Tema Keşif Haritası", "Şimdi Öğretmen Sensin!", "Canlı PDF" butonlarını gizle
    Array.from(sekmeBar.querySelectorAll('button')).forEach((btn) => {
      const tx = (btn.textContent || '').trim();
      if (/Soru Sahnesi|Keşif Haritası|Öğretmen Sensin|Canlı PDF/i.test(tx)) {
        btn.style.display = 'none';
      }
    });

    if (!document.getElementById('m5-yeni-sekme-grubu')) {
      const grup = document.createElement('div');
      grup.id = 'm5-yeni-sekme-grubu';
      grup.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-right:8px;';
      grup.innerHTML = `
        <button type="button" id="m5-sekme-soru" class="m5-btn aktif" style="font-weight:800;">📝 Soru & Sınav Sahnesi</button>
        <button type="button" id="m5-sekme-sinavlar" class="m5-btn" style="font-weight:800;">📊 Sınavlar & Puan Tablosu</button>
        <button type="button" id="m5-sekme-havuz" class="m5-btn" style="font-weight:800;">⭐ Tekrar Havuzu</button>
        <button type="button" id="m5-sekme-formuller" class="m5-btn" style="font-weight:800;">📐 Formüller & Tablolar</button>
        <button type="button" id="m5-sekme-matbot" class="m5-btn" style="font-weight:800;">🤖 Öğretmen Sensin!</button>
      `;
      sekmeBar.insertBefore(grup, sekmeBar.firstChild);

      document.getElementById('m5-sekme-soru').onclick = () => sekmeAc('soru');
      document.getElementById('m5-sekme-sinavlar').onclick = () => sekmeAc('sinavlar');
      document.getElementById('m5-sekme-havuz').onclick = () => sekmeAc('havuz');
      document.getElementById('m5-sekme-formuller').onclick = () => sekmeAc('formuller');
      document.getElementById('m5-sekme-matbot').onclick = () => sekmeAc('matbot');
    }

    // 3 Yeni Görünüm Konteynerini .m5-sahne-icerik içine ekle
    ['m5-ozel-sinavlar', 'm5-ozel-havuz', 'm5-ozel-formuller'].forEach((id) => {
      if (!document.getElementById(id)) {
        const d = document.createElement('div');
        d.id = id;
        d.className = 'm5-ozel-gorunum';
        sahneIcerik.appendChild(d);
      }
    });

    // Sol fihristten herhangi bir alt konuya tıklandığında otomatik Soru Sahnesine dön
    const solFihrist = document.getElementById('m5-sol-fihrist');
    if (solFihrist && !solFihrist._sekmeDonusBaglandi) {
      solFihrist._sekmeDonusBaglandi = true;
      solFihrist.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('.m5-altkonu-item')) {
          tekrarModuAktifSoruId = null;
          if (aktifGorunumAdi !== 'soru') sekmeAc('soru');
        }
      });
    }

    havuzSekmeRozetiGuncelle();
    sekmeAc('soru');
  }

  /* --------------------------------------------------------------------------
   * 5. GÖRÜNÜM 2: 92 SINAVLIK GENEL PUAN VE TAKİP TABLOSU
   * -------------------------------------------------------------------------- */
  let sinavFiltreDurum = 'tumu'; // 'tumu' | 'tamam' | 'yapilmamis' | 'yarim'

  function sinavTablosuCiz() {
    const kapsayici = document.getElementById('m5-ozel-sinavlar');
    if (!kapsayici) return;

    const veri = veriOku();
    const tumSorular = tumKitapSorulariniAl();

    // Temalara göre test listesini çıkar
    const temaTestHaritasi = new Map();
    for (let t = 1; t <= 7; t++) temaTestHaritasi.set(t, new Set());
    tumSorular.forEach((s) => {
      if (temaTestHaritasi.has(s.temaNo)) temaTestHaritasi.get(s.temaNo).add(s.testNo);
    });

    let toplamTestSayisi = 0;
    let tamamlananTestSayisi = 0;
    let yarimTestSayisi = 0;
    let puanToplami = 0;

    const temaKartlariHtml = [];

    for (let tNo = 1; tNo <= 7; tNo++) {
      const testNolar = Array.from(temaTestHaritasi.get(tNo) || []).sort((a, b) => a - b);
      if (!testNolar.length) continue;

      const tBilgi = TEMA_BILGILERI[tNo];
      let temaTamam = 0;
      const kutularHtml = [];

      testNolar.forEach((testNo) => {
        toplamTestSayisi++;
        const ist = testIstatistikHesapla(tNo, testNo, veri);
        const durum = ist.tamamlandi ? 'tamam' : (ist.cevaplanan > 0 ? 'yarim' : 'yapilmamis');

        if (ist.tamamlandi) {
          tamamlananTestSayisi++;
          temaTamam++;
          puanToplami += ist.puan;
        } else if (ist.cevaplanan > 0) {
          yarimTestSayisi++;
        }

        if (sinavFiltreDurum !== 'tumu' && sinavFiltreDurum !== durum) return;

        const bSinirlar = { 1: 21, 2: 21, 3: 7, 4: 11, 5: 7, 6: 11, 7: 4 };
        const bSinir = bSinirlar[tNo] || 99;
        const kisaBaslik = testNo >= bSinir
          ? (tNo === 5 ? '🌟 Beceri Testi' : `🌟 Beceri ${testNo - bSinir + 1}`)
          : `Test ${testNo}`;

        let puanRozet = `<span style="font-size:11px;font-weight:700;color:#64748b;">⬜ Yapılmadı (${ist.toplam} Soru)</span>`;
        if (ist.tamamlandi) {
          const pRenk = ist.puan >= 85 ? '#15803d' : (ist.puan >= 70 ? '#1d4ed8' : (ist.puan >= 50 ? '#b45309' : '#b91c1c'));
          puanRozet = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:14.5px;font-weight:900;color:${pRenk};">🏆 ${ist.puan} / 100</span>
              <button type="button" data-harita-tekrar="${tNo}_${testNo}" title="Sınavı Baştan Çöz"
                style="border:1px solid #cbd5e1;background:#fff;border-radius:6px;padding:2px 6px;font-size:11px;font-weight:800;cursor:pointer;color:#334155;">🔄 Tekrar</button>
            </div>
            <div style="font-size:11px;font-weight:700;color:#475569;">${ist.dogru}D • ${ist.yanlis}Y • ${ist.bos}B${ist.oncekiPuan !== null ? ` (Önceki: ${ist.oncekiPuan})` : ''}</div>`;
        } else if (ist.cevaplanan > 0) {
          puanRozet = `
            <span style="font-size:12px;font-weight:800;color:#b45309;">⏳ Devam Ediyor (${ist.cevaplanan}/${ist.toplam})</span>
            <span style="font-size:11px;font-weight:700;color:#64748b;">Şu an: ${ist.dogru}D • ${ist.yanlis}Y</span>`;
        }

        kutularHtml.push(`
          <div class="m5-sinav-kutu ${durum}" data-harita-ac="${tNo}_${testNo}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-weight:900;font-size:12.8px;color:#0f172a;">${kisaBaslik}</span>
              <span style="font-size:10.5px;font-weight:800;color:#64748b;">${ist.toplam} S</span>
            </div>
            ${puanRozet}
          </div>`);
      });

      if (!kutularHtml.length) continue;

      temaKartlariHtml.push(`
        <div class="m5-panel-kart">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div style="font-weight:900;font-size:15px;color:${tBilgi.renk};">${tBilgi.ikon} ${tBilgi.ad}</div>
            <div style="font-size:12.5px;font-weight:800;color:#334155;background:#f1f5f9;padding:4px 10px;border-radius:99px;">
              Tamamlanan: ${temaTamam} / ${testNolar.length} Sınav
            </div>
          </div>
          <div class="m5-sinav-kutu-grid">${kutularHtml.join('')}</div>
        </div>`);
    }

    const yapilmamisSayisi = Math.max(0, toplamTestSayisi - tamamlananTestSayisi - yarimTestSayisi);
    const genelOrtalama = tamamlananTestSayisi > 0 ? Math.round(puanToplami / tamamlananTestSayisi) : '—';
    const havuzAdet = Object.keys(veri.tekrarHavuzu || {}).length;

    kapsayici.innerHTML = `
      <div class="m5-panel-kart" style="background:linear-gradient(135deg,#1e3a8a 0%,#312e81 100%);color:#fff;border:none;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="font-size:18px;font-weight:900;">📊 Tüm Sınavlar & 100’lük Puan Tablosu</div>
            <div style="font-size:12.5px;opacity:0.9;margin-top:2px;">Tamamlanan sınavlarının puanlarını görebilir, yapılmamış sınavlara tek tıkla başlayabilir veya istediğin sınavı tekrar başlatabilirsin.</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <div style="background:rgba(255,255,255,0.14);padding:8px 14px;border-radius:11px;text-align:center;">
              <div style="font-size:11px;opacity:0.85;">Tamamlanan</div>
              <div style="font-size:18px;font-weight:900;">${tamamlananTestSayisi} / ${toplamTestSayisi}</div>
            </div>
            <div style="background:rgba(255,255,255,0.14);padding:8px 14px;border-radius:11px;text-align:center;">
              <div style="font-size:11px;opacity:0.85;">Yapılmamış</div>
              <div style="font-size:18px;font-weight:900;">${yapilmamisSayisi}</div>
            </div>
            <div style="background:rgba(255,255,255,0.14);padding:8px 14px;border-radius:11px;text-align:center;">
              <div style="font-size:11px;opacity:0.85;">Genel Ortalama</div>
              <div style="font-size:18px;font-weight:900;color:#fde047;">${genelOrtalama}${genelOrtalama !== '—' ? ' / 100' : ''}</div>
            </div>
            <div style="background:rgba(255,255,255,0.14);padding:8px 14px;border-radius:11px;text-align:center;cursor:pointer;" id="m5-harita-havuz-kisa">
              <div style="font-size:11px;opacity:0.85;">Tekrar Havuzu</div>
              <div style="font-size:18px;font-weight:900;color:#fbbf24;">⭐ ${havuzAdet} Soru</div>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
          ${[
            ['tumu', `Tüm Sınavlar (${toplamTestSayisi})`],
            ['tamam', `✅ Tamamlananlar (${tamamlananTestSayisi})`],
            ['yarim', `⏳ Yarım Kalanlar (${yarimTestSayisi})`],
            ['yapilmamis', `⬜ Yapılmamış Sınavlar (${yapilmamisSayisi})`]
          ].map(([kod, ad]) => `
            <button type="button" data-sinav-filtre="${kod}"
              style="border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:800;cursor:pointer;background:${sinavFiltreDurum === kod ? '#f59e0b' : 'rgba(255,255,255,0.16)'};color:#fff;">
              ${ad}
            </button>`).join('')}
        </div>
      </div>
      ${temaKartlariHtml.length ? temaKartlariHtml.join('') : '<div class="m5-panel-kart" style="text-align:center;font-weight:800;color:#64748b;padding:28px;">Seçili filtreye uygun sınav bulunamadı.</div>'}
    `;

    const havuzKisa = document.getElementById('m5-harita-havuz-kisa');
    if (havuzKisa) havuzKisa.onclick = () => sekmeAc('havuz');

    kapsayici.querySelectorAll('[data-sinav-filtre]').forEach((b) => {
      b.onclick = () => {
        sinavFiltreDurum = b.dataset.sinavFiltre;
        sinavTablosuCiz();
      };
    });

    kapsayici.querySelectorAll('[data-harita-tekrar]').forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        const [tm, ts] = b.dataset.haritaTekrar.split('_').map(Number);
        if (window.confirm(`${tm}. Tema Test ${ts} sınavındaki kayıtlı işaretlerin sıfırlanıp sınav baştan başlatılsın mı?`)) {
          sinaviTekrarBaslat(tm, ts);
        }
      };
    });

    kapsayici.querySelectorAll('[data-harita-ac]').forEach((kutu) => {
      kutu.onclick = () => {
        const [tm, ts] = kutu.dataset.haritaAc.split('_').map(Number);
        const tSorular = testSorulariniAl(tm, ts);
        if (!tSorular.length) return;
        const v = veriOku();
        const tk = v.testKayitlari[testAnahtari(tm, ts)];
        // Yarım kalan bir sınavsa ilk boş sorudan devam etsin, değilse 1. sorudan açılsın
        let hedefSoru = tSorular[0];
        if (tk && !tk.tamamlandi && tk.cevaplar) {
          const ilkBos = tSorular.find((s) => !tk.cevaplar[s.id]);
          if (ilkBos) hedefSoru = ilkBos;
        }
        tekrarModuAktifSoruId = null;
        sekmeAc('soru');
        window.Mat5Uygulama.soruYukle(hedefSoru);
      };
    });
  }

  /* --------------------------------------------------------------------------
   * 6. GÖRÜNÜM 3: ZORLANILAN SORULAR (⭐ TEKRAR HAVUZU)
   * -------------------------------------------------------------------------- */
  let havuzTemaFiltre = 0; // 0 = Tümü, 1..7 = Tema

  function tekrarHavuzuCiz() {
    const kapsayici = document.getElementById('m5-ozel-havuz');
    if (!kapsayici) return;

    const veri = veriOku();
    const tumSorular = tumKitapSorulariniAl();
    const soruMap = new Map(tumSorular.map((s) => [s.id, s]));

    const tumKayitlar = Object.values(veri.tekrarHavuzu || {})
      .filter((k) => soruMap.has(k.id))
      .sort((a, b) => (a.temaNo - b.temaNo) || (a.testNo - b.testNo) || (a.soruNo - b.soruNo));

    const filtreli = havuzTemaFiltre === 0
      ? tumKayitlar
      : tumKayitlar.filter((k) => Number(k.temaNo) === havuzTemaFiltre);

    kapsayici.innerHTML = `
      <div class="m5-panel-kart" style="background:linear-gradient(135deg,#92400e 0%,#b45309 100%);color:#fff;border:none;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="font-size:18px;font-weight:900;">⭐ Zorlandığım & Yanlış Yaptığım Sorular (Tekrar Havuzu)</div>
            <div style="font-size:12.5px;opacity:0.92;margin-top:2px;">
              Testlerde yanlış yaptığın sorular buraya otomatik eklenir; ayrıca her sorunun üstündeki <b>"⭐ Zorlandım"</b> butonuyla istediğin soruyu sınav öncesi tekrar için kaydedebilirsin.
            </div>
          </div>
          ${filtreli.length > 0 ? `
            <button type="button" id="m5-havuz-hepsini-baslat"
              style="background:#fff;color:#92400e;border:none;border-radius:10px;padding:9px 15px;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,0.16);">
              🎯 Havuzdaki İlk Sorudan Tekrara Başla (${filtreli.length})
            </button>` : ''}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" data-havuz-tema="0"
            style="border:none;border-radius:8px;padding:5px 11px;font-size:12px;font-weight:800;cursor:pointer;background:${havuzTemaFiltre === 0 ? '#0f172a' : 'rgba(255,255,255,0.18)'};color:#fff;">
            Tümü (${tumKayitlar.length})
          </button>
          ${[1, 2, 3, 4, 5, 6, 7].map((tNo) => {
            const c = tumKayitlar.filter((x) => Number(x.temaNo) === tNo).length;
            return `<button type="button" data-havuz-tema="${tNo}"
              style="border:none;border-radius:8px;padding:5px 11px;font-size:12px;font-weight:800;cursor:pointer;background:${havuzTemaFiltre === tNo ? '#0f172a' : 'rgba(255,255,255,0.18)'};color:#fff;">
              ${tNo}. Tema (${c})
            </button>`;
          }).join('')}
        </div>
      </div>

      ${filtreli.length === 0 ? `
        <div class="m5-panel-kart" style="text-align:center;padding:34px 18px;">
          <div style="font-size:36px;margin-bottom:8px;">🌟</div>
          <div style="font-size:16px;font-weight:900;color:#0f172a;">Tekrar Havuzunda Soru Yok!</div>
          <div style="font-size:13.5px;color:#64748b;margin-top:4px;">Şu an bu filtrede bekleyen zorlandığın veya yanlış yaptığın bir soru bulunmuyor.</div>
        </div>
      ` : `
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px;">
          ${filtreli.map((k) => {
            const tBilgi = TEMA_BILGILERI[k.temaNo] || TEMA_BILGILERI[1];
            const nedenEtiket = k.neden === 'yanlis'
              ? '<span style="background:#fee2e2;color:#b91c1c;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;">❌ Testte Yanlış Yapıldı</span>'
              : '<span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;">⭐ Zorlandım Olarak Seçildi</span>';
            const dSayac = Number(k.dogruSayisi || (k.tekrarCozulduMu ? 1 : 0));
            const tekrarTamam = dSayac >= 2
              ? '<span style="background:#dcfce7;color:#15803d;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;">🏆 2/2 Ustalaşıldı!</span>'
              : (dSayac === 1
                ? '<span style="background:#e0f2fe;color:#0369a1;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;">🌱 1/2 Tekrar Doğru (Pekiştiriliyor)</span>'
                : '');
            return `
              <div class="m5-panel-kart" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                    <span style="font-size:12px;font-weight:900;color:${tBilgi.renk};">${tBilgi.ikon} ${k.temaNo}. Tema</span>
                    ${nedenEtiket}
                  </div>
                  <div style="font-weight:900;font-size:14px;color:#0f172a;">${k.sayfaNo || `Test ${k.testNo} • Soru ${k.soruNo}`}</div>
                  <div style="font-size:12.2px;font-weight:700;color:#475569;margin-top:2px;">📌 ${k.altKonu}</div>
                  ${tekrarTamam ? `<div style="margin-top:6px;">${tekrarTamam}</div>` : ''}
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" data-havuz-coz="${k.id}"
                    style="flex:1;background:#2563eb;color:#fff;border:none;border-radius:8px;padding:7px 10px;font-size:12px;font-weight:800;cursor:pointer;">
                    🎯 Tekrar Çöz
                  </button>
                  <button type="button" data-havuz-ikiz="${k.id}"
                    style="background:#f59e0b;color:#fff;border:none;border-radius:8px;padding:7px 10px;font-size:12px;font-weight:800;cursor:pointer;">
                    ♾️ İkizini Sor
                  </button>
                  <button type="button" data-havuz-sil="${k.id}" title="Havuzdan Çıkar"
                    style="background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font-size:12px;font-weight:800;cursor:pointer;">
                    ✓ Çıkar
                  </button>
                </div>
              </div>`;
          }).join('')}
        </div>
      `}
    `;

    kapsayici.querySelectorAll('[data-havuz-tema]').forEach((b) => {
      b.onclick = () => {
        havuzTemaFiltre = Number(b.dataset.havuzTema);
        tekrarHavuzuCiz();
      };
    });

    const hepsiBtn = document.getElementById('m5-havuz-hepsini-baslat');
    if (hepsiBtn && filtreli.length > 0) {
      hepsiBtn.onclick = () => {
        const ilkSoru = soruMap.get(filtreli[0].id);
        if (ilkSoru) {
          tekrarModuAktifSoruId = ilkSoru.id;
          sekmeAc('soru');
          window.Mat5Uygulama.soruYukle(ilkSoru);
        }
      };
    }

    kapsayici.querySelectorAll('[data-havuz-coz]').forEach((b) => {
      b.onclick = () => {
        const hedef = soruMap.get(b.dataset.havuzCoz);
        if (hedef) {
          tekrarModuAktifSoruId = hedef.id;
          sekmeAc('soru');
          window.Mat5Uygulama.soruYukle(hedef);
        }
      };
    });

    kapsayici.querySelectorAll('[data-havuz-ikiz]').forEach((b) => {
      b.onclick = () => {
        const hedef = soruMap.get(b.dataset.havuzIkiz);
        if (hedef && typeof hedef.ikizUret === 'function') {
          tekrarModuAktifSoruId = null;
          sonKitapSorusu = hedef;
          ikizKaynakMod = 'havuz';
          sekmeAc('soru');
          window.Mat5Uygulama.soruYukle(hedef.ikizUret());
        }
      };
    });

    kapsayici.querySelectorAll('[data-havuz-sil]').forEach((b) => {
      b.onclick = () => {
        const v = veriOku();
        delete v.tekrarHavuzu[b.dataset.havuzSil];
        veriYaz(v);
        havuzSekmeRozetiGuncelle();
        tekrarHavuzuCiz();
      };
    });
  }

  /* --------------------------------------------------------------------------
   * 7. GÖRÜNÜM 4: FORMÜLLER, ÇARPIM TABLOSU VE ALTIN SAYILAR MERKEZİ
   * -------------------------------------------------------------------------- */
  let formulAltSekme = 'formuller'; // 'formuller' | 'carpim' | 'altinsayilar'
  let formulTemaFiltre = 0;
  let formulAramaMetni = '';

  function formullerSayfasiCiz() {
    const kapsayici = document.getElementById('m5-ozel-formuller');
    if (!kapsayici) return;

    let icerikHtml = '';

    if (formulAltSekme === 'formuller') {
      const aranan = formulAramaMetni.trim().toLocaleLowerCase('tr-TR');
      const kartlar = KONU_KUTUPHANESI.filter((k) => {
        if (formulTemaFiltre !== 0 && k.tema !== formulTemaFiltre) return false;
        if (!aranan) return true;
        const birlesik = (k.baslik + ' ' + k.formul + ' ' + k.maddeler.join(' ')).toLocaleLowerCase('tr-TR');
        return birlesik.includes(aranan);
      });

      icerikHtml = `
        <div class="m5-panel-kart" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <button type="button" data-frm-tema="0" style="border:none;border-radius:8px;padding:5px 10px;font-size:12px;font-weight:800;cursor:pointer;background:${formulTemaFiltre === 0 ? '#1e3a8a' : '#e2e8f0'};color:${formulTemaFiltre === 0 ? '#fff' : '#1e293b'};">Tüm Temalar</button>
            ${[1, 2, 3, 4, 5, 6, 7].map((tNo) => `
              <button type="button" data-frm-tema="${tNo}" style="border:none;border-radius:8px;padding:5px 10px;font-size:12px;font-weight:800;cursor:pointer;background:${formulTemaFiltre === tNo ? TEMA_BILGILERI[tNo].renk : '#e2e8f0'};color:${formulTemaFiltre === tNo ? '#fff' : '#1e293b'};">
                ${TEMA_BILGILERI[tNo].ikon} ${tNo}. Tema
              </button>`).join('')}
          </div>
          <input type="search" id="m5-formul-ara" value="${formulAramaMetni.replace(/"/g, '&quot;')}" placeholder="🔍 Konu veya formül ara (örn. çevre, üslü, yüzde...)"
            style="min-width:250px;padding:6px 11px;border:1.5px solid #cbd5e1;border-radius:9px;font-size:12.5px;font-weight:700;" />
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(350px,1fr));gap:11px;">
          ${kartlar.map((k) => {
            const tb = TEMA_BILGILERI[k.tema];
            return `
              <div class="m5-panel-kart" style="border-top:4px solid ${tb.renk};display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="font-size:11.5px;font-weight:900;color:${tb.renk};">${tb.ikon} ${k.tema}. TEMA</span>
                </div>
                <div style="font-size:15px;font-weight:900;color:#0f172a;">${k.baslik}</div>
                <div style="background:#f8fafc;border:1.5px dashed ${tb.renk};border-radius:9px;padding:7px 10px;font-family:monospace;font-size:12.8px;font-weight:900;color:#1e293b;">
                  📌 ${k.formul}
                </div>
                <ul style="margin:0;padding-left:18px;font-size:12.8px;line-height:1.48;color:#334155;display:flex;flex-direction:column;gap:4px;">
                  ${k.maddeler.map((m) => `<li>${m}</li>`).join('')}
                </ul>
              </div>`;
          }).join('')}
        </div>`;
    } else if (formulAltSekme === 'carpim') {
      const sayilar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
      icerikHtml = `
        <div style="display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,0.85fr);gap:14px;align-items:start;">
          <div class="m5-panel-kart">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
              <div style="font-size:15px;font-weight:900;color:#1e3a8a;">✖️ İnteraktif 1–12 Çarpım Tablosu</div>
              <div id="m5-carpim-secili-bilgi" style="background:#fef3c7;color:#92400e;padding:4px 12px;border-radius:99px;font-weight:900;font-size:13.5px;">
                Bir kutunun üzerine gel veya tıkla!
              </div>
            </div>
            <div style="overflow-x:auto;">
              <table class="m5-carpim-tablo" id="m5-interaktif-carpim">
                <thead>
                  <tr>
                    <th>×</th>
                    ${sayilar.map((s) => `<th>${s}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${sayilar.map((r) => `
                    <tr>
                      <th>${r}</th>
                      ${sayilar.map((c) => `<td data-cr="${r}" data-cc="${c}">${r * c}</td>`).join('')}
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="m5-panel-kart" style="background:#f8fafc;">
            <div style="font-size:15px;font-weight:900;color:#0f766e;margin-bottom:6px;">⚡ Hızlı Çarpım Refleks Antrenmanı</div>
            <div style="font-size:12.5px;color:#475569;margin-bottom:12px;">Çarpım tablosu hızını test et! Cevabı yazıp <b>Enter</b> tuşuna bas.</div>
            <div id="m5-carpim-quiz-kutu" style="background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:16px;text-align:center;">
              <div id="m5-cq-skor" style="font-size:12px;font-weight:800;color:#0369a1;margin-bottom:8px;">Doğru Serisi: 0</div>
              <div id="m5-cq-soru" style="font-size:28px;font-weight:900;color:#0f172a;margin-bottom:12px;">7 × 8 = ?</div>
              <div style="display:flex;gap:8px;justify-content:center;">
                <input type="number" id="m5-cq-cevap" placeholder="Sonuç" style="width:110px;text-align:center;font-size:18px;font-weight:900;padding:6px;border:2px solid #94a3b8;border-radius:9px;" />
                <button type="button" id="m5-cq-kontrol" style="background:#0f766e;color:#fff;border:none;border-radius:9px;padding:7px 14px;font-weight:900;cursor:pointer;">Kontrol</button>
              </div>
              <div id="m5-cq-mesaj" style="margin-top:10px;font-size:13px;font-weight:800;min-height:20px;"></div>
            </div>
          </div>
        </div>`;
    } else {
      const tamKareler = Array.from({ length: 20 }, (_, i) => i + 1);
      const tamKupler = Array.from({ length: 10 }, (_, i) => i + 1);
      icerikHtml = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:12px;">
          <div class="m5-panel-kart">
            <div style="font-size:15px;font-weight:900;color:#4338ca;margin-bottom:8px;">🟦 Tam Kare Sayılar (1² – 20²)</div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;font-size:13px;font-weight:800;">
              ${tamKareler.map((n) => `
                <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:5px 9px;display:flex;justify-content:space-between;">
                  <span style="color:#4338ca;">${n}² = ${n} × ${n}</span>
                  <span style="color:#0f172a;font-weight:900;">${n * n}</span>
                </div>`).join('')}
            </div>
          </div>

          <div class="m5-panel-kart">
            <div style="font-size:15px;font-weight:900;color:#7c3aed;margin-bottom:8px;">🧊 Tam Küp Sayılar (1³ – 10³)</div>
            <div style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:800;">
              ${tamKupler.map((n) => `
                <div style="background:#faf5ff;border:1px solid #e9d5ff;border-radius:8px;padding:5px 10px;display:flex;justify-content:space-between;">
                  <span style="color:#6d28d9;">${n}³ = ${n} × ${n} × ${n}</span>
                  <span style="color:#0f172a;font-weight:900;">${n * n * n}</span>
                </div>`).join('')}
            </div>
          </div>

          <div class="m5-panel-kart">
            <div style="font-size:15px;font-weight:900;color:#0f766e;margin-bottom:8px;">🥇 Kesir • Ondalık • Yüzde Altın Dönüşümler</div>
            <div style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:800;">
              ${[
                ['1 / 2  (×50)', '0,5  =  0,50', '%50 (Yarım)'],
                ['1 / 4  (×25)', '0,25', '%25 (Çeyrek)'],
                ['3 / 4  (×25)', '0,75', '%75'],
                ['1 / 5  (×20)', '0,2  =  0,20', '%20'],
                ['1 / 8  (×125)', '0,125', '%12,5'],
                ['1 / 10 (×10)', '0,1  =  0,10', '%10'],
                ['1 / 20 (×5)', '0,05', '%5'],
                ['1 / 25 (×4)', '0,04', '%4'],
                ['1 / 50 (×2)', '0,02', '%2']
              ].map(([k, o, y]) => `
                <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:6px 10px;display:flex;justify-content:space-between;gap:8px;">
                  <span style="color:#166534;">${k}</span>
                  <span style="color:#0369a1;">${o}</span>
                  <span style="color:#9a3412;font-weight:900;">${y}</span>
                </div>`).join('')}
            </div>
            <div style="font-size:14px;font-weight:900;color:#be123c;margin:12px 0 6px;">⏱️ Pratik Ölçü & Zaman Çevirmeleri</div>
            <div style="font-size:12.5px;line-height:1.55;color:#334155;font-weight:700;background:#fff1f2;border:1px solid #fecdd3;border-radius:8px;padding:8px 10px;">
              • 1 Yıl = 12 Ay &nbsp;|&nbsp; 1 Ay = 30 Gün &nbsp;|&nbsp; 1 Hafta = 7 Gün<br/>
              • 1 Saat = 60 Dakika &nbsp;|&nbsp; 1 Dakika = 60 Saniye<br/>
              • 1 m = 100 cm = 1000 mm &nbsp;|&nbsp; 1 cm = 10 mm<br/>
              • 1 TL = 100 Kuruş &nbsp;|&nbsp; 1 kg = 1000 g &nbsp;|&nbsp; 1 L = 1000 mL
            </div>
          </div>
        </div>`;
    }

    kapsayici.innerHTML = `
      <div class="m5-panel-kart" style="background:linear-gradient(135deg,#0f766e 0%,#0369a1 100%);color:#fff;border:none;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="font-size:18px;font-weight:900;">📐 Formüller, Çarpım Tablosu ve Altın Sayılar Rehberi</div>
            <div style="font-size:12.5px;opacity:0.92;margin-top:2px;">7 temanın tüm formül ve kurallarını inceleyebilir, interaktif çarpım tablosu ve üslü/yüzde altın sayılarına göz atabilirsin.</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[
              ['formuller', '📘 Konu Formülleri (7 Tema)'],
              ['carpim', '✖️ İnteraktif Çarpım Tablosu'],
              ['altinsayilar', '🥇 Kare/Küp & Altın Sayılar']
            ].map(([kod, ad]) => `
              <button type="button" data-frm-sekme="${kod}"
                style="border:none;border-radius:9px;padding:7px 13px;font-size:12.5px;font-weight:900;cursor:pointer;background:${formulAltSekme === kod ? '#f59e0b' : 'rgba(255,255,255,0.18)'};color:#fff;">
                ${ad}
              </button>`).join('')}
          </div>
        </div>
      </div>
      ${icerikHtml}
    `;

    kapsayici.querySelectorAll('[data-frm-sekme]').forEach((b) => {
      b.onclick = () => {
        formulAltSekme = b.dataset.frmSekme;
        formullerSayfasiCiz();
      };
    });

    kapsayici.querySelectorAll('[data-frm-tema]').forEach((b) => {
      b.onclick = () => {
        formulTemaFiltre = Number(b.dataset.frmTema);
        formullerSayfasiCiz();
      };
    });

    const araInput = document.getElementById('m5-formul-ara');
    if (araInput) {
      araInput.oninput = () => {
        formulAramaMetni = araInput.value;
        const pos = araInput.selectionStart;
        formullerSayfasiCiz();
        const yeniInput = document.getElementById('m5-formul-ara');
        if (yeniInput) {
          yeniInput.focus();
          try { yeniInput.setSelectionRange(pos, pos); } catch (_) {}
        }
      };
    }

    // İnteraktif çarpım tablosu olayları
    const tablo = document.getElementById('m5-interaktif-carpim');
    if (tablo) {
      const bilgi = document.getElementById('m5-carpim-secili-bilgi');
      const hucreler = Array.from(tablo.querySelectorAll('td'));
      hucreler.forEach((td) => {
        const vurgula = () => {
          const r = td.dataset.cr, c = td.dataset.cc;
          hucreler.forEach((h) => {
            h.classList.toggle('kesisim-vurgu', h === td);
            h.classList.toggle('eksen-vurgu', h !== td && (h.dataset.cr === r || h.dataset.cc === c));
          });
          if (bilgi) bilgi.textContent = `${r} × ${c} = ${Number(r) * Number(c)}`;
        };
        td.onmouseenter = vurgula;
        td.onclick = vurgula;
      });
    }

    // Hızlı çarpım refleks antrenmanı
    const cqSoru = document.getElementById('m5-cq-soru');
    const cqCevap = document.getElementById('m5-cq-cevap');
    const cqKontrol = document.getElementById('m5-cq-kontrol');
    const cqSkor = document.getElementById('m5-cq-skor');
    const cqMesaj = document.getElementById('m5-cq-mesaj');
    if (cqSoru && cqCevap && cqKontrol) {
      let a = 7, b = 8, seri = 0;
      const yeniSoru = () => {
        a = Math.floor(Math.random() * 11) + 2;
        b = Math.floor(Math.random() * 11) + 2;
        cqSoru.textContent = `${a} × ${b} = ?`;
        cqCevap.value = '';
        cqCevap.focus();
      };
      const kontrol = () => {
        const girilen = Number(cqCevap.value);
        if (!cqCevap.value.trim()) return;
        if (girilen === a * b) {
          seri++;
          cqMesaj.style.color = '#15803d';
          cqMesaj.textContent = `✅ Harika! ${a} × ${b} = ${a * b}`;
        } else {
          seri = 0;
          cqMesaj.style.color = '#dc2626';
          cqMesaj.textContent = `❌ Dikkat: ${a} × ${b} = ${a * b} olmalıydı!`;
        }
        cqSkor.textContent = `Doğru Serisi: ${seri}`;
        yeniSoru();
      };
      cqKontrol.onclick = kontrol;
      cqCevap.onkeydown = (ev) => {
        if (ev.key === 'Enter' && !ev.isComposing && ev.keyCode !== 229) {
          ev.preventDefault();
          kontrol();
        }
      };
      yeniSoru();
    }
  }

  /* --------------------------------------------------------------------------
   * 8. SORU SAHNESİ SINAV MOTORU, YENİ ÜST ŞERİT VE ALT GEZİNME BARI
   * -------------------------------------------------------------------------- */
  function ustHizliSoruNumaralariniBoyala(soru) {
    if (!soru || !soru.temaNo || !soru.testNo) return;
    const veri = veriOku();
    const tk = veri.testKayitlari[testAnahtari(soru.temaNo, soru.testNo)];
    const cevaplar = (tk && tk.cevaplar) || {};

    document.querySelectorAll('[data-hizli-soru]').forEach((btn) => {
      const sId = btn.dataset.hizliSoru;
      const aktifMi = sId === soru.id;
      const sNoMetin = (btn.textContent || '').replace(/[^\d]/g, '') || '';
      const cv = cevaplar[sId];

      if (cv && cv.durum === 'dogru') {
        btn.textContent = `${sNoMetin}✓`;
        btn.style.background = aktifMi ? '#16a34a' : '#dcfce7';
        btn.style.color = aktifMi ? '#ffffff' : '#15803d';
        btn.style.borderColor = '#16a34a';
      } else if (cv && cv.durum === 'yanlis') {
        btn.textContent = `${sNoMetin}✗`;
        btn.style.background = aktifMi ? '#dc2626' : '#fee2e2';
        btn.style.color = aktifMi ? '#ffffff' : '#b91c1c';
        btn.style.borderColor = '#ef4444';
      } else if (cv && cv.durum === 'cozume_bakildi') {
        btn.textContent = `${sNoMetin}•`;
        btn.style.background = aktifMi ? '#64748b' : '#f1f5f9';
        btn.style.color = aktifMi ? '#ffffff' : '#475569';
        btn.style.borderColor = '#94a3b8';
      } else {
        btn.textContent = sNoMetin;
        btn.style.background = aktifMi ? '#f59e0b' : '#ffffff';
        btn.style.color = aktifMi ? '#ffffff' : '#0f172a';
        btn.style.borderColor = aktifMi ? '#d97706' : '#cbd5e1';
      }
      btn.style.boxShadow = aktifMi ? '0 0 0 2.5px rgba(245,158,11,0.45)' : 'none';
    });
  }

  function siklariKayitliDurumaGoreKilitle(soru, kayitCevap, testTamamlandiMi) {
    const siklarEl = document.getElementById('m5-siklar-kutu');
    const geriEl = document.getElementById('m5-geri-bildirim');
    if (!siklarEl || !soru) return;

    const butonlar = Array.from(siklarEl.querySelectorAll('.m5-sik-btn'));
    butonlar.forEach((b) => {
      b.disabled = true;
      b.classList.remove('dogru', 'yanlis', 'sinav-yanlis-secim', 'sinav-dogru-goster');
      const h = b.dataset.sik;
      if (kayitCevap) {
        if (kayitCevap.durum === 'dogru' && h === soru.dogru) {
          b.classList.add('sinav-dogru-goster');
        } else if (kayitCevap.durum === 'yanlis') {
          if (h === kayitCevap.secilen) b.classList.add('sinav-yanlis-secim');
          if (h === soru.dogru) b.classList.add('sinav-dogru-goster');
        } else if (kayitCevap.durum === 'cozume_bakildi' && h === soru.dogru) {
          b.classList.add('sinav-dogru-goster');
        }
      } else if (testTamamlandiMi && h === soru.dogru) {
        b.classList.add('sinav-dogru-goster');
      }
    });

    if (!geriEl) return;
    if (kayitCevap && kayitCevap.durum === 'dogru') {
      geriEl.innerHTML = `<div style="font-size:12.8px;font-weight:800;color:#15803d;background:#f0fdf4;border:1.5px solid #86efac;padding:8px 11px;border-radius:10px;">
        ✅ Bu soruyu <b>${kayitCevap.secilen} Şıkkı</b> olarak doğru işaretledin.
      </div>`;
    } else if (kayitCevap && kayitCevap.durum === 'yanlis') {
      const ipucu = (soru.hataAnalizi && soru.hataAnalizi[kayitCevap.secilen]) || '';
      geriEl.innerHTML = `<div style="font-size:12.8px;font-weight:800;color:#991b1b;background:#fef2f2;border:1.5px solid #fca5a5;padding:9px 11px;border-radius:10px;line-height:1.45;">
        ❌ İşaretlediğin Şık: <b>${kayitCevap.secilen}</b> &nbsp;|&nbsp; Doğru Cevap: <b>${soru.dogru} Şıkkı</b> (Yanlış işaretlenen sorular sınavda değiştirilemez ve ⭐ Tekrar Havuzu’na eklenir.)
        ${ipucu ? `<div style="margin-top:5px;color:#7f1d1d;font-weight:700;">${ipucu}</div>` : ''}
      </div>`;
    } else if (kayitCevap && kayitCevap.durum === 'cozume_bakildi') {
      geriEl.innerHTML = `<div style="font-size:12.5px;font-weight:800;color:#475569;background:#f1f5f9;border:1.5px solid #cbd5e1;padding:8px 11px;border-radius:10px;">
        👁️ Bu soruda şık işaretlemeden çözüme bakıldığı için soru kilitlendi (Doğru Cevap: <b>${soru.dogru}</b>).
      </div>`;
    } else if (testTamamlandiMi) {
      geriEl.innerHTML = `<div style="font-size:12.5px;font-weight:800;color:#475569;background:#f8fafc;border:1.5px solid #cbd5e1;padding:8px 11px;border-radius:10px;">
        ⚪ Sınav tamamlandı; bu soru boş bırakıldı (Doğru Cevap: <b>${soru.dogru} Şıkkı</b>). Tekrar çözmek için alttaki <b>🔄 Sınavı Tekrar Başlat</b> butonunu kullanabilirsin.
      </div>`;
    }
  }

  function sinavMotorunuBagla() {
    const app = window.Mat5Uygulama;
    if (!app || app._sinavVeFormulUssuKuruldu) return;
    app._sinavVeFormulUssuKuruldu = true;

    stilleriYukle();
    eskiKayitlariAktar();
    ustSekmeleriKur();

    // 1) ŞIK KONTROLÜNÜ SAR (KALICI KAYIT + YANLIŞ KİLİDİ + OTOMATİK HAVUZ + 100'LÜK PUAN)
    const orjSikKontrolEt = app.sikKontrolEt.bind(app);
    app.sikKontrolEt = function (secilenHarf, btnEl) {
      const s = app.aktifSoru;
      if (!s) return;

      const ikizMi = String(s.id || '').startsWith('ikiz_');
      const tekrarModuMu = !ikizMi && tekrarModuAktifSoruId === s.id;

      // A) İkiz soru veya Tekrar Havuzu çalışma modu
      if (ikizMi || tekrarModuMu) {
        const dogruMu = secilenHarf === s.dogru;
        document.querySelectorAll('.m5-sik-btn').forEach((b) => {
          b.disabled = true;
          if (b.dataset.sik === s.dogru) b.classList.add('sinav-dogru-goster');
          if (!dogruMu && b.dataset.sik === secilenHarf) b.classList.add('sinav-yanlis-secim');
        });

        const geriEl = document.getElementById('m5-geri-bildirim');
        if (tekrarModuMu) {
          if (dogruMu) {
            const v = veriOku();
            let dSayac = 1;
            if (v.tekrarHavuzu[s.id]) {
              const oncekiSayac = Number(v.tekrarHavuzu[s.id].dogruSayisi || (v.tekrarHavuzu[s.id].tekrarCozulduMu ? 1 : 0));
              dSayac = oncekiSayac + 1;
              v.tekrarHavuzu[s.id].tekrarCozulduMu = true;
              v.tekrarHavuzu[s.id].dogruSayisi = dSayac;
              v.tekrarHavuzu[s.id].sonDogruTarihi = new Date().toISOString().slice(0, 10);
              veriYaz(v);
            }
            if (dSayac >= 2 && typeof app.konfetiPatlat === 'function') {
              app.konfetiPatlat();
            }
            if (geriEl) {
              const ustalikNotu = dSayac >= 2
                ? '🏆 <b>2/2 Ustalaştın!</b> Bu soruyu ikinci kez doğru çözerek kalıcı öğrendiğini kanıtladın!'
                : '🌱 <b>1/2 İlk Tekrar Başarılı!</b> Kalıcı hafıza için başka bir oturumda 1 kez daha doğru çözebilir veya kavradıysan şimdi çıkarabilirsin.';
              geriEl.innerHTML = `<div style="background:#f0fdf4;border:1.5px solid #22c55e;border-radius:11px;padding:10px 12px;color:#14532d;font-size:13px;font-weight:800;">
                <div>${ustalikNotu}</div>
                <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
                  <button type="button" id="m5-tekrar-havuzdan-cikar" style="background:#16a34a;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-size:12px;font-weight:800;cursor:pointer;">${dSayac >= 2 ? '🏆 Havuzdan Mezun Et' : '✅ Kavradım, Havuzdan Çıkar'}</button>
                  <button type="button" id="m5-tekrar-ikiz-ac" style="background:#f59e0b;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-size:12px;font-weight:800;cursor:pointer;">♾️ Şimdi İkizini Çöz</button>
                </div>
              </div>`;
              const cikarBtn = document.getElementById('m5-tekrar-havuzdan-cikar');
              if (cikarBtn) {
                cikarBtn.onclick = () => {
                  const vv = veriOku();
                  delete vv.tekrarHavuzu[s.id];
                  veriYaz(vv);
                  havuzSekmeRozetiGuncelle();
                  sekmeAc('havuz');
                };
              }
              const ikizBtn = document.getElementById('m5-tekrar-ikiz-ac');
              if (ikizBtn && typeof s.ikizUret === 'function') {
                ikizBtn.onclick = () => {
                  tekrarModuAktifSoruId = null;
                  sonKitapSorusu = s;
                  ikizKaynakMod = 'havuz';
                  app.soruYukle(s.ikizUret());
                };
              }
            }
          } else if (geriEl) {
            const ip = (s.hataAnalizi && s.hataAnalizi[secilenHarf]) || '';
            geriEl.innerHTML = `<div style="background:#fef2f2;border:1.5px solid #ef4444;border-radius:11px;padding:10px 12px;color:#991b1b;font-size:13px;font-weight:800;">
              ❌ Seçimin: <b>${secilenHarf}</b> • Doğru Cevap: <b>${s.dogru}</b>. Aşağıdan <b>Adım Adım Çözümü Gör</b> veya <b>Mini Konu Özeti</b> ile kuralı inceleyip tekrar deneyebilirsin!
              ${ip ? `<div style="margin-top:5px;font-weight:700;">${ip}</div>` : ''}
            </div>`;
          }
          return;
        }

        // İkiz soruysa orijinal geri bildirim de çalışsın ama şıklar kilitli kalsın
        orjSikKontrolEt(secilenHarf, btnEl);
        document.querySelectorAll('.m5-sik-btn').forEach((b) => { b.disabled = true; });
        return;
      }

      // B) Normal Sınav Modu (Kitap Test Sorusu)
      if (!s.temaNo || !s.testNo) {
        orjSikKontrolEt(secilenHarf, btnEl);
        return;
      }

      const veri = veriOku();
      const tKey = testAnahtari(s.temaNo, s.testNo);
      if (!veri.testKayitlari[tKey]) {
        veri.testKayitlari[tKey] = {
          temaNo: s.temaNo, testNo: s.testNo, cevaplar: {}, tamamlandi: false,
          puan: null, oncekiPuan: null, denemeSayisi: 1, sonGuncelleme: Date.now()
        };
      }
      const tk = veri.testKayitlari[tKey];

      // Zaten cevaplanmış veya tamamlanmış bir sınavsa değişikliğe izin verme
      if (tk.cevaplar[s.id] || tk.tamamlandi) {
        siklariKayitliDurumaGoreKilitle(s, tk.cevaplar[s.id], tk.tamamlandi);
        return;
      }

      // Orijinal motoru çağır (ses, seri, rozet ve veli karnesi güncellensin)
      orjSikKontrolEt(secilenHarf, btnEl);

      const dogruMu = secilenHarf === s.dogru;
      tk.cevaplar[s.id] = {
        secilen: secilenHarf,
        dogruSik: s.dogru,
        durum: dogruMu ? 'dogru' : 'yanlis',
        zaman: Date.now()
      };
      tk.sonGuncelleme = Date.now();

      // Yanlışsa otomatik Tekrar Havuzu'na ekle
      if (!dogruMu) {
        veri.tekrarHavuzu[s.id] = {
          id: s.id,
          temaNo: s.temaNo,
          testNo: s.testNo,
          soruNo: s.soruNo,
          altKonu: s.altKonu || '',
          sayfaNo: s.sayfaNo || '',
          neden: 'yanlis',
          eklenmeZamani: Date.now(),
          tekrarCozulduMu: false
        };
      }

      // Testin tüm soruları işaretlendiyse otomatik bitir ve 100 üzerinden puanla
      const tSorular = testSorulariniAl(s.temaNo, s.testNo);
      if (tSorular.length > 0 && tSorular.every((x) => Boolean(tk.cevaplar[x.id]))) {
        const dSayi = tSorular.filter((x) => tk.cevaplar[x.id] && tk.cevaplar[x.id].durum === 'dogru').length;
        tk.tamamlandi = true;
        tk.puan = Math.round((dSayi / tSorular.length) * 100);
      }

      veriYaz(veri);
      havuzSekmeRozetiGuncelle();

      // Tüm şıkları kilitle ve görsel durumu sabitle (yanlışsa düzeltilemesin!)
      siklariKayitliDurumaGoreKilitle(s, tk.cevaplar[s.id], tk.tamamlandi);
      ustHizliSoruNumaralariniBoyala(s);
      sahneEkBilesenleriniGuncelle(s);
    };

    // 2) SORU YÜKLEMEYİ SAR (YENİ ÜST ŞERİT + ALT GEZİNME BARI + MINI ÖZET ONARIMI)
    const orjSoruYukle = app.soruYukle.bind(app);
    app.soruYukle = function (soruNesnesi) {
      if (soruNesnesi && tekrarModuAktifSoruId && soruNesnesi.id !== tekrarModuAktifSoruId) {
        tekrarModuAktifSoruId = null;
      }

      const gelenIkizMi = Boolean(soruNesnesi && String(soruNesnesi.id || '').startsWith('ikiz_'));
      if (soruNesnesi && !gelenIkizMi && soruNesnesi.temaNo && soruNesnesi.testNo) {
        sonKitapSorusu = soruNesnesi;
        ikizKaynakMod = (tekrarModuAktifSoruId === soruNesnesi.id) ? 'havuz' : 'soru';
      } else if (soruNesnesi && gelenIkizMi && sonKitapSorusu && sonKitapSorusu.temaNo === soruNesnesi.temaNo) {
        soruNesnesi._kaynakTestNo = soruNesnesi._kaynakTestNo || sonKitapSorusu.testNo;
      }

      orjSoruYukle(soruNesnesi);
      if (!soruNesnesi) return;

      if (!gelenIkizMi) {
        komsuGorselleriOnYukle(soruNesnesi);
      }

      sahneYerlesiminiDuzenle(soruNesnesi);
      miniOzetButonunuOnar(soruNesnesi);
      cozumButonuKilidiniBagla(soruNesnesi);

      const ikizMi = String(soruNesnesi.id || '').startsWith('ikiz_');
      const tekrarModuMu = !ikizMi && tekrarModuAktifSoruId === soruNesnesi.id;

      if (tekrarModuMu) {
        // Tekrar Havuzu çalışma modunda şıkları sıfırla ve kilidi aç
        document.querySelectorAll('.m5-sik-btn').forEach((b) => {
          b.disabled = false;
          b.classList.remove('dogru', 'yanlis', 'sinav-yanlis-secim', 'sinav-dogru-goster');
        });
        const geriEl = document.getElementById('m5-geri-bildirim');
        if (geriEl) {
          geriEl.innerHTML = `<div style="font-size:12.5px;font-weight:800;color:#92400e;background:#fffbeb;border:1.5px solid #fcd34d;padding:7px 10px;border-radius:9px;">
            🎯 <b>Tekrar Havuzu Çalışma Modu:</b> Kayıtlı test puanını etkilemeden bu soruyu sıfırdan çözebilirsin!
          </div>`;
        }
      } else if (!ikizMi && soruNesnesi.temaNo && soruNesnesi.testNo) {
        const veri = veriOku();
        const tk = veri.testKayitlari[testAnahtari(soruNesnesi.temaNo, soruNesnesi.testNo)];
        if (tk && (tk.cevaplar[soruNesnesi.id] || tk.tamamlandi)) {
          siklariKayitliDurumaGoreKilitle(soruNesnesi, tk.cevaplar[soruNesnesi.id], tk.tamamlandi);
        }
        ustHizliSoruNumaralariniBoyala(soruNesnesi);
      }

      sahneEkBilesenleriniGuncelle(soruNesnesi);
    };

    // Klavye Sol / Sağ ok ile hızlı soru geçişi
    if (!window._m5KlavyeGezinmeBaglandi) {
      window._m5KlavyeGezinmeBaglandi = true;
      document.addEventListener('keydown', (e) => {
        if (aktifGorunumAdi !== 'soru') return;
        const tag = (e.target && e.target.tagName) || '';
        if (/INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable)) return;
        if (e.key === 'ArrowLeft') {
          const b = document.getElementById('m5-alt-onceki-btn');
          if (b && !b.disabled) b.click();
        } else if (e.key === 'ArrowRight') {
          const b = document.getElementById('m5-alt-sonraki-btn');
          if (b && !b.disabled) b.click();
        }
      });
    }

    if (app.aktifSoru) {
      app.soruYukle(app.aktifSoru);
    }
  }

  function sahneYerlesiminiDuzenle(soru) {
    const ic = document.getElementById('m5-soru-ic');
    if (!ic) return;
    const splitEl = ic.querySelector('.m5-soru-split');
    const solSutun = ic.querySelector('.m5-soru-sol-sutun');
    const sagSutun = ic.querySelector('.m5-soru-sag-sutun');
    if (!splitEl || !solSutun || !sagSutun) return;

    // 1) Sağ üst bilgideki sıkışık "Önceki / Sonraki" butonlarını gizle
    const sagUst = sagSutun.querySelector('.m5-sag-ust-bilgi');
    if (sagUst) {
      Array.from(sagUst.querySelectorAll('button')).forEach((btn) => {
        if (/Önceki|Sonraki/i.test(btn.textContent || '')) {
          btn.style.display = 'none';
          if (btn.parentElement && btn.parentElement !== sagUst && btn.parentElement.querySelectorAll('button').length <= 2) {
            btn.parentElement.style.display = 'none';
          }
        }
      });
    }

    // 2) Sol sütunun içine metnin üstüne binmeyen ince üst kontrol şeridi ekle
    if (!solSutun.querySelector('.m5-sol-ust-serit')) {
      const mevcutIcerikler = Array.from(solSutun.childNodes);
      const ustSerit = document.createElement('div');
      ustSerit.className = 'm5-sol-ust-serit';

      const govde = document.createElement('div');
      govde.className = 'm5-sol-gorsel-govde';

      const cizimHedefi = document.createElement('div');
      cizimHedefi.className = 'm5-cizim-katman-hedefi';
      cizimHedefi.style.cssText = 'position:relative;width:100%;display:flex;flex-direction:column;align-items:center;';
      mevcutIcerikler.forEach((n) => cizimHedefi.appendChild(n));

      // Soru üstü çizim canvas'ını doğrudan görsel kapsayıcısına sabitle (kaydırınca çizim kaymaz, sağdaki şıkları kapatmaz)
      const ustCanvasEl = document.getElementById('m5-soru-ust-canvas');
      if (ustCanvasEl) {
        cizimHedefi.appendChild(ustCanvasEl);
      }

      govde.appendChild(cizimHedefi);
      solSutun.appendChild(ustSerit);
      solSutun.appendChild(govde);

      // Tablet kalemi (Apple Pencil / Stylus) dokunduğunda çizim modunu otomatik aç
      govde.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType === 'pen' && window.Mat5Uygulama && !window.Mat5Uygulama.ustCizimAcik) {
          const kalemBtn = document.getElementById('m5-btn-ustkalem');
          if (kalemBtn) kalemBtn.click();
        }
      }, true);

      // Görsel yüklendiğinde canvas boyutunu tam eşitle ve çift tıklamayla büyüt/küçült
      const img = govde.querySelector('img');
      if (img) {
        img.addEventListener('load', () => {
          if (window.Mat5Uygulama && window.Mat5Uygulama.ustCanvasMotor) {
            window.Mat5Uygulama.ustCanvasMotor.boyutEsitle();
          }
        });
        img.ondblclick = () => {
          const b = document.getElementById('m5-yeni-buyut-btn');
          if (b) b.click();
        };
      }
    }

    // 3) Soru bloğunun altına bağımsız Önceki / Sonraki ve Sınav Durum barı ekle
    let altBar = document.getElementById('m5-soru-alt-gezinme');
    if (!altBar) {
      altBar = document.createElement('div');
      altBar.id = 'm5-soru-alt-gezinme';
      altBar.className = 'm5-soru-alt-gezinme';
      ic.appendChild(altBar);
    }
  }

  function sahneEkBilesenleriniGuncelle(soru) {
    const ic = document.getElementById('m5-soru-ic');
    if (!ic || !soru) return;

    const app = window.Mat5Uygulama;
    const splitEl = ic.querySelector('.m5-soru-split');
    const ustSerit = ic.querySelector('.m5-sol-ust-serit');
    const altBar = document.getElementById('m5-soru-alt-gezinme');
    const veri = veriOku();
    const ikizMi = String(soru.id || '').startsWith('ikiz_');
    const tekrarModuMu = !ikizMi && tekrarModuAktifSoruId === soru.id;
    const havuzdaMi = Boolean(veri.tekrarHavuzu[soru.id]);

    // A) Sol Üst Şerit Güncellemesi (Sayfa Bilgisi + Zorlandım + Hızlı Formül + Büyüt)
    if (ustSerit && splitEl) {
      const tamMi = splitEl.classList.contains('gorsel-tam');
      ustSerit.innerHTML = `
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:900;color:#1e293b;">📄 ${soru.sayfaNo || ''}</span>
        </div>
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
          ${!ikizMi ? `
            <button type="button" id="m5-zorlandim-btn"
              style="border:1.5px solid ${havuzdaMi ? '#f59e0b' : '#cbd5e1'};background:${havuzdaMi ? '#fef3c7' : '#ffffff'};color:${havuzdaMi ? '#92400e' : '#334155'};border-radius:7px;padding:3px 8px;font-size:11.5px;font-weight:800;cursor:pointer;">
              ${havuzdaMi ? '⭐ Havuzda' : '☆ Zorlandım'}
            </button>` : ''}
          <button type="button" id="m5-hizli-formul-btn"
            style="border:1.5px solid #cbd5e1;background:#ffffff;color:#1e3a8a;border-radius:7px;padding:3px 8px;font-size:11.5px;font-weight:800;cursor:pointer;">
            📐 Formül
          </button>
          <button type="button" id="m5-yeni-buyut-btn"
            style="border:none;background:#0f172a;color:#ffffff;border-radius:7px;padding:4px 9px;font-size:11.5px;font-weight:800;cursor:pointer;">
            ${tamMi ? '🗕 Yan Yana Gör' : '🔍 Büyüt'}
          </button>
        </div>
      `;

      const buyutBtn = document.getElementById('m5-yeni-buyut-btn');
      if (buyutBtn) {
        buyutBtn.onclick = () => {
          const yeniTam = splitEl.classList.toggle('gorsel-tam');
          buyutBtn.textContent = yeniTam ? '🗕 Yan Yana Gör' : '🔍 Büyüt';
          if (app && app.ustCanvasMotor) setTimeout(() => app.ustCanvasMotor.boyutEsitle(), 40);
        };
      }

      const zorBtn = document.getElementById('m5-zorlandim-btn');
      if (zorBtn) {
        zorBtn.onclick = () => {
          havuzaEkleVeyaCikar(soru, 'manuel', false);
          sahneEkBilesenleriniGuncelle(soru);
        };
      }

      const frmBtn = document.getElementById('m5-hizli-formul-btn');
      if (frmBtn) {
        frmBtn.onclick = () => {
          // Sağ sütundaki adaptif özet kutusuna ilgili konunun formül & kural kartını aç
          miniKonuOzetiniGoster(soru, true);
        };
      }
    }

    // B) Test Sonu 100 Puanlık Karne Kartı (Test tamamlandıysa soru bloğunun üstünde göster)
    const eskiKarne = document.getElementById('m5-sinav-sonuc-karti');
    if (eskiKarne) eskiKarne.remove();

    if (!ikizMi && !tekrarModuMu && soru.temaNo && soru.testNo) {
      const ist = testIstatistikHesapla(soru.temaNo, soru.testNo, veri);
      if (ist.tamamlandi) {
        const karne = document.createElement('div');
        karne.id = 'm5-sinav-sonuc-karti';
        karne.className = 'm5-sinav-sonuc-karti';
        const derece = ist.puan >= 85 ? '🌟 Pekiyi!' : (ist.puan >= 70 ? '👏 İyi!' : (ist.puan >= 50 ? '💪 Gelişiyor' : '📘 Tekrar Edelim'));
        const farkMetni = ist.oncekiPuan !== null
          ? `<span style="font-size:12px;font-weight:800;color:#0369a1;margin-left:6px;">(Önceki Notun: ${ist.oncekiPuan} ➔ Yeni: ${ist.puan})</span>`
          : '';
        karne.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <div style="background:#1d4ed8;color:#fff;padding:7px 14px;border-radius:10px;font-size:17px;font-weight:900;">
              🏆 Sınav Notu: ${ist.puan} / 100
            </div>
            <div>
              <div style="font-size:13.5px;font-weight:900;color:#0f172a;">
                ${soru.temaNo}. Tema • ${testEtiketiOlustur(soru.temaNo, soru.testNo)} Tamamlandı (${derece}) ${farkMetni}
              </div>
              <div style="font-size:12.2px;font-weight:800;color:#475569;margin-top:2px;">
                ✅ Doğru: <b>${ist.dogru}</b> &nbsp;|&nbsp; ❌ Yanlış: <b>${ist.yanlis}</b> &nbsp;|&nbsp; ⚪ Boş/Çözümlü: <b>${ist.bos + ist.cozumeBakildi}</b>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            ${ist.yanlis > 0 ? `<button type="button" id="m5-karne-havuz-btn" style="background:#f59e0b;color:#fff;border:none;border-radius:9px;padding:7px 12px;font-size:12px;font-weight:900;cursor:pointer;">⭐ Yanlışlarımı Gör</button>` : ''}
            <button type="button" id="m5-karne-tekrar-btn" style="background:#0f172a;color:#fff;border:none;border-radius:9px;padding:7px 12px;font-size:12px;font-weight:900;cursor:pointer;">🔄 Sınavı Tekrar Başlat</button>
            <button type="button" id="m5-karne-tablo-btn" style="background:#e2e8f0;color:#1e293b;border:none;border-radius:9px;padding:7px 12px;font-size:12px;font-weight:800;cursor:pointer;">📊 Tüm Puanlarım</button>
          </div>
        `;
        ic.insertBefore(karne, splitEl);

        const tkrBtn = document.getElementById('m5-karne-tekrar-btn');
        if (tkrBtn) {
          tkrBtn.onclick = () => {
            if (window.confirm('Bu sınavdaki işaretlerin sıfırlanıp sınav baştan başlatılsın mı? (Mevcut puanın önceki puan olarak saklanır.)')) {
              sinaviTekrarBaslat(soru.temaNo, soru.testNo);
            }
          };
        }
        const hvzBtn = document.getElementById('m5-karne-havuz-btn');
        if (hvzBtn) hvzBtn.onclick = () => { havuzTemaFiltre = soru.temaNo; sekmeAc('havuz'); };
        const tblBtn = document.getElementById('m5-karne-tablo-btn');
        if (tblBtn) tblBtn.onclick = () => sekmeAc('sinavlar');
      }
    }

    // C) Alt Bağımsız Gezinme Barı (◀ Önceki Soru | Orta Durum & Bitir/Tekrar | Sonraki Soru ▶)
    if (altBar) {
      if (tekrarModuMu) {
        const tumSorular = tumKitapSorulariniAl();
        const soruMap = new Map(tumSorular.map((x) => [x.id, x]));
        const havuzIdleri = Object.values(veri.tekrarHavuzu || {})
          .filter((k) => soruMap.has(k.id))
          .sort((a, b) => (a.temaNo - b.temaNo) || (a.testNo - b.testNo) || (a.soruNo - b.soruNo))
          .map((k) => k.id);
        const idx = havuzIdleri.indexOf(soru.id);
        const oncekiId = idx > 0 ? havuzIdleri[idx - 1] : null;
        const sonrakiId = idx >= 0 && idx < havuzIdleri.length - 1 ? havuzIdleri[idx + 1] : null;

        altBar.innerHTML = `
          <button type="button" id="m5-alt-onceki-btn" class="m5-gezinme-btn" ${oncekiId ? '' : 'disabled'}>◀ Önceki Havuz Sorusu</button>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12.5px;font-weight:900;color:#92400e;">⭐ Tekrar Havuzu (${idx + 1} / ${Math.max(1, havuzIdleri.length)})</span>
            <button type="button" id="m5-alt-havuza-don" style="background:#fef3c7;color:#92400e;border:1.5px solid #f59e0b;border-radius:8px;padding:5px 11px;font-size:12px;font-weight:800;cursor:pointer;">📋 Havuz Listesine Dön</button>
          </div>
          <button type="button" id="m5-alt-sonraki-btn" class="m5-gezinme-btn sonraki-vurgu" ${sonrakiId ? '' : 'disabled'}>Sonraki Havuz Sorusu ▶</button>
        `;
        document.getElementById('m5-alt-havuza-don').onclick = () => sekmeAc('havuz');
        document.getElementById('m5-alt-onceki-btn').onclick = () => {
          if (oncekiId) { tekrarModuAktifSoruId = oncekiId; app.soruYukle(soruMap.get(oncekiId)); }
        };
        document.getElementById('m5-alt-sonraki-btn').onclick = () => {
          if (sonrakiId) { tekrarModuAktifSoruId = sonrakiId; app.soruYukle(soruMap.get(sonrakiId)); }
        };
      } else if (!ikizMi && soru.temaNo && soru.testNo) {
        const tSorular = testSorulariniAl(soru.temaNo, soru.testNo);
        const idx = tSorular.findIndex((x) => x.id === soru.id);
        const oncekiSoru = idx > 0 ? tSorular[idx - 1] : null;
        const sonrakiSoru = idx >= 0 && idx < tSorular.length - 1 ? tSorular[idx + 1] : null;
        const ist = testIstatistikHesapla(soru.temaNo, soru.testNo, veri);

        // Sonraki testin ilk sorusu (testin son sorusundaysa kolay geçiş için)
        const sonrakiTestSorulari = testSorulariniAl(soru.temaNo, soru.testNo + 1);
        const sonrakiTestIlk = !sonrakiSoru && sonrakiTestSorulari.length > 0 ? sonrakiTestSorulari[0] : null;

        altBar.innerHTML = `
          <button type="button" id="m5-alt-onceki-btn" class="m5-gezinme-btn" ${oncekiSoru ? '' : 'disabled'}>◀ Önceki Soru</button>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;">
            <span style="font-size:12.5px;font-weight:800;color:#334155;background:#fff;border:1px solid #cbd5e1;padding:4px 10px;border-radius:99px;">
              Soru <b>${idx + 1}/${tSorular.length}</b> &nbsp;•&nbsp;
              <span style="color:#15803d;">Doğru: ${ist.dogru}</span> &nbsp;|&nbsp;
              <span style="color:#dc2626;">Yanlış: ${ist.yanlis}</span> &nbsp;|&nbsp;
              <span style="color:#64748b;">Boş: ${ist.bos}</span>
            </span>
            ${!ist.tamamlandi ? `
              <button type="button" id="m5-alt-bitir-btn"
                style="background:#0f766e;color:#fff;border:none;border-radius:8px;padding:6px 11px;font-size:12px;font-weight:800;cursor:pointer;">
                🏁 Sınavı Bitir & Puanla
              </button>
            ` : `
              <span style="background:#dcfce7;color:#15803d;border:1.5px solid #22c55e;padding:4px 10px;border-radius:99px;font-size:12.5px;font-weight:900;">
                🏆 Puan: ${ist.puan} / 100
              </span>
              <button type="button" id="m5-alt-tekrar-btn"
                style="background:#0f172a;color:#fff;border:none;border-radius:8px;padding:6px 11px;font-size:12px;font-weight:800;cursor:pointer;">
                🔄 Sınavı Tekrar Başlat
              </button>
            `}
          </div>
          <button type="button" id="m5-alt-sonraki-btn" class="m5-gezinme-btn sonraki-vurgu" ${(sonrakiSoru || sonrakiTestIlk) ? '' : 'disabled'}>
            ${sonrakiSoru ? 'Sonraki Soru ▶' : (sonrakiTestIlk ? `Test ${soru.testNo + 1}’e Geç ▶` : 'Son Soru')}
          </button>
        `;

        document.getElementById('m5-alt-onceki-btn').onclick = () => { if (oncekiSoru) app.soruYukle(oncekiSoru); };
        document.getElementById('m5-alt-sonraki-btn').onclick = () => {
          if (sonrakiSoru) app.soruYukle(sonrakiSoru);
          else if (sonrakiTestIlk) app.soruYukle(sonrakiTestIlk);
        };

        const bitirBtn = document.getElementById('m5-alt-bitir-btn');
        if (bitirBtn) {
          bitirBtn.onclick = () => {
            if (ist.bos > 0 && !window.confirm(`Bu testte henüz işaretlemediğin ${ist.bos} boş soru var. Sınavı bitirip 100 üzerinden puanlamak istiyor musun?`)) {
              return;
            }
            sinaviBitirVePuanla(soru.temaNo, soru.testNo);
            app.soruYukle(soru);
          };
        }

        const tkrBtn = document.getElementById('m5-alt-tekrar-btn');
        if (tkrBtn) {
          tkrBtn.onclick = () => {
            if (window.confirm('Bu sınavdaki işaretlerin sıfırlanıp sınav baştan başlatılsın mı?')) {
              sinaviTekrarBaslat(soru.temaNo, soru.testNo);
            }
          };
        }
      } else {
        // İkiz Soru Görünümü Alt Barı (Kaldığı Kitap Sorusuna veya Tekrar Havuzuna Tam Dönüş)
        const ayniTemaKaynak = (sonKitapSorusu && sonKitapSorusu.temaNo === soru.temaNo) ? sonKitapSorusu : null;
        const donusEtiketi = ikizKaynakMod === 'havuz'
          ? '◀ Tekrar Havuzuna Dön'
          : (ayniTemaKaynak
            ? `◀ Test ${ayniTemaKaynak.testNo} • Soru ${ayniTemaKaynak.soruNo}’e Dön`
            : '◀ Kitap Testine Dön');

        altBar.innerHTML = `
          <button type="button" id="m5-alt-onceki-btn" class="m5-gezinme-btn">${donusEtiketi}</button>
          <span style="font-size:12.5px;font-weight:900;color:#b45309;">♾️ Pekiştirme İkiz Sorusu Modu</span>
          <button type="button" id="m5-alt-sonraki-btn" class="m5-gezinme-btn sonraki-vurgu">♾️ Yeni İkiz Soru Üret ▶</button>
        `;
        document.getElementById('m5-alt-onceki-btn').onclick = () => {
          if (ikizKaynakMod === 'havuz') {
            sekmeAc('havuz');
            return;
          }
          if (ayniTemaKaynak) {
            app.soruYukle(ayniTemaKaynak);
            return;
          }
          const tum = tumKitapSorulariniAl().filter((x) => x.temaNo === soru.temaNo);
          if (tum.length) app.soruYukle(tum[0]);
        };
        document.getElementById('m5-alt-sonraki-btn').onclick = () => {
          if (typeof soru.ikizUret === 'function') app.soruYukle(soru.ikizUret());
        };
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 9. ALT KONUYA ÖZEL MINI KONU ÖZETİ VE KORUMALI ÇÖZÜM BUTONU
   * -------------------------------------------------------------------------- */
  function miniKonuOzetiniGoster(soru, zorlaAc) {
    const ozetEl = document.getElementById('m5-adaptif-ozet');
    if (!ozetEl || !soru) return;

    const acikMi = ozetEl.style.display !== 'none' && ozetEl.innerHTML.trim() !== '';
    if (acikMi && !zorlaAc) {
      ozetEl.style.display = 'none';
      ozetEl.replaceChildren();
      return;
    }

    const kart = soruyaUygunKonuKartiBul(soru);
    ozetEl.style.display = 'block';
    ozetEl.innerHTML = `
      <div class="m5-miniozet-kutu" style="background:#fffbeb;border:2px solid #f59e0b;border-radius:12px;padding:10px 13px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
          <div style="font-weight:900;font-size:13.5px;color:#92400e;">📘 1 Dk Mini Konu Özeti: ${kart.baslik}</div>
          <button type="button" id="m5-ozet-tum-formuller" style="border:1px solid #f59e0b;background:#fff;color:#92400e;border-radius:6px;padding:2px 7px;font-size:11px;font-weight:800;cursor:pointer;">Tüm Formüller ▸</button>
        </div>
        <div style="background:#fef3c7;border-radius:8px;padding:6px 9px;font-family:monospace;font-size:12.2px;font-weight:900;color:#78350f;margin-bottom:7px;">
          📌 ${kart.formul}
        </div>
        <ul style="margin:0 0 8px 0;padding-left:18px;font-size:12.6px;line-height:1.45;color:#1e293b;display:flex;flex-direction:column;gap:3px;">
          ${kart.maddeler.map((m) => `<li>${m}</li>`).join('')}
        </ul>
        ${typeof soru.ikizUret === 'function' ? `
          <button type="button" id="m5-ozet-ikiz-btn"
            style="width:100%;background:#f59e0b;color:#fff;border:none;border-radius:9px;padding:7px 10px;font-weight:900;font-size:12.5px;cursor:pointer;">
            ♾️ Şimdi Pekiştirme İkiz Sorusuyla Dene!
          </button>` : ''}
      </div>
    `;

    const tumFrm = document.getElementById('m5-ozet-tum-formuller');
    if (tumFrm) {
      tumFrm.onclick = () => {
        formulAltSekme = 'formuller';
        formulTemaFiltre = soru.temaNo || 0;
        sekmeAc('formuller');
      };
    }

    const ikizBtn = document.getElementById('m5-ozet-ikiz-btn');
    if (ikizBtn && typeof soru.ikizUret === 'function') {
      ikizBtn.onclick = () => {
        tekrarModuAktifSoruId = null;
        window.Mat5Uygulama.soruYukle(soru.ikizUret());
      };
    }
  }

  function miniOzetButonunuOnar(soru) {
    const aksiyonSatiri = document.querySelector('.m5-aksiyon-satir');
    if (!aksiyonSatiri) return;

    const ozetBtn = Array.from(aksiyonSatiri.querySelectorAll('button')).find((b) => /Mini Konu Özeti/i.test(b.textContent || ''));
    if (!ozetBtn) return;

    // Eski tema bazlı hatalı dinleyiciyi temizlemek için klonla
    const yeniBtn = ozetBtn.cloneNode(true);
    ozetBtn.parentNode.replaceChild(yeniBtn, ozetBtn);
    yeniBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      miniKonuOzetiniGoster(soru, false);
    };
  }

  function cozumButonuKilidiniBagla(soru) {
    const cozumBtn = document.getElementById('m5-btn-cozum');
    const cozumAlaniEl = document.getElementById('m5-cozum-alani');
    if (!cozumBtn || !soru) return;

    const ikizMi = String(soru.id || '').startsWith('ikiz_');
    const tekrarModuMu = !ikizMi && tekrarModuAktifSoruId === soru.id;
    if (ikizMi || tekrarModuMu || !soru.temaNo || !soru.testNo) return;

    const mevcutClick = cozumBtn.onclick;
    cozumBtn.onclick = (e) => {
      if (mevcutClick) mevcutClick(e);

      // Çözüm kutusu açıldıysa ve soru henüz cevaplanmadıysa sınav kaydına 'cozume_bakildi' olarak işle
      if (cozumAlaniEl && cozumAlaniEl.style.display !== 'none') {
        const veri = veriOku();
        const tKey = testAnahtari(soru.temaNo, soru.testNo);
        if (!veri.testKayitlari[tKey]) {
          veri.testKayitlari[tKey] = {
            temaNo: soru.temaNo, testNo: soru.testNo, cevaplar: {}, tamamlandi: false,
            puan: null, oncekiPuan: null, denemeSayisi: 1, sonGuncelleme: Date.now()
          };
        }
        const tk = veri.testKayitlari[tKey];
        if (!tk.cevaplar[soru.id] && !tk.tamamlandi) {
          tk.cevaplar[soru.id] = {
            secilen: null,
            dogruSik: soru.dogru,
            durum: 'cozume_bakildi',
            zaman: Date.now()
          };
          const tSorular = testSorulariniAl(soru.temaNo, soru.testNo);
          if (tSorular.length > 0 && tSorular.every((x) => Boolean(tk.cevaplar[x.id]))) {
            const dSayi = tSorular.filter((x) => tk.cevaplar[x.id] && tk.cevaplar[x.id].durum === 'dogru').length;
            tk.tamamlandi = true;
            tk.puan = Math.round((dSayi / tSorular.length) * 100);
          }
          veriYaz(veri);
          siklariKayitliDurumaGoreKilitle(soru, tk.cevaplar[soru.id], tk.tamamlandi);
          ustHizliSoruNumaralariniBoyala(soru);
          sahneEkBilesenleriniGuncelle(soru);
        }
      }
    };
  }

  /* --------------------------------------------------------------------------
   * 10. BAŞLATMA
   * -------------------------------------------------------------------------- */
  function baslatKontrol() {
    const app = window.Mat5Uygulama;
    if (!app) {
      setTimeout(baslatKontrol, 60);
      return;
    }
    if (app.hazir) {
      sinavMotorunuBagla();
    } else {
      const orjBaslat = app.baslat.bind(app);
      app.baslat = function () {
        orjBaslat();
        sinavMotorunuBagla();
      };
      setTimeout(sinavMotorunuBagla, 120);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(baslatKontrol, 60));
  } else {
    setTimeout(baslatKontrol, 60);
  }
})();
