import type { Dictionary } from "./en";

export const tr: Dictionary = {
  meta: {
    title: "Lumen Ev Hizmetleri | Ankara'da tamir ve montaj",
    description:
      "Ankara'da evler ve küçük ofisler için tesisat, elektrik, cihaz montajı ve yıllık bakım. Online ziyaret talebi oluşturun.",
  },
  nav: { services: "Hizmetler", howItWorks: "Nasıl çalışır", booking: "Randevu talebi", contact: "İletişim" },
  skipToContent: "Ana içeriğe geç",
  languageLabel: "Dil",
  hero: {
    title: "Ev tamirleri, ilk seferde doğru şekilde",
    subtitle:
      "Tesisat, elektrik ve montaj için yetkili teknisyenler. Ne gerektiğini yazın, saati teyit etmek için sizi arayalım.",
    cta: "Ziyaret talep et",
  },
  services: {
    title: "Hizmetler",
    items: {
      plumbing: { name: "Tesisat", description: "Sızıntılar, tıkanık giderler, bataryalar, şofbenler." },
      electrical: { name: "Elektrik", description: "Prizler, aydınlatma, sigorta kutuları, güvenlik kontrolü." },
      installation: { name: "Montaj", description: "Beyaz eşya, armatür, raf ve duvar montajı." },
      maintenance: { name: "Yıllık bakım", description: "Sorunları erken yakalamak için yılda bir ziyaret." },
    },
  },
  howItWorks: {
    title: "Nasıl çalışır",
    steps: [
      "Hizmeti ve tercih ettiğiniz günü seçerek talep gönderin.",
      "Saati ve fiyat aralığını teyit etmek için sizi arıyoruz.",
      "Teknisyen gelir, sorunu giderir ve ne yapıldığını anlatır.",
    ],
  },
  booking: {
    title: "Ziyaret talebi",
    intro: "Şimdi ödeme yok. Teyit için sizinle iletişime geçeceğiz.",
    fields: {
      name: "Ad soyad",
      phone: "Telefon",
      email: "E-posta (isteğe bağlı)",
      service: "Hizmet",
      servicePlaceholder: "Bir hizmet seçin",
      date: "Tercih edilen tarih",
      slot: "Tercih edilen saat",
      message: "Neye ihtiyacınız var? (isteğe bağlı)",
      consent: "Bu talep hakkında benimle iletişime geçilmesini kabul ediyorum.",
    },
    slots: { morning: "Sabah (9–12)", afternoon: "Öğleden sonra (12–17)", evening: "Akşam (17–20)" },
    submit: "Talebi gönder",
    sending: "Gönderiliyor…",
    success: "Teşekkürler! Talebiniz alındı. Referans: {id}",
    failure: "Bir sorun oluştu. Lütfen tekrar deneyin veya bizi arayın.",
    errors: {
      required: "Bu alan zorunludur.",
      name: "Lütfen adınızı girin (2–80 karakter).",
      phone: "Lütfen geçerli bir telefon numarası girin.",
      email: "Lütfen geçerli bir e-posta adresi girin.",
      service: "Lütfen bir hizmet seçin.",
      date: "Lütfen bugünden itibaren 90 gün içinde bir tarih seçin.",
      slot: "Lütfen bir saat seçin.",
      message: "Lütfen mesajı 1000 karakterin altında tutun.",
      consent: "Lütfen sizinle iletişime geçmemizi onaylayın.",
    },
  },
  contact: { title: "İletişim", hours: "Pzt–Cmt, 08:00–20:00" },
  footer: { rights: "Tüm hakları saklıdır.", demo: "Hayali bir işletme ile hazırlanmış demo site." },
  notFound: { title: "Sayfa bulunamadı", back: "Ana sayfaya dön" },
};
