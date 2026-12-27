// Turkish words for the assistant panel the shared runtime draws (public/runtime/ui.js).
//
// public/runtime/ must stay byte-identical to the agentic-web runtime (CI diffs it), so
// the runtime keeps writing English. On /tr, site.js calls PanelTranslator.localize()
// after boot: it swaps the panel's English text and placeholders for Turkish, and keeps
// doing so for text the runtime adds later (status lines, hints, buttons). Visitor
// messages and model answers are never touched.

/** Exact English text (trimmed) -> Turkish. */
const EXACT = {
  // Header
  "API key required": "API anahtarı gerekli",
  "LLM configured — awaiting verification": "Yapay zekâ modeli ayarlandı, doğrulama bekleniyor",
  "⚙ Developer": "⚙ Geliştirici",
  "Show the technical execution trace": "Teknik çalışma kaydını göster",
  "⚠ MOCK LLM — no real model": "⚠ Deneme modeli, gerçek model yok",
  "LLM ERROR — not verified": "Model hatası, doğrulanmadı",
  "The configured LLM request failed.": "Ayarlanan model isteği başarısız oldu.",
  "LLM active — provider omitted model": "Model etkin, sağlayıcı model adını bildirmedi",
  "The configured non-mock router returned a successful response, but the provider did not identify the actual model.":
    "Ayarlanan yönlendirici başarılı yanıt verdi, ancak sağlayıcı kullanılan modeli bildirmedi.",

  // Chat
  "Ask Lumen Home Services about its services, hours and service area, in English or Turkish, and send a visit request that you confirm first.":
    "Lumen Ev Hizmetleri'ne hizmetlerini, çalışma saatlerini ve hizmet bölgesini Türkçe veya İngilizce sorun; önce sizin onayladığınız bir ziyaret talebi gönderin.",
  "Ask me anything to see the web of agents in action.": "Ajan ağını iş başında görmek için bir şey sorun.",
  "Type a request…": "Bir talep yazın…",
  Send: "Gönder",
  "Send a new request": "Yeni bir talep gönderin",
  "New chat": "Yeni sohbet",
  "Clear conversation history": "Sohbet geçmişini temizle",
  Update: "Güncelle",
  "Add guidance to the running turn": "Süren işleme yönlendirme ekleyin",
  "Add guidance while the agents work…": "Ajanlar çalışırken yönlendirme ekleyin…",
  "Your API key is ready. Select Save and start before sending a request.":
    "API anahtarınız hazır. Talep göndermeden önce Kaydet ve başlat'ı seçin.",
  "Your model is ready. Select Save and start before sending a request.":
    "Modeliniz hazır. Talep göndermeden önce Kaydet ve başlat'ı seçin.",
  "This site needs a model name before it can answer with your key. Pick a suggested model in the Model field, or enter another model your provider supports, then select Save and start.":
    "Bu sitenin anahtarınızla yanıt verebilmesi için bir model adı gerekiyor. Model alanında önerilen bir modeli seçin ya da sağlayıcınızın desteklediği başka bir model girin, sonra Kaydet ve başlat'ı seçin.",
  "This site needs a model name before it can answer with your key. Enter a model your provider supports in the Model field, then select Save and start.":
    "Bu sitenin anahtarınızla yanıt verebilmesi için bir model adı gerekiyor. Model alanına sağlayıcınızın desteklediği bir model girin, sonra Kaydet ve başlat'ı seçin.",
  "The agent turn ended without a result.": "Ajanın işlemi bir sonuç vermeden bitti.",
  "Private to you. The assistant can't see this.": "Yalnızca size özel. Asistan bunu göremez.",

  // Agents panel and status lines
  "Agents working for you": "Sizin için çalışan ajanlar",
  "Ready when you are.": "Hazır olduğunuzda başlayabiliriz.",
  "your concierge": "asistanınız",
  "partner network": "iş ortağı ağı",
  "linked partner network": "bağlı iş ortağı ağı",
  "hosted MCP server": "barındırılan MCP sunucusu",
  "Destination service": "Hedef hizmet",
  idle: "boşta",
  active: "çalışıyor",
  done: "bitti",
  "Planning your trip…": "Talebiniz planlanıyor…",
  "Planning your request…": "Talebiniz planlanıyor…",
  "Thinking…": "Düşünüyor…",
  "Done — see your answer on the left.": "Bitti, yanıtınız sohbette.",
  "Skipping that partner…": "Bu iş ortağı atlanıyor…",
  "Continuing without that network…": "O ağ olmadan devam ediliyor…",
  "Update received; adjusting the plan…": "Güncelleme alındı, plan ayarlanıyor…",
  "Applying your latest guidance…": "Son yönlendirmeniz uygulanıyor…",
  "An agent": "Bir ajan",
  "A service": "Bir hizmet",
  "Lumen Desk Assistant": "Lumen Desk asistanı",
  "Website Get Business Info": "İşletme bilgisi",
  "Website Check Booking Request": "Talep kontrolü",
  "Website Submit Booking Request": "Talep gönderimi",
  "Get Business Info": "İşletme bilgisi",
  "Check Booking Request": "Talep kontrolü",
  "Submit Booking Request": "Talep gönderimi",

  // Consent card and partner window
  "🔗 Contact": "🔗",
  "on your behalf?": "ile sizin adınıza iletişim kurulsun mu?",
  Allow: "İzin ver",
  "Always allow": "Her zaman izin ver",
  Decline: "Reddet",
  "✕ Declined": "✕ Reddedildi",
  "✓ Allowed": "✓ İzin verildi",
  Cancel: "Vazgeç",
  "✕ Cancelled": "✕ İptal edildi",
  "will open its own window, so you can check and finish this there.":
    "kendi penceresini açacak; işlemi orada kontrol edip tamamlayabilirsiniz.",
  "Your browser blocked the window. Allow pop-ups for this page, then click again.":
    "Tarayıcınız pencereyi engelledi. Bu sayfa için açılır pencerelere izin verin, sonra yeniden tıklayın.",

  // AI model settings
  "⚙ AI model settings": "⚙ Yapay zekâ modeli ayarları",
  "AI model settings": "Yapay zekâ modeli ayarları",
  "Saved setup": "Kayıtlı ayar",
  "Custom / unsaved": "Özel / kaydedilmemiş",
  "Don't have an API key?": "API anahtarınız yok mu?",
  "An API key is a private code from an AI provider. It lets this page use that provider for you; it is not your password.":
    "API anahtarı, bir yapay zekâ sağlayıcısının verdiği özel bir koddur. Bu sayfanın o sağlayıcıyı sizin için kullanmasını sağlar; şifreniz değildir.",
  "What is an API key and how do I get one?": "API anahtarı nedir, nasıl alınır?",
  "Choose a provider below and create a key. Its recommended settings will be filled in for you.":
    "Aşağıdan bir sağlayıcı seçip anahtar oluşturun. Önerilen ayarlar sizin için doldurulur.",
  "Free tier": "Ücretsiz katman",
  "Billing may be required": "Ödeme bilgisi gerekebilir",
  "Free tiers have usage limits and may vary by region. Other providers may require billing.":
    "Ücretsiz katmanların kullanım sınırları vardır ve bölgeye göre değişebilir. Diğer sağlayıcılar ödeme bilgisi isteyebilir.",
  "API key": "API anahtarı",
  "Paste your API key": "API anahtarınızı yapıştırın",
  "Manage this key on OpenRouter": "Bu anahtarı OpenRouter'da yönetin",
  "See what it spends, set a spending limit, or revoke it.": "Harcamasını görün, harcama sınırı koyun veya iptal edin.",
  "Manage this key on Otari": "Bu anahtarı Otari'de yönetin",
  "See what it spends, or revoke it.": "Harcamasını görün veya iptal edin.",
  "Save and start": "Kaydet ve başlat",
  or: "veya",
  "Connect with Otari (US)": "Otari ile bağlan (ABD)",
  "Connect with Otari (EU)": "Otari ile bağlan (AB)",
  "Connect with Otari (US or EU)": "Otari ile bağlan (ABD veya AB)",
  "Connect with OpenRouter": "OpenRouter ile bağlan",
  "Connect with Otari: pick the region your Otari account is in, sign in to otari.ai and approve a key for this site, with nothing to copy. You choose its spending limit and when it expires.":
    "Otari ile bağlan: Otari hesabınızın bulunduğu bölgeyi seçin, otari.ai'ye giriş yapın ve bu site için bir anahtarı onaylayın; kopyalanacak bir şey yok. Harcama sınırını ve ne zaman sona ereceğini siz seçersiniz.",
  "Connect with OpenRouter: sign in and approve a key for this site, with nothing to copy. It uses a free model, which has a daily limit.":
    "OpenRouter ile bağlan: giriş yapın ve bu site için bir anahtarı onaylayın; kopyalanacak bir şey yok. Günlük sınırı olan ücretsiz bir model kullanır.",
  "Advanced settings (optional)": "Gelişmiş ayarlar (isteğe bağlı)",
  "Setup name (optional)": "Ayar adı (isteğe bağlı)",
  "Local model, Google AI Studio, Groq": "Yerel model, Google AI Studio, Groq",
  "Model (optional)": "Model (isteğe bağlı)",
  "Uses this site's model": "Bu sitenin modelini kullanır",
  "Enter a model your provider supports": "Sağlayıcınızın desteklediği bir model girin",
  "Provider URL (optional)": "Sağlayıcı URL'si (isteğe bağlı)",
  "Uses the configured default": "Ayarlanmış varsayılanı kullanır",
  "Save setup": "Ayarı kaydet",
  "Delete setup": "Ayarı sil",
  "Saved setups are kept in this browser for this site.": "Kayıtlı ayarlar bu site için bu tarayıcıda tutulur.",
  "Saved setups are kept in this browser and mirrored to a local cookie, so they follow nsDeploy across localhost ports.":
    "Kayıtlı ayarlar bu tarayıcıda tutulur ve yerel bir çereze kopyalanır; böylece localhost portları arasında da kullanılır.",
  "This site passes your key on to your AI provider.": "Bu site anahtarınızı yapay zekâ sağlayıcınıza iletir.",
  "Your browser sends your key directly to the Provider URL above.":
    "Tarayıcınız anahtarınızı doğrudan yukarıdaki Sağlayıcı URL'sine gönderir.",
  "API key is required. Paste your key above to continue.":
    "API anahtarı gerekli. Devam etmek için anahtarınızı yukarıya yapıştırın.",
  "The page can't tell which provider this key is for. Check the Provider URL, then select Save and start.":
    "Sayfa bu anahtarın hangi sağlayıcıya ait olduğunu anlayamıyor. Sağlayıcı URL'sini kontrol edin, sonra Kaydet ve başlat'ı seçin.",
  "The page can't tell which provider this key is for. Check the Provider URL, enter a model your provider supports in the Model field, then select Save and start.":
    "Sayfa bu anahtarın hangi sağlayıcıya ait olduğunu anlayamıyor. Sağlayıcı URL'sini kontrol edin, Model alanına sağlayıcınızın desteklediği bir model girin, sonra Kaydet ve başlat'ı seçin.",
  "Opening OpenRouter...": "OpenRouter açılıyor...",
  "Opening Otari...": "Otari açılıyor...",
  "In use: no key yet": "Kullanımda: henüz anahtar yok",
  "In use: the demo mock, no real model": "Kullanımda: deneme modeli, gerçek model yok",
  "via this site": "bu site üzerinden",
  "no provider set": "sağlayıcı ayarlanmadı",
  "no model set": "model ayarlanmadı",
  "key set": "anahtar ayarlı",

  // Website actions summary (runtime/index.js)
  "No website actions connected": "Bağlı site işlemi yok",
  "You confirm actions that cannot be undone before they run. Other actions run right away.":
    "Geri alınamayan işlemleri çalışmadan önce siz onaylarsınız. Diğer işlemler hemen çalışır.",
  "Actions run after you review and confirm them. Server responses appear as receipts.":
    "İşlemler siz inceleyip onayladıktan sonra çalışır. Sunucu yanıtları makbuz olarak görünür.",
  "This agent can collect information, but no website operations are connected.":
    "Bu ajan bilgi toplayabilir, ancak bağlı bir site işlemi yok.",
  "get business info": "işletme bilgisini getir",
  "check booking request": "ziyaret talebini kontrol et",
  "submit booking request": "ziyaret talebini gönder",

  // Developer view and agent inspector
  "Answers questions about Lumen Home Services, a home repair business in Ankara (plumbing, electrical work, installation and yearly maintenance), and helps a visitor send a visit request.":
    "Ankara'daki ev tamir işletmesi Lumen Ev Hizmetleri (tesisat, elektrik, montaj ve yıllık bakım) hakkındaki soruları yanıtlar ve ziyaretçinin ziyaret talebi göndermesine yardım eder.",
  "Checks and sends one visit request to Lumen Home Services when every detail is known. The visitor confirms in the browser before anything is sent.":
    "Tüm bilgiler belli olduğunda Lumen Ev Hizmetleri'ne bir ziyaret talebini kontrol edip gönderir. Ziyaretçi, gönderilmeden önce tarayıcıda onaylar.",
  "Agent graph & origins": "Ajan grafiği ve kaynaklar",
  "Execution log": "Çalışma kaydı",
  "Export JSON": "JSON olarak dışa aktar",
  Instructions: "Talimatlar",
  "What it did this session": "Bu oturumda yaptıkları",
  "Loaded when first contacted.": "İlk iletişimde yüklenir.",
  "Nothing yet.": "Henüz bir şey yok.",
  Close: "Kapat",
  "Drag to resize the panels": "Panelleri yeniden boyutlandırmak için sürükleyin",

  // The runtime's own confirmation dialog (partner actions)
  "Review actions": "İşlemleri gözden geçirin",
  "Confirm actions": "İşlemleri onayla",
};

