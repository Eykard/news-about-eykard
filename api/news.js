const memoryCache = new Map();
const CACHE_TTL = 15 * 60 * 1000;

export default async function handler(req, res) {
  const apiKey = process.env.NEWSDATA_API_KEY;
  if (!apiKey || apiKey === 'tu_clave_aqui') {
    return res.status(200).json({ demoMode: true, results: [] });
  }

  const { category = 'top', q = '', country = '', language = 'es', image = '1', page = '' } = req.query;
  const cacheKey = JSON.stringify({ category, q, country, language, image, page });
  const cached = memoryCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json({ ...cached.data, fromCache: true });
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
      return res.status(response.status).json({ error: true, status: response.status });
    }

    const data = await response.json();
    memoryCache.set(cacheKey, { timestamp: Date.now(), data });
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: true, message: 'Error en Vercel Serverless Proxy' });
  }
}