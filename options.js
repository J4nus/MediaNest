// Media Downloader - Options Page Script

const DEFAULT_SETTINGS = {
  downloadPath: 'MediaDownloader',
  organizeByDate: true,
  organizeByPlatform: true,
  renameFiles: true,
  promptBeforeDownload: false,
  maxConcurrentDownloads: 3,
  autoOpenFolder: false,
  showNotifications: true,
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
    video: 'best'
  }
};

/**
 * Inicializace stránky
 */
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  setupEventListeners();
});

/**
 * Načte nastavení z storage a naplní formulář
 */
function loadSettings() {
  chrome.storage.sync.get('settings', (result) => {
    const settings = result.settings || DEFAULT_SETTINGS;
    
    // Organizace souborů
    document.getElementById('organize-platform').checked = settings.organizeByPlatform;
    document.getElementById('organize-date').checked = settings.organizeByDate;
    document.getElementById('rename-files').checked = settings.renameFiles;
    document.getElementById('download-path').value = settings.downloadPath;
    
    // Chování při stahování
    document.getElementById('prompt-download').checked = settings.promptBeforeDownload;
    document.getElementById('max-concurrent').value = settings.maxConcurrentDownloads;
    
    // Pokročilé volby
    document.getElementById('auto-open-folder').checked = settings.autoOpenFolder || false;
    document.getElementById('show-notifications').checked = settings.showNotifications !== false;
    
    // Platformy
    Object.keys(settings.enabledPlatforms).forEach(platform => {
      const checkbox = document.getElementById(`platform-${platform}`);
      if (checkbox) {
        checkbox.checked = settings.enabledPlatforms[platform];
      }
    });
    
    // Formáty
    if (settings.fileFormats) {
      document.getElementById('image-format').value = settings.fileFormats.image || 'original';
      document.getElementById('video-format').value = settings.fileFormats.video || 'best';
    }
  });
}

/**
 * Nastavení event listenerů
 */
function setupEventListeners() {
  document.getElementById('save-btn').addEventListener('click', saveSettings);
  document.getElementById('reset-btn').addEventListener('click', resetSettings);
  document.getElementById('clear-history-btn').addEventListener('click', clearHistory);
}

/**
 * Uloží nastavení
 */
function saveSettings() {
  const settings = {
    downloadPath: document.getElementById('download-path').value || 'MediaDownloader',
    organizeByPlatform: document.getElementById('organize-platform').checked,
    organizeByDate: document.getElementById('organize-date').checked,
    renameFiles: document.getElementById('rename-files').checked,
    promptBeforeDownload: document.getElementById('prompt-download').checked,
    maxConcurrentDownloads: Math.min(10, Math.max(1, parseInt(document.getElementById('max-concurrent').value) || 3)),
    autoOpenFolder: document.getElementById('auto-open-folder').checked,
    showNotifications: document.getElementById('show-notifications').checked,
    enabledPlatforms: {
      facebook: document.getElementById('platform-facebook').checked,
      instagram: document.getElementById('platform-instagram').checked,
      twitter: document.getElementById('platform-twitter').checked,
      youtube: document.getElementById('platform-youtube').checked,
      tiktok: document.getElementById('platform-tiktok').checked,
      pinterest: document.getElementById('platform-pinterest').checked,
      xhamster: document.getElementById('platform-xhamster').checked
    },
    fileFormats: {
      image: document.getElementById('image-format').value || 'original',
      video: document.getElementById('video-format').value || 'best'
    }
  };
  
  chrome.storage.sync.set({ settings }, () => {
    showAlert('✅ Nastavení byla úspěšně uložena!', 'success');
  });
}

/**
 * Resetuje nastavení na výchozí
 */
function resetSettings() {
  if (confirm('Opravdu chceš obnovit všechna nastavení na výchozí hodnoty?')) {
    chrome.storage.sync.set({ settings: DEFAULT_SETTINGS }, () => {
      loadSettings();
      showAlert('✅ Nastavení byla obnovena na výchozí hodnoty', 'success');
    });
  }
}

/**
 * Vymaže historii stahování
 */
function clearHistory() {
  if (confirm('Opravdu chceš trvale vymazat celou historii stahování? Tuto akci nelze vrátit zpět.')) {
    chrome.storage.local.set({ downloadHistory: [] }, () => {
      showAlert('✅ Historie byla vymazána', 'success');
    });
  }
}

/**
 * Zobrazí zprávu
 */
function showAlert(message, type = 'info') {
  const alert = document.getElementById('alert');
  alert.textContent = message;
  alert.className = `alert alert-${type}`;
  alert.style.display = 'block';
  
  // Automaticky skryj po 3 sekundách
  setTimeout(() => {
    alert.style.display = 'none';
  }, 3000);
}