/** [pattern, (match, translate) => Turkish] for text with names or numbers in it. */
const PATTERNS = [
  [/^To start, connect an AI provider\. In ⚙ AI model settings, select (.+)\. Or choose a provider, create a key on its site, paste it into the API key field and select Save and start\. Your key is saved in this browser\.$/,
    (m, t) => `Başlamak için bir yapay zekâ sağlayıcısı bağlayın. ⚙ Yapay zekâ modeli ayarları bölümünde ${t.list(m[1])} seçeneğini seçin. Ya da bir sağlayıcı seçin, sitesinde bir anahtar oluşturun, API anahtarı alanına yapıştırın ve Kaydet ve başlat'ı seçin. Anahtarınız bu tarayıcıda saklanır.`],
  [/^To start, add an AI provider key\. In ⚙ AI model settings, choose a provider, create a key on its site, and paste it into the API key field\. Then select Save and start\. Your key is saved in this browser\.$/,
    () => "Başlamak için bir yapay zekâ sağlayıcısı anahtarı ekleyin. ⚙ Yapay zekâ modeli ayarları bölümünde bir sağlayıcı seçin, sitesinde bir anahtar oluşturun ve API anahtarı alanına yapıştırın. Sonra Kaydet ve başlat'ı seçin. Anahtarınız bu tarayıcıda saklanır."],
  [/^● real LLM \((.+)\)$/, (m) => `● gerçek model (${m[1]})`],
  [/^Verified response from (.+)\.$/, (m) => `Doğrulanmış yanıt: ${m[1]}.`],
  [/^LLM active \(requested: (.+)\)$/, (m) => `Model etkin (istenen: ${m[1]})`],
  [/^Configured router: (.*)\. It will be verified by the first response\.$/,
    (m) => `Ayarlanan yönlendirici: ${m[1]}. İlk yanıtla doğrulanacak.`],
  [/^(\d+) events$/, (m) => `${m[1]} olay`],
  [/^(\d+) website actions? connected$/, (m) => `${m[1]} site işlemi bağlı`],
  [/^Actions: (.+)\.$/, (m, t) => `İşlemler: ${m[1].split(", ").map((a) => {
    const asks = a.endsWith(" (asks you first)");
    const name = t.text(asks ? a.slice(0, -" (asks you first)".length) : a);
    return asks ? `${name} (önce size sorar)` : name;
  }).join(", ")}.`],
  [/^In use: (.+)$/, (m, t) => `Kullanımda: ${m[1].split(" · ").map((part) => {
    if (part === "paid for by this site, no key needed") return "bu site ödüyor, anahtar gerekmez";
    const ending = part.match(/^key ending …(.+)$/);
    if (ending) return `anahtar sonu …${ending[1]}`;
    const own = part.match(/^(.+) \(this site's model\)$/);
    if (own) return `${own[1]} (bu sitenin modeli)`;
    return t.text(part);
  }).join(" · ")}`],
  [/^Your browser sends your key directly to (.+), this site's router for visitors' own keys\.$/,
    (m) => `Tarayıcınız anahtarınızı doğrudan ${m[1]} adresine gönderir; bu, sitenin ziyaretçi anahtarları için yönlendiricisidir.`],
  [/^Saved setup "(.+)"\. Reloading\.\.\.$/, (m) => `"${m[1]}" ayarı kaydedildi. Yeniden yükleniyor...`],
  [/^Saved setup "(.+)"\.$/, (m) => `"${m[1]}" ayarı kaydedildi.`],
  [/^Loaded setup "(.+)"\. Select Save and start to use it for this page\.$/,
    (m) => `"${m[1]}" ayarı yüklendi. Bu sayfada kullanmak için Kaydet ve başlat'ı seçin.`],
  [/^Deleted setup "(.+)"\.$/, (m) => `"${m[1]}" ayarı silindi.`],
  [/^(.+) key detected\. Recommended settings are ready\.$/, (m) => `${m[1]} anahtarı algılandı. Önerilen ayarlar hazır.`],
  [/^(.+) selected\. Create a key in the new tab, then paste it here\.$/,
    (m) => `${m[1]} seçildi. Yeni sekmede bir anahtar oluşturun, sonra buraya yapıştırın.`],
  [/^Model "(.+)" is not published by this upstream\. Available: (.+?)(?:, and (\d+) more)?\.$/,
    (m) => `"${m[1]}" modeli bu sağlayıcıda yok. Kullanılabilir modeller: ${m[2]}${m[3] ? ` ve ${m[3]} tane daha` : ""}.`],
  [/^Waiting for your OK to contact (.+)…$/, (m) => `${m[1]} ile iletişim için onayınız bekleniyor…`],
  [/^Waiting for you to open (.+)…$/, (m) => `${m[1]} sitesini açmanız bekleniyor…`],
  [/^Waiting for (.+)…$/, (m) => `${m[1]} bekleniyor…`],
  [/^Loading (.+)…$/, (m, t) => `Yükleniyor: ${t.text(m[1])}…`],
  [/^Contacting (.+)…$/, (m, t) => `İletişim kuruluyor: ${t.text(m[1])}…`],
  [/^Asking (.+)…$/, (m, t) => `Soruluyor: ${t.text(m[1])}…`],
  [/^Checking (.+) systems…$/, (m, t) => `Sistemler kontrol ediliyor: ${t.text(m[1])}…`],
  [/^Checking (.+)…$/, (m, t) => `Kontrol ediliyor: ${t.text(m[1])}…`],
  [/^Running (.+)…$/, (m, t) => `Çalıştırılıyor: ${t.text(m[1])}…`],
  [/^Validating (.+)…$/, (m) => `Doğrulanıyor: ${m[1]}…`],
  [/^(.+) is working…$/, (m, t) => `${t.text(m[1])} çalışıyor…`],
  [/^(.+) is still working…$/, (m, t) => `${t.text(m[1])} hâlâ çalışıyor…`],
  [/^(.+) finished; bringing the answer together…$/, (m, t) => `${t.text(m[1])} bitti, yanıt hazırlanıyor…`],
  [/^(.+) finished; reviewing the result…$/, (m, t) => `${t.text(m[1])} bitti, sonuç inceleniyor…`],
  [/^(.+) could not complete; continuing with available results…$/,
    (m, t) => `${t.text(m[1])} tamamlanamadı, eldeki sonuçlarla devam ediliyor…`],
  [/^Open (.+)$/, (m) => `${m[1]} sitesini aç`],
  [/^Opens on (.+)$/, (m) => `Açılacağı adres: ${m[1]}`],
  [/^✓ Opened (.+)$/, (m) => `✓ ${m[1]} açıldı`],
];

