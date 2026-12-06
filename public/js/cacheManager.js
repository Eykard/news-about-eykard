class NewsCacheManager {
  constructor(pageSize = 16) {
    this.PAGE_SIZE = pageSize;
    this.CACHE_TTL_MS = 15 * 60 * 1000;
    this.memoryCache = new Map();
  }

  static truncateToWords(text, maxWords = 20) {
    if (!text) return '';
    const clean = text.replace(/\s+/g, ' ').trim();
    const words = clean.split(' ');
    if (words.length <= maxWords) return clean;
    return words.slice(0, maxWords).join(' ') + '...';
  }

  _buildKey(filters) {
    return `eykard_news_${filters.category}_${filters.q}_${filters.country}_${filters.language}_${filters.image}`;
  }

  _getFromStorage(key) {
    if (this.memoryCache.has(key)) {
      const entry = this.memoryCache.get(key);
      if (Date.now() - entry.timestamp < this.CACHE_TTL_MS) return entry;
    }
    try {
      const raw = sessionStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.timestamp < this.CACHE_TTL_MS) {
        this.memoryCache.set(key, parsed);
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  _saveToStorage(key, entry) {
    this.memoryCache.set(key, entry);
    try {
      sessionStorage.setItem(key, JSON.stringify(entry));
    } catch (_) {}
  }

  async getPage(filters, pageNumber = 1) {
    const key = this._buildKey(filters);
    let bucket = this._getFromStorage(key) || {
      timestamp: Date.now(),
      articles: [],
      nextPageCursor: null,
      exhausted: false,
      demoMode: false
    };

    const neededCount = pageNumber * this.PAGE_SIZE;
    let attempts = 0;

    if (window.location.protocol === 'file:') {
      bucket.demoMode = true;
      bucket.exhausted = true;
      bucket.articles = this._filterMockData(filters);
    }

    while (bucket.articles.length < neededCount && !bucket.exhausted && attempts < 5) {
      attempts++;
      try {
        const params = new URLSearchParams({
          category: filters.category,
          q: filters.q,
          country: filters.country,
          language: filters.language,
          image: filters.image ? '1' : '0'
        });
        if (bucket.nextPageCursor) params.set('page', bucket.nextPageCursor);

        const res = await fetch(`/api/news?${params.toString()}`);
        const data = await res.json();

        if (data.demoMode || data.error) {
          bucket.demoMode = true;
          bucket.exhausted = true;
          bucket.articles = this._filterMockData(filters);
          break;
        }

        const incoming = Array.isArray(data.results) ? data.results : [];
        const seenIds = new Set(bucket.articles.map(a => a.article_id || a.link));

        for (const item of incoming) {
          const uid = item.article_id || item.link;
          if (uid && !seenIds.has(uid)) {
            seenIds.add(uid);
            bucket.articles.push(item);
          }
        }

        bucket.nextPageCursor = data.nextPage || null;
        if (!bucket.nextPageCursor || incoming.length === 0) {
          bucket.exhausted = true;
        }
      } catch (_) {
        bucket.demoMode = true;
        bucket.exhausted = true;
        bucket.articles = this._filterMockData(filters);
        break;
      }
    }

    bucket.timestamp = Date.now();
    this._saveToStorage(key, bucket);

    const start = (pageNumber - 1) * this.PAGE_SIZE;
    const pageItems = bucket.articles.slice(start, start + this.PAGE_SIZE);
    const totalPages = Math.max(1, Math.ceil(bucket.articles.length / this.PAGE_SIZE));

    return {
      articles: pageItems,
      totalPages,
      hasMore: !bucket.exhausted || pageNumber < totalPages,
      demoMode: bucket.demoMode,
      fromCache: attempts === 0
    };
  }

  _filterMockData(filters) {
    const lang = ['es', 'en', 'fr'].includes(filters.language) ? filters.language : 'es';
    return window.EYKARD_MOCK_NEWS.filter(item => {
      const catMatch = filters.category === 'top' || filters.category === 'all' || item.category === filters.category;
      const titleText = (item.title[lang] || item.title.es).toLowerCase();
      const qMatch = !filters.q || titleText.includes(filters.q.toLowerCase());
      return catMatch && qMatch;
    });
  }
}

window.NewsCacheManager = NewsCacheManager;