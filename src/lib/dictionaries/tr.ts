import type { Dictionary } from "./en";

export const tr: Dictionary = {
  meta: {
    title: "Lumen Ev Hizmetleri | Ankara'da tamir ve montaj",
    description:
      "Ankara'da evler ve küçük ofisler için tesisat, elektrik, cihaz montajı ve yıllık bakım. Online ziyaret talebi oluşturun.",
  },
  nav: { services: "Hizmetler", howItWorks: "Nasıl çalışır", assistant: "Asistan", booking: "Randevu talebi", contact: "İletişim" },
  skipToContent: "Ana içeriğe geç",
  languageLabel: "Dil",
  hero: {
    title: "Ev tamirleri, ilk seferde doğru şekilde",
    subtitle:
      "Tesisat, elektrik ve montaj için yetkili teknisyenler. Ne gerektiğini yazın, saati teyit etmek için sizi arayalım.",
    cta: "Ziyaret talep et",
    askCta: "Asistana sorun",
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
    successAssistant: "Asistan talebinizi gönderdi. Referans: {id}",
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
  assistant: {
    title: "Lumen Desk'e sorun",
    intro:
      "Hizmetlerimizi, çalışma saatlerimizi ve hizmet bölgemizi Türkçe veya İngilizce sorun ya da ziyaret talebini asistanın sizin için doldurmasına izin verin. Talep gönderilmeden önce bilgileri görür ve onaylarsınız.",
    note:
      "Asistan, aşağıdaki ayarlarda seçtiğiniz yapay zekâ sağlayıcısı ve anahtarla tarayıcınızda çalışır; anahtarınız bu tarayıcıda kalır ve yalnızca o sağlayıcıya gönderilir. Mesajlarınız ve asistanın okuduğu sayfa bilgileri de o sağlayıcıya gider. Kayıtlı ayarı ayarlardan istediğiniz zaman silebilirsiniz.",
    connecting:
      "Asistan bağlanıyor… Bu mesaj kalırsa asistan yüklenemedi demektir. Randevu formunu doğrudan kullanabilirsiniz.",
    forAgents: "Diğer ajan siteler için: bu sayfa ajan ağını şu adreste yayımlar:",
    sample: {
      open: "Örneği deneyin (anahtar gerekmez)",
      title: "Senaryolu örnek",
      banner:
        "Bu, bu sayfanın kendi bilgilerinden hazırlanmış sabit cevaplı, senaryolu bir örnektir. Yapay zekâ modeli veya anahtar kullanılmaz ve hiçbir şey gönderilmez. Gerçek asistan için aşağıdaki ayarlardan bir sağlayıcı bağlayın.",
      visitor: "Ziyaretçi",
      assistant: "Lumen Desk",
      tool: "Site aracı",
      next: "Sonraki adım",
      restart: "Baştan başla",
      close: "Örneği kapat",
      sampleTag: "örnek",
      q1: "Hangi hizmetleri veriyorsunuz, cumartesi açık mısınız?",
      a1: "Sunduğumuz hizmetler: {services}. Çalışma saatlerimiz: {hours}; yani evet, cumartesi açığız. {city} içinde hizmet veriyoruz.",
      q2: "Gelecek salı sabah tesisat ziyareti istiyorum. Adım Deniz Kaya, telefonum +90 532 111 22 33, beni arayabilirsiniz.",
      a2: "Talebi sitenin randevu kurallarıyla kontrol ettim. Lütfen aşağıda gözden geçirin; siz onaylamadan hiçbir şey gönderilmez.",
      dialogTitle: "Bu ziyaret talebi gönderilsin mi?",
      dialogNote: "Yalnızca örnek: burada onaylamak işletmeye hiçbir şey göndermez.",
      confirm: "Talebi gönder",
      cancel: "Vazgeç",
      sent: "Tamamlandı (örnek). Referans: {ref}. Gerçek asistanda işletme şimdi saati onaylamak için sizi arardı. Bu örnekten hiçbir talep gönderilmedi.",
      cancelled: "Vazgeçildi. Hiçbir şey gönderilmedi.",
      fields: { service: "Hizmet", date: "Tarih", time: "Saat", name: "Ad", phone: "Telefon" },
    },
  },
  contact: { title: "İletişim", hours: "Pzt–Cmt, 08:00–20:00" },
  footer: { rights: "Tüm hakları saklıdır.", demo: "Hayali bir işletme ile hazırlanmış demo site." },
  notFound: { title: "Sayfa bulunamadı", back: "Ana sayfaya dön" },
};