/** Icons the runtime puts in front of a sentence. */
const PREFIXES = ["⚠️ ", "⚠ ", "⚙ "];

/** Attributes whose words the visitor reads or hears. */
const ATTRIBUTES = ["placeholder", "title", "aria-label"];

/**
 * Translates the runtime's English panel text into the page's language.
 */
export class PanelTranslator {
  /**
   * Translate one piece of panel text. Text it does not know comes back unchanged, so a
   * model answer or a name is never altered.
   *
   * :param text: The text, with any surrounding whitespace.
   * :param lang: "tr" for Turkish; any other value returns the text as it is.
   * :return: The translated text, with the same surrounding whitespace.
   */
  static translate(text, lang) {
    if (lang !== "tr" || typeof text !== "string") return text;
    const core = text.trim();
    if (!core) return text;
    const done = PanelTranslator.translateCore(core);
    if (done === core) return text;
    const lead = text.slice(0, text.indexOf(core));
    const trail = text.slice(text.indexOf(core) + core.length);
    return lead + done + trail;
  }

  /**
   * Translate trimmed text: an exact phrase, a phrase after an icon, a pattern, or each
   * paragraph of a multi-paragraph message.
   *
   * :param core: Trimmed text.
   * :return: The Turkish text, or the same text when nothing matched.
   */
  static translateCore(core) {
    if (Object.hasOwn(EXACT, core)) return EXACT[core];
    for (const prefix of PREFIXES) {
      if (core.startsWith(prefix)) {
        const rest = core.slice(prefix.length);
        const done = PanelTranslator.translateCore(rest);
        if (done !== rest) return prefix + done;
      }
    }
    const helpers = {
      text: (value) => PanelTranslator.translateCore(value),
      list: (value) => value.split(/ or (?=Connect )/).map((part) => PanelTranslator.translateCore(part)).join(" veya "),
    };
    for (const [pattern, build] of PATTERNS) {
      const match = core.match(pattern);
      if (match) return build(match, helpers);
    }
    if (core.includes("\n\n")) {
      const parts = core.split("\n\n");
      const done = parts.map((part) => PanelTranslator.translate(part, "tr"));
      if (done.some((part, i) => part !== parts[i])) return done.join("\n\n");
    }
    return core;
  }

