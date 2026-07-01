# 🚀 Instalace Media Downloader Extension

Postup krok za krokem pro instalaci v Chrome/Chromium prohlížeči.

## Metoda 1: Ruční instalace (Dev Mode) ✅ DOPORUČENO

### Krok 1: Příprava souborů
1. Stáhni složku `media-downloader` na svůj počítač
2. Rozbal obsah, pokud je to ZIP
3. Pamatuj si cestu k této složce (např. `C:\Users\Tvoje\Downloads\media-downloader`)

### Krok 2: Otevření Chrome Extensions
1. Otevři **Google Chrome**
2. Jdi na: **`chrome://extensions/`**
   - Nebo: Menu → Další nástroje → Rozšíření
3. Stránka se otevře s přehledem svých rozšíření

### Krok 3: Aktivace Developer Mode
1. Vpravo nahoře najdeš přepínač **"Developer mode"**
2. Klikni na něj pro aktivaci (mělo by zmodrá)
3. Nyní by se měly objevit nová tlačítka v horní části

### Krok 4: Nahrání rozšíření
1. Klikni na tlačítko **"Load unpacked"** (Nahrát rozbalené)
2. Otevře se dialog pro výběr složky
3. Naviguj na složku `media-downloader`
4. Vyber ji a klikni **"Vybrat složku"**

### Krok 5: Ověření
1. ✅ Měl by se objevit nový řádek s `Media Downloader`
2. ✅ Mělo by být napsáno "Rozšíření je povoleno"
3. ✅ Ikona 📥 se objeví v panelu nástrojů Chrome vpravo nahoře

## Metoda 2: Zkratka v panelu nástrojů

### Připni rozšíření pro snadný přístup
1. Klikni na ikonu **rozšíření** (puzzle) v Chrome panelu nástrojů
2. Najdi **"Media Downloader"**
3. Klikni na tužku vedle něj → **"Připnout na Chrome"**
4. Ikona 📥 se přesune z menu do hlavního panelu

## Metoda 3: Klávesová zkratka (volitelné)

### Nastavení klávesové zkratky
1. Jdi na `chrome://extensions/shortcuts`
2. Najdi **"Media Downloader"**
3. Klikni do pole a stiskni klávesovou kombinaci (např. `Ctrl+Shift+M`)
4. Klikni na **Přiřadit**

Nyní můžeš otevřít popup stiskem tvé zkratky!

---

## ✅ První spuštění

### Ověr, že vše funguje:
1. Jdi na **Facebook.com** (nebo Instagram/Twitter)
2. Najdi příspěvek s fotkou/videem
3. Mělo by se objevit tlačítko ke stahování vedle ostatních akcí
4. Klikni na něj - měla by se spustit notifikace o zahájení stahu

### Kde se soubory stahují?
- Výchozí cesta: `Downloads/MediaDownloader/`
- Změnit lze v nastavení rozšíření

---

## 🔧 Problémy a řešení

### Problem: "Hmm, couldn't load the file..."
**Řešení:**
- ✅ Zkontroluj, zda má složka **přesně** strukturu:
  ```
  media-downloader/
  ├── manifest.json
  ├── background.js
  ├── popup.html
  ├── options.html
  └── platforms/
      ├── facebook.js
      └── ...
  ```
- ✅ Soubory **manifest.json** MUSÍ být v kořeni
- ✅ Zkus opět odstranit a nahrát

### Problem: Rozšíření se neobjevuje
**Řešení:**
- ✅ Zkontroluj, zda je **Developer mode** aktivní
- ✅ Osvěž stránku `chrome://extensions/`
- ✅ Restartuj Chrome

### Problem: Tlačítka se neobjevují na webech
**Řešení:**
- ✅ Osvěž stránku (F5)
- ✅ V nastavení (klikni na ikonu) - Tab "Nastavení"
- ✅ Zkontroluj, zda je daná platforma povolena
- ✅ Otevři DevTools (F12) → Console a hledej chyby

### Problem: "This extension is not listed in the Chrome Web Store"
**To je normální!**
- ✅ Rozšíření je pro osobní použití, nejedná se o chybu
- ✅ Můžeš jej bezpečně používat

---

## 📝 Správa rozšíření

### Jak aktualizovat, pokud se změní soubory?
1. Jdi na `chrome://extensions/`
2. Najdi **Media Downloader**
3. Klikni na možnost ⟳ **(Aktualizovat)**

### Jak odstranit?
1. Jdi na `chrome://extensions/`
2. Najdi **Media Downloader**
3. Klikni na **Odstranit** (v horním rohu karty)

### Jak ho dočasně vypnout?
1. Na kartě Media Downloader
2. Klikni na modrý přepínač → stane se šedý
3. Rozšíření se deaktivuje (ale data zůstávají)

---

## 🔐 Oprávnění rozšíření

Rozšíření potřebuje tato oprávnění:

- **storage** - Pro uložení nastavení
- **downloads** - Pro stahování souborů
- **tabs** - Pro detekci aktivní stránky
- **Host permissions** - Přístup k těmto webům:
  - facebook.com
  - instagram.com
  - x.com (Twitter)
  - pinterest.com
  - youtube.com
  - tiktok.com
  - xhamster.com

**Bezpečně:** Rozšíření NEMŮŽE číst tvá hesla nebo osobní data!

---

## 📚 Další kroky

Po instalaci můžeš:

1. **Nakonfigurovat nastavení**
   - Klikni na ikonu 📥 → Nastavení
   - Vyber složku, platformy, organizaci

2. **Podívat se na historii**
   - Klikni na ikonu 📥 → Historie
   - Všechny stahy jsou zaznamenány

3. **Přečíst README**
   - Úplné informace v `README.md`
   - Tipy a triky pro používání

---

## 🆘 Co když se něco pokazí?

1. **Zkontroluj DevTools Console** (F12 → Console)
2. **Zkus tento postup:**
   - Odebranit rozšíření (klikni Odstranit)
   - Zavřít Chrome zcela
   - Znovu jej otevřít
   - Znovu nahrát rozšíření
3. **Jestli problém trvá:**
   - Zkontroluj, zda máš nejnovější Chrome
   - Přečti si část "Řešení problémů" v README.md

---

**🎉 Hotovo! Nyní byš měl mít fungující Media Downloader!**

Užij si snadné stahování mediálního obsahu! 🚀
