// Steam yorumlarını sunucu tarafında çeker (CORS sorunu olmaz). Kullanım: /.netlify/functions/steam?id=730&language=turkish
exports.handler = async (event) => {
  const q = event.queryStringParameters || {};
  const id = String(q.id || '').replace(/\D/g, '');
  const lang = q.language === 'turkish' ? 'turkish' : 'english';
  if (!id) return { statusCode: 400, body: '{}' };
  const url = `https://store.steampowered.com/appreviews/${id}?json=1&language=${lang}&filter=recent&num_per_page=50&purchase_type=all`;
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' }, redirect: 'follow' });
    return { statusCode: r.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' }, body: await r.text() };
  } catch (e) {
    return { statusCode: 502, body: '{}' };
  }
};