  /**
   * Tell whether a node holds text the panel must not translate: the visitor's own
   * messages, code, and the runtime's style sheets.
   *
   * :param node: A DOM node.
   * :return: True when the node is left as it is.
   */
  static skipped(node) {
    const element = node.nodeType === 1 ? node : node.parentElement;
    if (!element) return true;
    if (element.closest("script, style, pre, code, textarea, .ns-msg.user, .ns-steering-message, .ns-consent-req, .ns-private-value")) return true;
    // A bot bubble is a model answer unless the runtime wrote it: the first message,
    // a warning, the status line, or a consent, link or private-data card.
    const bubble = element.closest(".ns-msg.bot");
    if (!bubble) return false;
    if (bubble.matches(".ns-turn-status, .ns-consent, .ns-linker, .ns-private-note")) return false;
    if (!bubble.previousElementSibling) return false;
    return !/^\s*⚠/.test(bubble.textContent || "");
  }

  /**
   * Translate one node and everything inside it: text and the attributes visitors read.
   *
   * :param node: A DOM node.
   * :param lang: The page language.
   */
  static localizeNode(node, lang) {
    if (node.nodeType === 3) {
      if (PanelTranslator.skipped(node)) return;
      const next = PanelTranslator.translate(node.nodeValue, lang);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1 || PanelTranslator.skipped(node)) return;
    PanelTranslator.localizeAttributes(node, lang);
    for (const child of [...node.childNodes]) PanelTranslator.localizeNode(child, lang);
  }

