# 📥 Media Downloader

Chromium extension pro stahování fotek a videí z Facebooku, Instagramu, Twitter/X a dalších webů.

## 🌟 Vlastnosti

- **Automatické rozpoznávání obsahu** - Automaticky detekuje fotky a videa v příspěvcích
- **Jednoduché stahování** - Jedna klik pro stáhnutí jednoho nebo více souborů
- **Inteligentní organizace** - Automatická organizace podle platformy a data
- **Náhled obsahu** - Zobrazení všech dostupných souborů před stažením
- **Individuální nastavení** - Úplná kontrola nad organizací a chováním
- **Historie stahování** - Přehled všech stažených souborů
- **Podpora více platforem**:
  - Facebook ✅
  - Instagram ✅
  - Twitter/X ✅
  - YouTube (připraveno)
  - TikTok (připraveno)
  - Pinterest (připraveno)
  - XHamster (připraveno)

## 📦 Instalace

### 1. Rozbalení souboru
```bash
unzip media-downloader.zip
cd media-downloader
```

### 2. Otevření Chrome Web Store (Developer Mode)
1. Otevři Chrome a jdi na `chrome://extensions/`
2. Aktivuj **Developer mode** (tlačítko vpravo nahoře)
3. Klikni na **Nahrát balíček** (Load unpacked)
4. Vyber složku `media-downloader`
5. Extension se instaluje automaticky ✅

### 3. Overení instalace
- Měl bys vidět ikonu 📥 v panelu nástrojů Chrome
- Kliknutím na ikonu se otevře popup s nastavením

## 🎯 Jak to používat

### Facebook
1. Otevři Facebook
2. Když se posty naloží, tlačítka se aktivují automaticky
3. Klikni **"Stáhnout"** (pro jednu fotku) nebo **"Stáhnout vše"** (pro všechny)
4. Soubory se stanou do Downloads/MediaDownloader

### Instagram
1. Otevři Instagram
2. V každém příspěvku s fotkou/videem se objeví ikona stáhnutí
3. Klikni na ikonu pro stáhnutí
4. Pokud je více fotek, klikni na ikonu košíku pro stáhnutí všech

### Twitter/X
1. Otevři X (Twitter)
2. U každého tweetu s obrázkem se objeví tlačítko
3. Klikni pro stáhnutí
4. Notifikace se zobrazí vpravo dole

## ⚙️ Nastavení

### Popup (Quick Settings)
1. Klikni na ikonu extension 📥
2. Tab **"Stav"** - Zobrazí počet stažených souborů
3. Tab **"Historie"** - Seznam posledních stahů
4. Tab **"Nastavení"** - Základní nastavení

### Detailní nastavení
1. Klikni pravým tlačítkem na ikonu extension
2. Vyber **"Nastavení extension"** (Options)
3. Otevřou se pokročilé volby

### Klíčové nastavení

#### Organizace souborů
- **Organizovat podle platformy** - Vytváří podsložky (facebook/, instagram/, ...)
- **Organizovat podle data** - Třídí podle roku a měsíce (2024/06-29/)
- **Přejmenovat soubory** - Používá text z příspěvku jako název

#### Chování
- **Zeptat se na umístění** - Zobrazit dialog při každém stahu
- **Maximální souběžné stahy** - Kolik souborů se stahuje najednou (1-10)

#### Povolené platformy
Zaškrtni tylko ty platformy, na kterých chceš aktivní stahování

## 📁 Struktura stažených souborů

S výchozím nastavením se budou soubory organizovat takto:

```
Downloads/
└── MediaDownloader/
    ├── facebook/
    │   └── 2024/
    │       └── 06-29/
    │           ├── foto_1.jpg
    │           └── video_1.mp4
    ├── instagram/
    │   └── 2024/
    │       └── 06-29/
    │           └── foto_2.jpg
    └── twitter/
        └── 2024/
            └── 06-29/
                └── tweet_image.jpg
```

## 🛠️ Řešení problémů

### Tlačítka se neobjevují
- ✅ Zkontroluj, zda je extension povolena v nastavení
- ✅ Osvěž stránku (F5 nebo Ctrl+R)
- ✅ Zkontroluj, zda je daná platforma povolena v nastavení
- ✅ V konzoli (F12) zkontroluj, zda nejsou chyby

### Soubory se nestahují
- ✅ Zkontroluj permissions v Chrome://extensions
- ✅ Zkoušej kliknout "Zeptat se na umístění" v nastavení
- ✅ Zkontroluj, zda máš zápis na disk

### Notifikace se neobjevují
- ✅ Zkontroluj, zda jsou notifikace povoleny v nastavení
- ✅ Zkontroluj Chrome notifikace (zvonička v panelu nástrojů)

## 📝 Poznámky

- Extension funguje offline po prvním stažení (service worker)
- Všechna nastavení se synchronizují v rámci tvého Chrome účtu
- Soubory se nejdou stahovat přímo, používá se Chrome Download API
- Některé weby mohou blokovat přímé stahování - to není chyba extension

## 🔒 Bezpečnost a soukromí

- Extension **NEPOSÍLÁ** tvá data nikam
- Nesbírá data o tom, co stahuješ
- Všechna nastavení se ukládají lokálně
- Extension **NEMÁ** přístup k tvým heslům nebo osobním údajům
- Automaticky smaž historii v nastavení, pokud chceš

## 📄 Licencování

Tato extension je určena pro osobní použití. Používej ji zodpovědně a respektuj autorská práva obsahu, který stahuješ.

## 🐛 Hlášení chyb

Pokud najdeš chybu nebo máš nápad na vylepšení:
1. Zkontroluj konzoli (F12 → Console)
2. Zapiš si chybovou zprávu
3. Zkus problém reprodukovat

## 📚 Technické informace

- **Manifest Version:** 3 (nejnovější Chrome standard)
- **Minimální verze Chrome:** 88+
- **Přibližně stahuje:** ~500KB (bez obsahu)
- **Servisy:** Background Service Worker, Content Scripts, Popup, Options

## 🎨 Budoucí funkce

Plánované rozšíření:
- [ ] YouTube video downloader
- [ ] TikTok support
- [ ] Pinterest support
- [ ] Vlastní kvalita videa
- [ ] Dávkový download URL
- [ ] Doplňkové filtry
- [ ] Tmavý režim

## 🤝 Příspěvky

Pokud chceš přispět nebo nahlásit chybu, prosím kontaktuj vývojáře.

---

**Užij si Media Downloader! 🚀**
