/** Günlük hayatta kriptografi eğitim kartları */
export const dailyLifeTopics = [
  {
    title: 'WhatsApp & Uçtan Uca Şifreleme',
    subtitle: 'Mesaj gizliliği ile reklamlar farklı şeylerdir',
    icon: '💬',
    content: [
      'Matematiksel olarak WhatsApp mesajınızı okuyamaz; ancak halkın reklam gördüğünü düşünmesinin sebebi çoğu zaman "mesajların okunması" değil, dijital ayak izleridir.',
    ],
    sections: [
      {
        title: 'Uçtan uca şifreleme (E2EE)',
        paragraphs: [
          'End-to-End Encryption, mesajın yalnızca gönderici ve alıcı tarafından okunabilmesini sağlar. WhatsApp bu amaçla Signal Protokolü\'nü kullanır.',
        ],
      },
      {
        title: 'Asimetrik şifreleme (açık ve gizli anahtar)',
        paragraphs: [
          'WhatsApp\'ı kurduğunuzda telefonunuzda iki anahtar üretilir: Public Key (açık anahtar) ve Private Key (gizli anahtar). Arkadaşınız size mesaj gönderirken sizin herkese açık anahtarınızla mesajı kilitler.',
          'Bu kilitli mesajı internet üzerinden yalnızca sizin telefonunuzdaki gizli anahtar açabilir. WhatsApp sunucuları mesajı kilitli bir paket olarak görür; anahtarları olmadığı için kilidi açıp okuyamazlar.',
        ],
      },
      {
        title: 'Reklamların çıkma sebebi',
        paragraphs: [
          'WhatsApp mesaj içeriğini okuyamaz; ancak Meta, metadata (üst veri) dediğimiz bilgileri işler: kiminle, ne zaman, ne kadar süre yazıştığınız, konumunuz gibi.',
          'Arkadaşınız o ayakkabıyı Google\'da aramışsa veya siz o sırada ayakkabı mağazasının yanından geçtiyseniz, algoritmalar bu verileri birleştirip size reklam gösterebilir.',
        ],
      },
    ],
    highlight:
      'E2EE mesaj içeriğini korur; metadata ve dijital ayak izi ise reklam hedeflemesinde ayrı bir konudur.',
  },
  {
    title: 'Web Sitelerinin Güvenliği & HTTPS',
    subtitle: 'Kilit simgesi dürüstlük değil, şifreli bağlantı demektir',
    icon: '🔒',
    content: [
      'Halkın en büyük yanılgısı, HTTPS (kilit simgesi) olan bir sitenin "yüzde yüz dürüst ve güvenli" olduğunu sanmasıdır. Oysa kilit simgesi sitenin niyetini değil, yalnızca veri trafiğinin şifrelendiğini gösterir.',
      'HTTPS (Hypertext Transfer Protocol Secure), tarayıcınız ile web sitesi arasındaki veri alışverişini şifreleyen protokoldür. Arkada SSL/TLS adı verilen kriptografik protokoller kullanılır. Şifrenizi veya kredi kartınızı girdiğinizde veriler simetrik ve asimetrik şifreleme ile karıştırılır; araya giren bir saldırgan (Man-in-the-Middle) veriyi ele geçirse bile anlamsız karakterler görür.',
      'Doğru bilinen yanlış: Dolandırıcılar da sahte sitelerine ücretsiz SSL sertifikası alıp kilit simgesini koyabilir. Kilit, sitenin dolandırıcı olmadığını kanıtlamaz; yalnızca dolandırıcıyla aranızdaki bağlantının şifreli olduğunu kanıtlar.',
      'Günümüzde kilit simgesinin arkasında çalışan güncel protokol TLS\'tir. TLS, SSL\'in modern ve güvenli halidir; "SSL şifrelemesi" denilse de teknik altyapı büyük ölçüde TLS\'e dayanır.',
    ],
    sections: [
      {
        title: 'Kilit simgesi arkasında ne dönüyor?',
        bullets: [
          'Gizlilik (Encryption): Tarayıcı ile site arasındaki trafik şifrelenir; ortak Wi-Fi\'daki bir saldırgan veriyi okuyamaz.',
          'Veri bütünlüğü (Data Integrity): Veriler yoldayken değiştirilemez; kurcalama tespit edilir.',
          'Kimlik doğrulama (Authentication): Sunucunun gerçekten gitmek istediğiniz siteye (ör. banka.com) ait olduğu sertifika otoritesiyle doğrulanır.',
        ],
      },
      {
        title: 'Bir sitenin gerçekten güvenli olduğunu anlama rehberi',
        items: [
          {
            title: '1. Adres çubuğunu harf harf kontrol edin',
            body:
              'Phishing siteleri ismi küçük oyunlarla değiştirir: t0rkiye.gov.tr, trendy0l.com, instagram-destek-merkezi.com. En ufak harf, rakam veya uzantı farkı (com yerine net) sahteyi ele verir.',
          },
          {
            title: '2. Kurumsal kimlik ve iletişim bilgileri',
            body:
              'Footer\'da açık adres, sabit telefon, MERSİS numarası ve ticari unvan var mı? "Hakkımızda" / "İletişim" sayfaları mevcut mu, yoksa site yalnızca birkaç üründen mi ibaret?',
          },
          {
            title: '3. ETBİS karekodu (Türkiye)',
            body:
              'Yasal e-ticaret siteleri ETBİS\'e kayıtlıdır. Alttaki yeşil karekod sizi etbis.gov.tr üzerinden doğrulamalıdır; sadece logo koyup link vermeyen sahtelere dikkat.',
          },
          {
            title: '4. Ödeme aşamasında 3D Secure',
            body:
              'Kart bilgisi girildiğinde bankadan SMS/onay gelmeden para çekiliyorsa büyük risk vardır. Güvenilir siteler 3D Secure ile ek doğrulama ister.',
          },
        ],
      },
    ],
    highlight:
      'Kilit simgesi, sitenin dürüst olduğunu değil; sadece sizinle o site arasındaki hattın gizli olduğunu kanıtlar. Şifreli kapı, içerideki adamın hırsız olmadığı anlamına gelmez.',
  },
  {
    title: 'Biyometrik Veriler (Yüz Tanıma / Parmak İzi)',
    subtitle: 'Fotoğraf değil — matematiksel özet saklanır',
    icon: '👤',
    content: [
      'Telefon şirketleri yüzünüzün fotoğrafını veya parmak izinizin resmini sistemde saklamaz.',
    ],
    sections: [
      {
        title: 'Biyometrik hashing (özetleme)',
        paragraphs: [
          'Telefonun kamerası yüzünüzü taradığında veya parmağınızı bastığınızda sistem bunun fotoğrafını bir klasöre kaydetmez. Yüzünüzdeki noktaların (göz mesafesi, burun yapısı vb.) matematiksel bir haritasını çıkarır ve hash fonksiyonu — geri döndürülemez bir matematiksel özet — kullanarak bir sayı dizisine dönüştürür.',
        ],
      },
      {
        title: 'Güvenlik boyutu',
        paragraphs: [
          'Telefonun işlemcisindeki özel ve izole alanda (Secure Enclave) yalnızca bu şifreli sayı dizisi saklanır. Bir saldırgan telefonu ele geçirse bile o özetten gerçeğe uygun yüz fotoğrafınızı veya parmak izinizi geri üretemez.',
        ],
      },
      {
        title: 'Risk',
        paragraphs: [
          'En büyük risk, kullanıcının uyurken veya zorla yüzünün telefona okutulması gibi fiziksel durumlardır — halkın bu konudaki endişesi bu noktada haklıdır.',
        ],
      },
    ],
    highlight:
      'Biyometri kolaylık sağlar; fiziksel zorlama ve yedek PIN/parola kullanımı hâlâ önemlidir.',
  },
  {
    title: 'Şifre Güvenliği ve Kolay Kırılma Durumu',
    subtitle: 'Tahmin değil — saniyede milyarlarca deneme',
    icon: '🔐',
    content: [
      'İnsanlar şifrelerin "tahmin edilerek" kırıldığını sanır; oysa bilgisayarlar saniyede milyarlarca kombinasyon dener.',
    ],
    sections: [
      {
        title: 'Saldırı yöntemleri',
        items: [
          {
            title: 'Brute Force (Kaba Kuvvet) Saldırısı',
            body:
              'Bilgisayar yazılımları olası tüm harf, rakam ve sembol kombinasyonlarını sırayla dener. Şifre ne kadar kısa ve düzse (örneğin yalnızca rakamsa), kırılma süresi saliselere düşer.',
          },
          {
            title: 'Rainbow Tables (Gökkuşağı Tabloları) & Sözlük Saldırıları',
            body:
              'Saldırganlar en çok kullanılan kelime ve şifre listelerini (sözlük) otomatik dener. Doğum tarihi, isim veya "123456" gibi şifreler saniyeler içinde ele geçer.',
          },
        ],
      },
      {
        title: 'Doğru şifre mantığı',
        paragraphs: [
          'Şifrenin gücü kriptolojide "Entropi" (rastgelelik ve tahmin edilemezlik) ile ölçülür. Ahmet1990! yerine birbiriyle alakasız dört kelimenin birleşimi (ör. MaviKarpuzLambaGitar?) bilgisayarlar için kırılması matematiksel olarak çok daha zordur.',
        ],
      },
    ],
    highlight:
      'Uzun, yüksek entropili ve benzersiz şifreler — kaba kuvvet ve sözlük saldırılarına karşı en etkili savunmadır.',
  },
  {
    title: 'Sosyal Mühendislik ve Phishing (Oltalama)',
    subtitle: 'En zayıf halka: insan',
    icon: '🎭',
    content: [
      'Kriptoloji dünyasının en ünlü sözlerinden biri şudur: "En zayıf halka insandır."',
    ],
    sections: [
      {
        title: 'Sosyal mühendislik / phishing (oltalama)',
        paragraphs: [
          'Saldırganların teknik bir açığı hacklemek yerine, insanın merak, korku veya heyecan gibi duygularını manipüle ederek şifrelerini kendi rızasıyla vermesini sağlama yöntemidir.',
        ],
      },
      {
        title: 'Sistem nasıl çöküyor?',
        paragraphs: [
          'Arka planda ne kadar güçlü SHA-256 şifrelemeleri, AES-128 algoritmaları kullanırsanız kullanın; kullanıcı sahte (taklit) bir web sitesine girip kendi eliyle banka şifresini ve SMS kodunu yazarsa kriptoloji saldırıyı engelleyemez.',
          'Çünkü sistem, giren kişinin gerçekten "kullanıcı" olduğunu varsayar.',
        ],
      },
    ],
    highlight:
      'Teknoloji güçlü olsa bile insan hatası veya manipülasyon tüm savunmayı devre dışı bırakabilir.',
  },
]