  /**
   * Translate an element's placeholder, title and aria-label.
   *
   * :param element: A DOM element.
   * :param lang: The page language.
   */
  static localizeAttributes(element, lang) {
    for (const name of ATTRIBUTES) {
      const value = element.getAttribute(name);
      if (value === null) continue;
      const next = PanelTranslator.translate(value, lang);
      if (next !== value) element.setAttribute(name, next);
    }
  }

  /**
   * Translate the panel now and keep translating what the runtime adds or changes. Also
   * translates the runtime's own confirmation dialogs, which it adds to <body>.
   *
   * :param root: The panel's root element (#agent-app).
   * :param lang: The page language; anything but "tr" does nothing.
   * :return: The observers, so a caller can stop them, or an empty list.
   */
  static localize(root, lang) {
    if (lang !== "tr" || !root || typeof MutationObserver === "undefined") return [];
    PanelTranslator.localizeNode(root, lang);
    const onChange = (records) => {
      for (const record of records) {
        if (record.type === "characterData") PanelTranslator.localizeNode(record.target, lang);
        else if (record.type === "attributes") {
          if (!PanelTranslator.skipped(record.target)) PanelTranslator.localizeAttributes(record.target, lang);
        } else for (const node of record.addedNodes) PanelTranslator.localizeNode(node, lang);
      }
    };
    const panel = new MutationObserver(onChange);
    panel.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });
    const dialogs = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeName === "DIALOG") PanelTranslator.localizeNode(node, lang);
        }
      }
    });
    dialogs.observe(document.body, { childList: true });
    return [panel, dialogs];
  }
}
