// Media Downloader - Facebook Omnipotent Video Bridge v15
(function() {
  const interceptedVideoUrls = new Set();

  // 1. SÍŤOVÁ PAST (Zachytávání video streamů přímo z datových toků FB)
  function extractUrlsFromString(str) {
    if (!str || typeof str !== 'string') return;
    
    // Vzor pro GraphQL JSON pole (Reels a nová videa)
    const regex = /"playable_url(_quality_hd)?"\s*:\s*"([^"]+)"/g;
    let match;
    while ((match = regex.exec(str)) !== null) {
      let url = match[2].replace(/\\/g, '');
      if (url.startsWith('http')) interceptedVideoUrls.add(url);
    }
    
    // Vzor pro přímé CDN odkazy na MP4 struktury
    const genericRegex = /(https?:\/\/[^\s"]+fbcdn\.net[^\s"]+(?:\.mp4|cat=video|bytestart=)[^\s"]+)/g;
    while ((match = genericRegex.exec(str)) !== null) {
      let url = match[1].replace(/\\/g, '');
      if (!url.includes('.jpg') && !url.includes('.png')) {
        interceptedVideoUrls.add(url);
      }
    }
  }

  // Sledování Fetch požadavků
  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    const response = await originalFetch(...args);
    try {
      const clone = response.clone();
      const text = await clone.text();
      extractUrlsFromString(text);
    } catch (e) {}
    return response;
  };

  // Sledování XHR (AJAX) požadavků
  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url) {
    this.addEventListener('readystatechange', function() {
      if (this.readyState === 4) {
        try { extractUrlsFromString(this.responseText); } catch (e) {}
      }
    });
    return originalOpen.apply(this, arguments);
  };

  // 2. HLUBOKÝ REZIDENTNÍ SKENER OBJEKTŮ
  function findVideoUrlsInObject(obj, depth = 0, seen = new Set()) {
    const urls = [];
    if (depth > 12 || !obj || typeof obj !== 'object' || seen.has(obj)) return urls;
    seen.add(obj);
    
    if (typeof obj.playable_url === 'string') urls.push(obj.playable_url);
    if (typeof obj.playable_url_quality_hd === 'string') urls.push(obj.playable_url_quality_hd);
    if (typeof obj.browser_native_hd_url === 'string') urls.push(obj.browser_native_hd_url);
    if (typeof obj.browser_native_sd_url === 'string') urls.push(obj.browser_native_sd_url);

    for (let key in obj) {
      try {
        const val = obj[key];
        if (typeof val === 'string') {
          if ((val.includes('fbcdn.net') || val.includes('scontent')) && (val.includes('.mp4') || val.includes('cat=video'))) {
            urls.push(val);
          }
        } else if (typeof val === 'object' && val !== null) {
          urls.push(...findVideoUrlsInObject(val, depth + 1, seen));
        }
      } catch(e) {}
    }
    return urls;
  }

  // 3. VERTIKÁLNÍ DOM & FIBER ANALÝZA
  function scanVideos() {
    document.querySelectorAll('video').forEach(video => {
      if (video.dataset.mdVideoUrl) return;

      let foundUrls = [];
      let currentEl = video;

      // Šplháme až o 8 úrovní výše v DOM struktuře pro dešifrování nadřazených React komponent
      for (let i = 0; i < 8; i++) {
        if (!currentEl) break;
        const reactKey = Object.keys(currentEl).find(k => k.startsWith('__reactFiber$') || k.startsWith('__reactProps$'));
        if (reactKey && currentEl[reactKey]) {
          foundUrls.push(...findVideoUrlsInObject(currentEl[reactKey]));
        }
        currentEl = currentEl.parentElement;
      }

      // Pročištění výsledků
      let cleanUrls = [...new Set(foundUrls)].filter(u => u.startsWith('http') && !u.includes('.jpg') && !u.includes('.png'));

      // ZÁCHRANNÁ SÍŤ: Pokud selhal skener komponent, vytáhneme data ze síťového zachytávače
      if (cleanUrls.length === 0 && interceptedVideoUrls.size > 0) {
        cleanUrls = Array.from(interceptedVideoUrls).reverse();
      }

      if (cleanUrls.length > 0) {
        // Upřednostníme HD kvalitu streamu
        const hdUrl = cleanUrls.find(u => u.includes('quality_hd') || u.toLowerCase().includes('hd') || u.includes('_n.mp4'));
        video.dataset.mdVideoUrl = hdUrl || cleanUrls[0];
        video.setAttribute('data-md-video-ready', 'true');
        
        // Signalizace do hlavního skriptu rozšíření
        video.dispatchEvent(new CustomEvent('md_video_found_direct', { bubbles: true }));
      }
    });
  }

  setInterval(scanVideos, 1000);
})();