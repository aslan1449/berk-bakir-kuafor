/**
 * Berk Bakır Erkek Kuaförü — Site Yapılandırma Dosyası
 * ---------------------------------------------------------------------------
 * Telefon, WhatsApp, Instagram, adres, harita, çalışma saatleri,
 * hizmet listesi ve fiyatları tek yerden güncelleyebilirsiniz.
 * Değişiklik yaptıktan sonra dosyayı kaydedip tarayıcıyı yenilemeniz yeterlidir.
 */

const SITE_CONFIG = {
  brand: {
    name: "BERK BAKIR",
    subtitle: "ERKEK KUAFÖRÜ",
    fullName: "Berk Bakır Erkek Kuaförü",
    slogan: "Saç Stiliniz İmzanızdır",
    signature: "Berk Bakır"
  },

  contact: {
    // Ekranda görünen telefon formatı
    phoneDisplay: "0555 000 00 00",
    // tel: bağlantısı için boşluksuz uluslararası format
    phoneHref: "+905550000000",
    // WhatsApp numarası: yalnızca rakam, ülke kodu ile (ör. 905XXXXXXXXX)
    whatsappNumber: "905550000000",
    // Doğrudan WhatsApp butonlarına tıklandığında gidecek varsayılan mesaj
    whatsappDefaultMessage: "Merhaba Berk Bakır Erkek Kuaförü, randevu almak istiyorum.",
    // Instagram kullanıcı adı ve profil bağlantısı
    instagramHandle: "@berkbakirkuafor_demo",
    instagramUrl: "https://www.instagram.com/berkbakirkuafor_demo/",
    // Açık adres
    address: "Fıstıklık Mahallesi, Gaziantep",
    // "Google Haritalar'da Yol Tarifi Al" butonunun açacağı bağlantı
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=F%C4%B1st%C4%B1kl%C4%B1k+Mahallesi+Gaziantep",
    // Gömülü harita iframe adresi (Google Haritalar -> Paylaş -> Harita yerleştir).
    // Boş bırakılırsa koyu renk şık bir konum kartı gösterilir.
    mapEmbedUrl: "https://www.google.com/maps?q=F%C4%B1st%C4%B1kl%C4%B1k+Mahallesi+Gaziantep&output=embed"
  },

  workingHours: [
    { days: "Pazartesi - Cumartesi", hours: "09:00 - 21:00", isOpen: true },
    { days: "Pazar", hours: "Kapalı", isOpen: false }
  ],

  // Hizmetler ve fiyatlar (sonradan buradan kolayca güncelleyebilirsiniz)
  // Not: "price" alanı boş bırakılırsa kartta otomatik gizlenir (Örn: "500 TL").
  // Kullanılabilir icon değerleri: "scissors", "razor", "combo", "sparkle", "wave", "crown"
  services: [
    {
      id: "sac-sakal",
      name: "Saç ve Sakal Kesimi",
      description: "Yüz hattınıza özel saç kesimi ile sıcak havlu ve ustura sakal tasarımını birleştiren tam bakım.",
      duration: "60 dk",
      price: "500 TL",
      icon: "combo"
    },
    {
      id: "sac-kesimi",
      name: "Saç Kesimi",
      description: "Saç yapınıza ve stilinize uygun modern veya klasik kesim, yıkama ve şekillendirme.",
      duration: "45 dk",
      price: "350 TL",
      icon: "scissors"
    },
    {
      id: "sakal-tirasi",
      name: "Sakal Tıraşı",
      description: "Sıcak havlu kompresi, keskin ustura kontürü ve rahatlatıcı bakım uygulaması.",
      duration: "30 dk",
      price: "250 TL",
      icon: "razor"
    },
    {
      id: "cocuk-tirasi",
      name: "Çocuk Tıraşı",
      description: "Minik misafirlerimiz için özenli, konforlu ve modern saç kesimi.",
      duration: "30 dk",
      price: "300 TL",
      icon: "sparkle"
    },
    {
      id: "damat-tirasi",
      name: "Damat Tıraşı",
      description: "Özel gününüz için saç & sakal tasarımı, cilt bakımı, fön ve VIP hazırlık paketi.",
      duration: "90 dk",
      price: "3.000 TL",
      icon: "crown"
    }
  ]
};
