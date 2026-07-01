// Media Downloader - Background Service Worker

const DEFAULT_SETTINGS = {
  downloadPath: 'MediaDownloader',
  organizeByDate: true,
  organizeByPlatform: true,
  renameFiles: true,
  promptBeforeDownload: true,
  maxConcurrentDownloads: 3,
  enabledPlatforms: {
    facebook: true,
    instagram: true,
    twitter: true,
    youtube: false,
    tiktok: false,
    pinterest: false,
    xhamster: false
  },
  fileFormats: {
    image: 'original',
    video: 'best' // best, mp4, webm
  }
};

// Inicializace nastavení
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get('settings', (result) => {
    if (!result.settings) {
      chrome.storage.sync.set({ settings: DEFAULT_SETTINGS });
    }
  });
});

// Posluchač zpráv z content scriptů a popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case 'GET_SETTINGS':
      chrome.storage.sync.get('settings', (result) => {
        sendResponse(result.settings || DEFAULT_SETTINGS);
      });
      return true;

    case 'DOWNLOAD_MEDIA':
      handleMediaDownload(message.data, sender).then(sendResponse).catch(err => {
        sendResponse({ success: false, error: err.message });
      });
      return true;

    case 'DOWNLOAD_BATCH':
      handleBatchDownload(message.data, sender).then(sendResponse).catch(err => {
        sendResponse({ success: false, error: err.message });
      });
      return true;

    case 'SAVE_SETTINGS':
      chrome.storage.sync.set({ settings: message.data }, () => {
        sendResponse({ success: true });
      });
      return true;

    case 'GET_DOWNLOAD_HISTORY':
      chrome.storage.local.get('downloadHistory', (result) => {
        sendResponse(result.downloadHistory || []);
      });
      return true;
  }
});

/**
 * Stáhne jeden média soubor
 */
async function handleMediaDownload(mediaData, sender) {
  const settings = await getSettings();
  
  // Kontrola, zda je platforma povolena
  if (!settings.enabledPlatforms[mediaData.platform]) {
    throw new Error(`Platform ${mediaData.platform} is disabled`);
  }

  const fileName = generateFileName(mediaData, settings);
  const downloadOptions = {
    url: mediaData.url,
    filename: fileName,
    saveAs: settings.promptBeforeDownload
  };

  return new Promise((resolve, reject) => {
    chrome.downloads.download(downloadOptions, (downloadId) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
      } else {
        // Zaznamenání do historie
        addToDownloadHistory(mediaData, fileName);
        resolve({ success: true, downloadId });
      }
    });
  });
}

/**
 * Stáhne více souborů v dávce
 */
async function handleBatchDownload(batchData, sender) {
  const settings = await getSettings();
  const results = [];
  let downloadCount = 0;

  for (const media of batchData.items) {
    // Respektování limitu souběžných stahů
    while (downloadCount >= settings.maxConcurrentDownloads) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    downloadCount++;
    
    const fileName = generateFileName(media, settings);
    const downloadOptions = {
      url: media.url,
      filename: fileName,
      saveAs: false
    };

    try {
      await new Promise((resolve, reject) => {
        chrome.downloads.download(downloadOptions, (downloadId) => {
          downloadCount--;
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            addToDownloadHistory(media, fileName);
            results.push({ success: true, media, downloadId });
            resolve();
          }
        });
      });
    } catch (error) {
      results.push({ success: false, media, error: error.message });
    }

    // Malé zpoždění mezi stahy
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  return {
    success: true,
    totalRequested: batchData.items.length,
    completed: results.filter(r => r.success).length,
    results
  };
}

/**
 * Vygeneruje jméno souboru podle nastavení
 */
function generateFileName(mediaData, settings) {
  let path = settings.downloadPath;
  let filename = '';

  // Organizace podle platformy
  if (settings.organizeByPlatform) {
    path += `/${mediaData.platform}`;
  }

  // Organizace podle data
  if (settings.organizeByDate) {
    const date = new Date(mediaData.timestamp || Date.now());
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    path += `/${year}/${month}-${day}`;
  }

  // Generování jména souboru
  if (settings.renameFiles && mediaData.title) {
    filename = sanitizeFileName(mediaData.title);
    // Zachování rozšíření
    const ext = mediaData.url.split('?')[0].split('/').pop().split('.').pop();
    filename += `.${ext}`;
  } else {
    filename = mediaData.url.split('?')[0].split('/').pop() || `download_${Date.now()}`;
  }

  return `${path}/${filename}`;
}

/**
 * Očistí jméno souboru od nebezpečných znaků
 */
function sanitizeFileName(name) {
  return name
    .toLowerCase()
    .substring(0, 200) // Limit délky
    .replace(/[<>:"/\\|?*]/g, '_') // Nepovolené znaky
    .replace(/\s+/g, '_') // Mezery
    .replace(/_+/g, '_'); // Vícenásobné podtržítka
}

/**
 * Přidá záznam do historie stahování
 */
async function addToDownloadHistory(mediaData, fileName) {
  const history = await new Promise(resolve => {
    chrome.storage.local.get('downloadHistory', (result) => {
      resolve(result.downloadHistory || []);
    });
  });

  history.unshift({
    id: Date.now(),
    url: mediaData.url,
    fileName,
    platform: mediaData.platform,
    timestamp: new Date().toISOString(),
    title: mediaData.title || 'Unknown'
  });

  // Uchovávej pouze posledních 500 záznamů
  if (history.length > 500) {
    history.splice(500);
  }

  chrome.storage.local.set({ downloadHistory: history });
}

/**
 * Načte aktuální nastavení
 */
function getSettings() {
  return new Promise((resolve) => {
    chrome.storage.sync.get('settings', (result) => {
      resolve(result.settings || DEFAULT_SETTINGS);
    });
  });
}

// Debugging
console.log('Media Downloader Background Worker loaded');
