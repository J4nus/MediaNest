// Media Downloader - Popup Script

document.addEventListener('DOMContentLoaded', initializePopup);

/**
 * Inicializace popup okna
 */
function initializePopup() {
  loadStatus();
  loadHistory();
  loadSettings();
  setupTabNavigation();
  setupEventListeners();
  
  // Refreshuj stav každých 2 sekundy
  setInterval(loadStatus, 2000);
}

/**
 * Nastavení navigace mezi taby
 */
function setupTabNavigation() {
  const tabButtons = document.querySelectorAll('.tab-button');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabName = button.dataset.tab;
      
      // Deaktivuj všechny taby
      document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
      });
      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      
      // Aktivuj vybraný tab
      button.classList.add('active');
      document.getElementById(tabName).classList.add('active');
    });
  });
}

/**
 * Načte a zobrazí aktuální stav
 */
function loadStatus() {
  chrome.runtime.sendMessage({ type: 'GET_DOWNLOAD_HISTORY' }, (history) => {
    if (!history || history.length === 0) {
      document.getElementById('total-downloads').textContent = '0';
      document.getElementById('last-download').textContent = '—';
      return;
    }
    
    document.getElementById('total-downloads').textContent = history.length;
    
    // Poslední stah
    const lastDownload = history[0];
    const date = new Date(lastDownload.timestamp);
    const timeString = date.toLocaleTimeString('cs-CZ', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    document.getElementById('last-download').textContent = timeString;
  });
  
  // Aktivní stahy (v reálné verzi by bylo sledování)
  document.getElementById('active-downloads').textContent = '0';
}

/**
 * Načte a zobrazí historii stahování
 */
function loadHistory() {
  chrome.runtime.sendMessage({ type: 'GET_DOWNLOAD_HISTORY' }, (history) => {
    const historyList = document.getElementById('history-list');
    
    if (!history || history.length === 0) {
      historyList.innerHTML = '<div class="empty-state">Zatím nic. Stáhni něco a objeví se zde.</div>';
      return;
    }
    
    historyList.innerHTML = history
      .slice(0, 20) // Zobraz posledních 20
      .map(item => {
        const date = new Date(item.timestamp);
        const timeString = date.toLocaleTimeString('cs-CZ', { 
          hour: '2-digit', 
          minute: '2-digit' 
        });
        const dateString = date.toLocaleDateString('cs-CZ');
        
        // Ikona podle typu
        const icon = item.fileName.includes('.mp4') || 
                    item.fileName.includes('.webm') || 
                    item.fileName.includes('.avi') ? '🎬' : '🖼️';
        
        return `
          <div class="history-item">
            <div class="history-icon">${icon}</div>
            <div class="history-info">
              <div class="history-title" title="${item.title}">
                ${item.title}
              </div>
              <div class="history-time">
                ${dateString} ${timeString} • ${item.platform}
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  });
}

/**
 * Načte a zobrazí nastavení
 */
function loadSettings() {
  chrome.runtime.sendMessage({ type: 'GET_SETTINGS' }, (settings) => {
    if (!settings) return;
    
    // Checkboxy pro organizaci
    document.getElementById('organize-platform').checked = settings.organizeByPlatform;
    document.getElementById('organize-date').checked = settings.organizeByDate;
    document.getElementById('rename-files').checked = settings.renameFiles;
    document.getElementById('prompt-download').checked = settings.promptBeforeDownload;
    
    // Platformy
    Object.keys(settings.enabledPlatforms).forEach(platform => {
      const checkbox = document.getElementById(`platform-${platform}`);
      if (checkbox) {
        checkbox.checked = settings.enabledPlatforms[platform];
      }
    });
  });
}

/**
 * Nastavení event listenerů
 */
function setupEventListeners() {
  // Uložit nastavení
  document.getElementById('save-settings-btn').addEventListener('click', saveSettings);
  
  // Resetovat nastavení
  document.getElementById('reset-settings-btn').addEventListener('click', resetSettings);
  
  // Vymazat historii
  document.getElementById('clear-history-btn').addEventListener('click', clearHistory);
}

/**
 * Uloží nastavení
 */
function saveSettings() {
  const settings = {
    organizeByPlatform: document.getElementById('organize-platform').checked,
    organizeByDate: document.getElementById('organize-date').checked,
    renameFiles: document.getElementById('rename-files').checked,
    promptBeforeDownload: document.getElementById('prompt-download').checked,
    enabledPlatforms: {
      facebook: document.getElementById('platform-facebook').checked,
      instagram: document.getElementById('platform-instagram').checked,
      twitter: document.getElementById('platform-twitter').checked,
      youtube: document.getElementById('platform-youtube').checked,
      tiktok: document.getElementById('platform-tiktok').checked,
      pinterest: document.getElementById('platform-pinterest').checked,
      xhamster: document.getElementById('platform-xhamster').checked
    }
  };
  
  chrome.runtime.sendMessage(
    { type: 'SAVE_SETTINGS', data: settings },
    (response) => {
      if (response.success) {
        showSaveConfirmation();
      }
    }
  );
}

/**
 * Resetuje nastavení na výchozí
 */
function resetSettings() {
  if (confirm('Opravdu chceš resetovat všechna nastavení na výchozí hodnoty?')) {
    const defaultSettings = {
      organizeByPlatform: true,
      organizeByDate: true,
      renameFiles: true,
      promptBeforeDownload: true,
      enabledPlatforms: {
        facebook: true,
        instagram: true,
        twitter: true,
        youtube: false,
        tiktok: false,
        pinterest: false,
        xhamster: false
      }
    };
    
    chrome.runtime.sendMessage(
      { type: 'SAVE_SETTINGS', data: defaultSettings },
      (response) => {
        if (response.success) {
          loadSettings();
          showSaveConfirmation();
        }
      }
    );
  }
}

/**
 * Vymaže historii
 */
function clearHistory() {
  if (confirm('Opravdu chceš vymazat celou historii stahování?')) {
    chrome.storage.local.set({ downloadHistory: [] }, () => {
      loadHistory();
    });
  }
}

/**
 * Zobrazí potvrzení uložení
 */
function showSaveConfirmation() {
  const statusBox = document.getElementById('status-message');
  const originalContent = statusBox.innerHTML;
  
  statusBox.innerHTML = '✅ Nastavení uloženo!';
  statusBox.className = 'status-box success';
  
  setTimeout(() => {
    statusBox.innerHTML = originalContent;
    statusBox.className = 'status-box';
  }, 2000);
}
