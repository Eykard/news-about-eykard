require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const serverCache = new Map();
const CACHE_TTL = 15 * 60 * 1000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    portal: 'News about Eykard',
    hasApiKey: Boolean(process.env.NEWSDATA_API_KEY && process.env.NEWSDATA_API_KEY !== 'tu_clave_aqui'),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/news', async (req, res) => {
  const apiKey = process.env.NEWSDATA_API_KEY;
  if (!apiKey || apiKey === 'tu_clave_aqui') {
    return res.status(200).json({ demoMode: true, results: [] });
  }

  const { category = 'top', q = '', country = '', language = 'es', image = '1', page = '' } = req.query;
  const cacheKey = JSON.stringify({ category, q, country, language, image, page });

  const cached = serverCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return res.json({ ...cached.data, fromServerCache: true });
  }

  try {
    const url = new URL('https://newsdata.io/api/1/latest');
    url.searchParams.set('apikey', apiKey);
    if (category && category !== 'all') url.searchParams.set('category', category);
    if (q) url.searchParams.set('q', q);
    if (country && country !== 'all') url.searchParams.set('country', country);
    if (language && language !== 'all') url.searchParams.set('language', language);
    if (image === '1') url.searchParams.set('image', '1');
    if (page) url.searchParams.set('page', page);

    const response = await fetch(url.toString());
    if (!response.ok) {
      return res.status(response.status).json({
        error: true,
        status: response.status,
        message: `Error desde NewsData.io (HTTP ${response.status})`
      });
    }

    const data = await response.json();
    serverCache.set(cacheKey, { timestamp: Date.now(), data });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: true, message: 'Error de conexión con el proveedor de noticias.' });
  }
});

app.get('/api/article-full', async (req, res) => {
  const targetUrl = req.query.url;
  if (!targetUrl) {
    return res.status(400).json({ error: 'URL requerida' });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(targetUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
      }
    });
    clearTimeout(timeout);

    const html = await response.text();
    const cleaned = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<nav[\s\S]*?<\/nav>/gi, '')
      .replace(/<footer[\s\S]*?<\/footer>/gi, '')
      .replace(/<header[\s\S]*?<\/header>/gi, '');

    const authorMatch = cleaned.match(/<meta[^>]+name=["']author["'][^>]+content=["']([^"']+)["']/i);
    const author = authorMatch ? authorMatch[1].trim() : 'Redacción News about Eykard';

    const pMatches = [...cleaned.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
    const paragraphs = pMatches
      .map(m => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
      .filter(text => text.length > 65 && !/cookie|suscr[ií]bete|derechos reservados|privacy policy/i.test(text));

    res.json({
      author,
      paragraphs: paragraphs.slice(0, 18)
    });
  } catch (err) {
    clearTimeout(timeout);
    res.status(200).json({ author: 'Redacción Editorial', paragraphs: [] });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 News about Eykard corriendo en http://localhost:${PORT}`);
});