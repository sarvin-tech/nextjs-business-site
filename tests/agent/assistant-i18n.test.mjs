// The Turkish panel words (public/assistant-i18n.js) for the runtime's English UI.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { PanelTranslator } from "../../public/assistant-i18n.js";

const tr = (text) => PanelTranslator.translate(text, "tr");

test("English pages keep the runtime's own words", () => {
  assert.equal(PanelTranslator.translate("Agents working for you", "en"), "Agents working for you");
  assert.equal(PanelTranslator.translate("Send", undefined), "Send");
});

test("panel labels, buttons and settings read in Turkish", () => {
  assert.equal(tr("Agents working for you"), "Sizin için çalışan ajanlar");
  assert.equal(tr("⚙ AI model settings"), "⚙ Yapay zekâ modeli ayarları");
  assert.equal(tr("Send"), "Gönder");
  assert.equal(tr("New chat"), "Yeni sohbet");
  assert.equal(tr("Save and start"), "Kaydet ve başlat");
  assert.equal(tr("API key required"), "API anahtarı gerekli");
  assert.equal(tr("Type a request…"), "Bir talep yazın…");
  // Whitespace around a label's text node stays, so the input beside it does not touch it.
  assert.equal(tr("Saved setup "), "Kayıtlı ayar ");
  assert.equal(tr("\n        Free tier"), "\n        Ücretsiz katman");
});

test("status lines with names read in Turkish", () => {
  assert.equal(tr("Lumen Desk Assistant is working…"), "Lumen Desk asistanı çalışıyor…");
  assert.equal(tr("Running Website Check Booking Request…"), "Çalıştırılıyor: Talep kontrolü…");
  assert.equal(tr("Website Get Business Info finished; reviewing the result…"), "İşletme bilgisi bitti, sonuç inceleniyor…");
  assert.equal(tr("Done — see your answer on the left."), "Bitti, yanıtınız sohbette.");
  assert.equal(tr("3 website actions connected"), "3 site işlemi bağlı");
  assert.equal(
    tr("Actions: get business info, check booking request, submit booking request (asks you first)."),
    "İşlemler: işletme bilgisini getir, ziyaret talebini kontrol et, ziyaret talebini gönder (önce size sorar).",
  );
  assert.equal(tr("In use: no key yet"), "Kullanımda: henüz anahtar yok");
  assert.equal(tr("In use: Groq · openai/gpt-oss-120b · key ending …abcd"), "Kullanımda: Groq · openai/gpt-oss-120b · anahtar sonu …abcd");
});

test("the setup message and the first chat bubble read in Turkish", async () => {
  const setup = "To start, connect an AI provider. In ⚙ AI model settings, select Connect with Otari (US or EU) or Connect with OpenRouter. Or choose a provider, create a key on its site, paste it into the API key field and select Save and start. Your key is saved in this browser.";
  const done = tr(setup);
  assert.match(done, /^Başlamak için/);
  assert.match(done, /Otari ile bağlan \(ABD veya AB\) veya OpenRouter ile bağlan/);
  const manifest = JSON.parse(await readFile(new URL("../../public/agent-manifest.json", import.meta.url), "utf8"));
  const bubble = tr(`${manifest.networks[0].description}\n\n${setup}`);
  assert.match(bubble, /^Lumen Ev Hizmetleri'ne/);
  assert.match(bubble, /\n\nBaşlamak için/);
});

test("unknown text, such as a model answer, is left alone", () => {
  assert.equal(tr("We are open Monday to Saturday."), "We are open Monday to Saturday.");
  assert.equal(tr("Merhaba!"), "Merhaba!");
  // Already Turkish text is not translated twice.
  assert.equal(tr(tr("Agents working for you")), "Sizin için çalışan ajanlar");
});

test("every label the runtime draws in its panel markup has a Turkish version", async () => {
  const ui = await readFile(new URL("../../public/runtime/ui.js", import.meta.url), "utf8");
  // The visible text between tags in the panel's HTML templates.
  const labels = [
    "Saved setup", "Don't have an API key?", "API key", "Manage this key on OpenRouter", "Save and start",
    "Advanced settings (optional)", "Setup name (optional)", "Model (optional)", "Provider URL (optional)",
    "Save setup", "Delete setup", "Agents working for you", "Ready when you are.", "New chat", "Send",
    "Execution log", "Export JSON", "Connect with OpenRouter", "Connect with Otari (US)", "Connect with Otari (EU)",
  ];
  for (const label of labels) {
    assert.ok(ui.includes(label), `runtime still draws "${label}"`);
    assert.notEqual(tr(label), label, `"${label}" has a Turkish version`);
  }
});

test("the runtime's uppercased headings are not forced to uppercase on the page", async () => {
  const css = await readFile(new URL("../../src/app/assistant.css", import.meta.url), "utf8");
  assert.match(css, /#agent-app \.ns-agents h3[\s\S]*text-transform: none/);
});
