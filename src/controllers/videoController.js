const youtubeService = require('../services/youtubeService');
const sanitizeTitle = require('../utils/sanitizeTitle');

exports.getVideoInfo = async (req, res) => {
  const { url } = req.body;

  if (!youtubeService.validateURL(url)) {
    return res.status(400).json({ error: 'URL inválida' });
  }

  try {
    const info = await youtubeService.getVideoInfo(url);
    res.json(info);
  } catch (error) {
    console.error('❌ Error al obtener info:', error);
    res.status(500).json({ error: 'Error interno', details: error.message });
  }
};

exports.downloadVideo = async (req, res) => {
  const { url, format } = req.body;

  if (!youtubeService.validateURL(url)) {
    return res.status(400).json({ error: 'URL inválida' });
  }

  try {
    const info = await youtubeService.getRawInfo(url);
    const title = sanitizeTitle(info.videoDetails.title);

    res.setHeader('Content-Disposition', `attachment; filename="${title}.${format}"`);
    res.setHeader('Content-Type', format === 'mp3' ? 'audio/mpeg' : 'video/mp4');

    const stream = youtubeService.downloadStream(url, format);
    stream.pipe(res);
  } catch (error) {
    console.error('❌ Error al descargar:', error);
    res.status(500).json({ error: 'Error interno', details: error.message });
  }
};
