const ytdl = require('@distube/ytdl-core');

exports.validateURL = ytdl.validateURL;

exports.getVideoInfo = async (url) => {
  const info = await ytdl.getInfo(url);
  const video = info.videoDetails;

  return {
    title: video.title,
    lengthSeconds: video.lengthSeconds,
    thumbnails: video.thumbnails,
    author: video.author.name,
    viewCount: video.viewCount,
    formats: info.formats.map(f => ({
      quality: f.qualityLabel,
      mimeType: f.mimeType,
      url: f.url
    }))
  };
};

exports.getRawInfo = ytdl.getInfo;

exports.downloadStream = (url, format) => {
  const filter = format === 'mp3' ? 'audioonly' : 'audioandvideo';
  return ytdl(url, { filter });
};
