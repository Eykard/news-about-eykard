document.addEventListener('DOMContentLoaded', () => {
  const I18N = {
    es: {
      withPhoto: 'Con Foto',
      cat_top: 'Principales',
      cat_technology: 'Tecnología',
      cat_business: 'Negocios',
      cat_science: 'Ciencia',
      cat_health: 'Salud',
      cat_sports: 'Deportes',
      cat_entertainment: 'Entretenimiento',
      cat_world: 'Mundo',
      breaking: 'ÚLTIMA HORA',
      demoTitle: 'Modo Edición Curada Eykard:',
      demoDesc: 'Mostrando reportajes listos para personalizar. Edita image_url en mockData.js o configura NEWSDATA_API_KEY en .env.',
      readMore: 'Leer más →',
      readTime: 'min de lectura',
      tabFull: '📖 Noticia Completa',
      tabWeb: '🌐 Vista Web (WebView)',
      goSource: 'Ir a la fuente oficial ↗',
      closeBtn: '✕ Cerrar',
      ttsReady: 'Narrador Editorial Listo',
      ttsSpeaking: 'Narrando artículo en español...',
      ttsPaused: 'Narración en pausa',
      ttsPlay: '▶ Escuchar',
      ttsPause: '⏸ Pausar',
      ttsStop: '⏹ Detener',
      keyTakeaways: '⚡ Puntos Clave del Reportaje',
      shareArticle: 'Difundir reportaje:',
      shareNative: 'Compartir',
      copyLink: '📋 Copiar enlace',
      copied: '✅ ¡Enlace copiado!',
      reloadWeb: '🔄 Recargar vista',
      iframeBlockedDesc: 'Algunos medios restringen la visualización incrustada por políticas X-Frame-Options. Puedes leer el artículo íntegro en nuestra pestaña editorial o abrir el portal original.',
      backToReading: 'Volver a Noticia Completa',
      backToTop: '↑ Volver arriba',
      prev: '← Anterior',
      next: 'Siguiente →',
      justNow: 'Hace unos segundos',
      minsAgo: (m) => `Hace ${m} min`,
      hoursAgo: (h) => `Hace ${h} h`,
      yesterday: 'Ayer'
    },
    en: {
      withPhoto: 'With Photo',
      cat_top: 'Top Stories',
      cat_technology: 'Technology',
      cat_business: 'Business',
      cat_science: 'Science',
      cat_health: 'Health',
      cat_sports: 'Sports',
      cat_entertainment: 'Entertainment',
      cat_world: 'World',
      breaking: 'BREAKING NEWS',
      demoTitle: 'Eykard Curated Edition Mode:',
      demoDesc: 'Showing customizable reports. Edit image_url in mockData.js or set NEWSDATA_API_KEY in .env.',
      readMore: 'Read more →',
      readTime: 'min read',
      tabFull: '📖 Full Article',
      tabWeb: '🌐 WebView',
      goSource: 'Go to official source ↗',
      closeBtn: '✕ Close',
      ttsReady: 'Editorial Narrator Ready',
      ttsSpeaking: 'Reading article in English...',
      ttsPaused: 'Narration paused',
      ttsPlay: '▶ Listen',
      ttsPause: '⏸ Pause',
      ttsStop: '⏹ Stop',
      keyTakeaways: '⚡ Key Takeaways',
      shareArticle: 'Share report:',
      shareNative: 'Share',
      copyLink: '📋 Copy link',
      copied: '✅ Link copied!',
      reloadWeb: '🔄 Reload view',
      iframeBlockedDesc: 'Some publishers restrict embedded framing via X-Frame-Options. You can read the complete story in our editorial tab or open the official source.',
      backToReading: 'Back to Full Article',
      backToTop: '↑ Back to top',
      prev: '← Previous',
      next: 'Next →',
      justNow: 'Just now',
      minsAgo: (m) => `${m} min ago`,
      hoursAgo: (h) => `${h}h ago`,
      yesterday: 'Yesterday'
    },
    fr: {
      withPhoto: 'Avec Photo',
      cat_top: 'À la une',
      cat_technology: 'Technologie',
      cat_business: 'Économie',
      cat_science: 'Science',
      cat_health: 'Santé',
      cat_sports: 'Sports',
      cat_entertainment: 'Divertissement',
      cat_world: 'Monde',
      breaking: 'DERNIÈRE MINUTE',
      demoTitle: 'Mode Édition Curatée Eykard :',
      demoDesc: 'Affichage des reportages personnalisables. Modifiez image_url dans mockData.js ou NEWSDATA_API_KEY dans .env.',
      readMore: 'Lire la suite →',
      readTime: 'min de lecture',
      tabFull: '📖 Article Complet',
      tabWeb: '🌐 Vue Web (WebView)',
      goSource: 'Aller à la source officielle ↗',
      closeBtn: '✕ Fermer',
      ttsReady: 'Narrateur Éditorial Prêt',
      ttsSpeaking: 'Lecture de l’article en français...',
      ttsPaused: 'Lecture en pause',
      ttsPlay: '▶ Écouter',
      ttsPause: '⏸ Pause',
      ttsStop: '⏹ Arrêter',
      keyTakeaways: '⚡ Points Clés du Reportage',
      shareArticle: 'Partager le reportage :',
      shareNative: 'Partager',
      copyLink: '📋 Copier le lien',
      copied: '✅ Lien copié !',
      reloadWeb: '🔄 Recharger la vue',
      iframeBlockedDesc: 'Certains médias bloquent l’affichage intégré (X-Frame-Options). Lisez l’article complet dans notre onglet éditorial ou ouvrez la source officielle.',
      backToReading: 'Retour à l’article complet',
      backToTop: '↑ Haut de page',
      prev: '← Précédent',
      next: 'Suivant →',
      justNow: 'À l’instant',
      minsAgo: (m) => `Il y a ${m} min`,
      hoursAgo: (h) => `Il y a ${h} h`,
      yesterday: 'Hier'
    }
  };

  const state = {
    uiLang: localStorage.getItem('eykard_lang') || 'es',
    theme: localStorage.getItem('eykard_theme') || 'dark',
    category: 'top',
    q: '',
    country: 'all',
    language: 'es',
    image: true,
    page: 1,
    currentArticle: null,
    ttsVolume: 1,
    ttsActive: false
  };

  const cacheManager = new NewsCacheManager(16);
  const newsGrid = document.getElementById('newsGrid');
  const paginationBar = document.getElementById('paginationBar');

  document.documentElement.setAttribute('data-theme', state.theme);
  document.getElementById('themeToggleBtn').textContent = state.theme === 'dark' ? '☀️' : '🌙';

  function applyI18n() {
    const dict = I18N[state.uiLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') el.textContent = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === state.uiLang);
    });
  }

  function formatRelativeTime(isoDate) {
    const dict = I18N[state.uiLang];
    const diffSec = Math.max(1, Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000));
    if (diffSec < 60) return dict.justNow;
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return dict.minsAgo(mins);
    const hours = Math.floor(mins / 60);
    if (hours < 24) return dict.hoursAgo(hours);
    return dict.yesterday;
  }

  function normalizeArticle(raw) {
    const lang = state.uiLang;
    const isLocalizedObj = raw.title && typeof raw.title === 'object';
    const title = isLocalizedObj ? (raw.title[lang] || raw.title.es) : (raw.title || 'Sin titular');
    const description = isLocalizedObj ? (raw.description[lang] || raw.description.es) : (raw.description || raw.content || '');
    const paragraphs = isLocalizedObj
      ? (raw.content[lang] || raw.content.es)
      : (raw.content ? raw.content.split(/\n+/).filter(Boolean) : [description]);

    const category = Array.isArray(raw.category) ? raw.category[0] : (raw.category || 'general');
    const source = raw.source_name || raw.source_id || 'News about Eykard';
    const fallbackUrl = window.EYKARD_DEFAULT_IMAGE || '';
    const imageUrl = (typeof raw.image_url === 'string' && raw.image_url.trim()) ? raw.image_url.trim() : fallbackUrl;

    return {
      id: raw.article_id || raw.link,
      title,
      description,
      paragraphs,
      category,
      source,
      pubDate: raw.pubDate || new Date().toISOString(),
      image: imageUrl,
      fallbackImage: fallbackUrl,
      link: raw.link || 'https://newsdata.io/'
    };
  }

  function renderSkeletons() {
    newsGrid.innerHTML = Array.from({ length: 16 })
      .map(() => `<div class="skeleton-card" aria-hidden="true"></div>`)
      .join('');
  }

  async function loadNews() {
    renderSkeletons();
    try {
      const result = await cacheManager.getPage({
        category: state.category,
        q: state.q,
        country: state.country,
        language: state.language,
        image: state.image
      }, state.page);

      document.getElementById('demoBanner').classList.toggle('hidden', !result.demoMode);
      document.getElementById('cacheStatusBadge').textContent = result.fromCache ? '⚡ CACHÉ INSTANTÁNEA' : '🌐 API SINCRONIZADA';
      document.getElementById('pageIndicator').textContent = `${state.uiLang === 'en' ? 'Page' : state.uiLang === 'fr' ? 'Page' : 'Página'} ${state.page}`;

      const normalized = result.articles.map(normalizeArticle);
      if (normalized.length > 0) {
        document.getElementById('tickerText').textContent = normalized.slice(0, 4).map(a => `★ ${a.title}`).join('   •   ');
      }

      newsGrid.innerHTML = '';
      normalized.forEach(article => {
        const summary20 = NewsCacheManager.truncateToWords(article.description || article.title, 20);
        const wordCount = article.paragraphs.join(' ').split(/\s+/).length;
        const readMins = Math.max(2, Math.ceil(wordCount / 180));

        const card = document.createElement('article');
        card.className = 'news-card';
        card.innerHTML = `
          <div class="news-card-inner">
            <div class="card-img-wrap">
              <img src="${article.image}" alt="${article.title}" />
              <span class="card-cat-pill">${article.category}</span>
            </div>
            <div class="card-body">
              <div class="card-meta-row">
                <span class="card-source">${article.source}</span>
                <span>${formatRelativeTime(article.pubDate)}</span>
              </div>
              <h2 class="card-title">${article.title}</h2>
              <p class="card-summary">${summary20}</p>
              <div class="card-footer">
                <span class="read-time">⏱ ${readMins} ${I18N[state.uiLang].readTime}</span>
                <button class="card-read-btn">${I18N[state.uiLang].readMore}</button>
              </div>
            </div>
          </div>
        `;

        const imgEl = card.querySelector('img');
        imgEl.onerror = () => {
          imgEl.onerror = null;
          if (article.fallbackImage) imgEl.src = article.fallbackImage;
        };

        card.querySelector('.card-read-btn').addEventListener('click', () => openArticleModal(article));
        newsGrid.appendChild(card);
      });

      renderPagination(result.totalPages, result.hasMore);
    } catch (err) {
      newsGrid.innerHTML = `<p style="padding:1rem;color:#F87171;">Error al cargar noticias: ${err.message}</p>`;
    }
  }

  function renderPagination(totalPages, hasMore) {
    const dict = I18N[state.uiLang];
    paginationBar.innerHTML = '';

    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.textContent = dict.prev;
    prevBtn.disabled = state.page <= 1;
    prevBtn.onclick = () => { state.page--; loadNews(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    paginationBar.appendChild(prevBtn);

    const maxPages = hasMore ? Math.max(totalPages, state.page + 1) : totalPages;
    for (let p = 1; p <= maxPages; p++) {
      const btn = document.createElement('button');
      btn.className = `page-btn ${p === state.page ? 'active' : ''}`;
      btn.textContent = p;
      btn.onclick = () => { state.page = p; loadNews(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
      paginationBar.appendChild(btn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.textContent = dict.next;
    nextBtn.disabled = !hasMore && state.page >= totalPages;
    nextBtn.onclick = () => { state.page++; loadNews(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    paginationBar.appendChild(nextBtn);
  }

  async function openArticleModal(article) {
    stopTTS();
    state.currentArticle = article;

    const modal = document.getElementById('articleModal');
    modal.classList.remove('hidden');
    switchModalTab('full');

    const modalImg = document.getElementById('modalImage');
    modalImg.onerror = () => {
      modalImg.onerror = null;
      if (article.fallbackImage) modalImg.src = article.fallbackImage;
    };
    modalImg.src = article.image;

    document.getElementById('modalCategoryBadge').textContent = article.category.toUpperCase();
    document.getElementById('modalSource').textContent = article.source;
    document.getElementById('modalAuthor').textContent = 'Por Redacción News about Eykard';
    document.getElementById('modalDate').textContent = formatRelativeTime(article.pubDate);
    document.getElementById('modalLangTag').textContent = `Idioma: ${state.uiLang.toUpperCase()}`;
    document.getElementById('modalTitle').textContent = article.title;
    document.getElementById('modalExternalBtn').href = article.link;
    document.getElementById('blockedExternalLink').href = article.link;
    document.getElementById('webviewUrlDisplay').textContent = article.link;
    document.getElementById('articleIframe').src = article.link;

    const takeaways = [
      article.title,
      NewsCacheManager.truncateToWords(article.description || article.paragraphs[0], 24),
      `Fuente verificada: ${article.source} — Edición News about Eykard.`
    ];
    document.getElementById('modalTakeawaysList').innerHTML = takeaways.map(t => `<li>${t}</li>`).join('');

    const bodyContainer = document.getElementById('modalArticleBody');
    bodyContainer.innerHTML = article.paragraphs.map(p => `<p>${p}</p>`).join('');

    if (article.link && !article.id.startsWith('eyk-') && window.location.protocol !== 'file:') {
      try {
        const res = await fetch(`/api/article-full?url=${encodeURIComponent(article.link)}`);
        const extracted = await res.json();
        if (extracted.author) {
          document.getElementById('modalAuthor').textContent = `Por ${extracted.author}`;
        }
        if (Array.isArray(extracted.paragraphs) && extracted.paragraphs.length > 1) {
          bodyContainer.innerHTML = extracted.paragraphs.map(p => `<p>${p}</p>`).join('');
          article.paragraphs = extracted.paragraphs;
        }
      } catch (_) {}
    }

    const totalWords = article.paragraphs.join(' ').split(/\s+/).length;
    document.getElementById('modalReadTime').textContent = `${Math.max(2, Math.ceil(totalWords / 180))} ${I18N[state.uiLang].readTime}`;
  }

  function closeModal() {
    stopTTS();
    document.getElementById('articleIframe').src = 'about:blank';
    document.getElementById('articleModal').classList.add('hidden');
  }

  function switchModalTab(tab) {
    const isFull = tab === 'full';
    document.getElementById('tabFullArticle').classList.toggle('active', isFull);
    document.getElementById('tabWebView').classList.toggle('active', !isFull);
    document.getElementById('viewFullArticle').classList.toggle('hidden', !isFull);
    document.getElementById('viewWebView').classList.toggle('hidden', isFull);
  }

  function stopTTS() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    state.ttsActive = false;
    document.getElementById('ttsWaveDot').classList.remove('speaking');
    document.getElementById('ttsStatusLabel').textContent = I18N[state.uiLang].ttsReady;
    document.getElementById('ttsPauseBtn').disabled = true;
    document.getElementById('ttsStopBtn').disabled = true;
  }

  function playTTS() {
    if (!('speechSynthesis' in window) || !state.currentArticle) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      document.getElementById('ttsWaveDot').classList.add('speaking');
      document.getElementById('ttsStatusLabel').textContent = I18N[state.uiLang].ttsSpeaking;
      return;
    }

    stopTTS();
    const langMap = { es: 'es-ES', en: 'en-US', fr: 'fr-FR' };
    const targetLocale = langMap[state.uiLang] || 'es-ES';
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find(v => v.lang.toLowerCase().startsWith(state.uiLang));

    const chunks = [state.currentArticle.title, ...state.currentArticle.paragraphs];
    state.ttsActive = true;
    document.getElementById('ttsWaveDot').classList.add('speaking');
    document.getElementById('ttsStatusLabel').textContent = I18N[state.uiLang].ttsSpeaking;
    document.getElementById('ttsPauseBtn').disabled = false;
    document.getElementById('ttsStopBtn').disabled = false;

    chunks.forEach((text, index) => {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = targetLocale;
      if (matchedVoice) utter.voice = matchedVoice;
      utter.volume = state.ttsVolume;
      if (index === chunks.length - 1) {
        utter.onend = () => stopTTS();
      }
      window.speechSynthesis.speak(utter);
    });
  }

  function updateVolume(val) {
    state.ttsVolume = Math.min(1, Math.max(0, Number(val)));
    document.getElementById('volSlider').value = state.ttsVolume;
    document.getElementById('volBadge').textContent = `${Math.round(state.ttsVolume * 100)}%`;
    document.getElementById('volIcon').textContent = state.ttsVolume === 0 ? '🔇' : state.ttsVolume < 0.5 ? '🔉' : '🔊';
  }

  let searchTimer;
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');

  searchInput.addEventListener('input', (e) => {
    clearSearchBtn.classList.toggle('hidden', !e.target.value);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.q = e.target.value.trim();
      state.page = 1;
      loadNews();
    }, 400);
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    state.q = '';
    state.page = 1;
    loadNews();
  });

  document.getElementById('countrySelect').addEventListener('change', (e) => {
    state.country = e.target.value;
    state.page = 1;
    loadNews();
  });

  document.getElementById('newsLangSelect').addEventListener('change', (e) => {
    state.language = e.target.value;
    state.page = 1;
    loadNews();
  });

  document.getElementById('imageOnlySwitch').addEventListener('change', (e) => {
    state.image = e.target.checked;
    state.page = 1;
    loadNews();
  });

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.cat;
      state.page = 1;
      loadNews();
    });
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      stopTTS();
      state.uiLang = btn.dataset.lang;
      localStorage.setItem('eykard_lang', state.uiLang);
      applyI18n();
      loadNews();
    });
  });

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('eykard_theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeToggleBtn').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('headerControls').classList.toggle('open');
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('articleModal').addEventListener('click', (e) => {
    if (e.target.id === 'articleModal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  document.getElementById('tabFullArticle').addEventListener('click', () => switchModalTab('full'));
  document.getElementById('tabWebView').addEventListener('click', () => switchModalTab('web'));
  document.getElementById('backToFullBtn').addEventListener('click', () => switchModalTab('full'));
  document.getElementById('reloadIframeBtn').addEventListener('click', () => {
    const iframe = document.getElementById('articleIframe');
    iframe.src = iframe.src;
  });

  document.getElementById('ttsPlayBtn').addEventListener('click', playTTS);
  document.getElementById('ttsPauseBtn').addEventListener('click', () => {
    window.speechSynthesis.pause();
    document.getElementById('ttsWaveDot').classList.remove('speaking');
    document.getElementById('ttsStatusLabel').textContent = I18N[state.uiLang].ttsPaused;
  });
  document.getElementById('ttsStopBtn').addEventListener('click', stopTTS);

  document.getElementById('volSlider').addEventListener('input', (e) => updateVolume(e.target.value));
  document.getElementById('volDownBtn').addEventListener('click', () => updateVolume(state.ttsVolume - 0.1));
  document.getElementById('volUpBtn').addEventListener('click', () => updateVolume(state.ttsVolume + 0.1));

  document.getElementById('shareWhatsappBtn').addEventListener('click', () => {
    if (!state.currentArticle) return;
    window.open(`https://wa.me/?text=${encodeURIComponent(state.currentArticle.title + ' - ' + state.currentArticle.link)}`, '_blank');
  });
  document.getElementById('shareXBtn').addEventListener('click', () => {
    if (!state.currentArticle) return;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(state.currentArticle.title)}&url=${encodeURIComponent(state.currentArticle.link)}`, '_blank');
  });
  document.getElementById('shareNativeBtn').addEventListener('click', () => {
    if (navigator.share && state.currentArticle) {
      navigator.share({ title: state.currentArticle.title, url: state.currentArticle.link });
    }
  });
  document.getElementById('copyLinkBtn').addEventListener('click', (e) => {
    if (!state.currentArticle) return;
    navigator.clipboard.writeText(state.currentArticle.link);
    e.target.textContent = I18N[state.uiLang].copied;
    setTimeout(() => { e.target.textContent = I18N[state.uiLang].copyLink; }, 2000);
  });

  document.getElementById('backToTopBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  applyI18n();
  loadNews();
});