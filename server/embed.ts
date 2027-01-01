/**
 * The admin "embed" field takes an iframe or a plain YouTube/Instagram link.
 * Instagram's own embed snippet needs a script tag, which React does not run,
 * so its links are turned into an iframe here.
 */
export function toEmbed(input: string) {
  const value = input.trim();
  if (value.startsWith('<iframe')) return value;

  const instagram = value.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/);
  const youtube = value.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^\s"]*&)?v=|shorts\/|embed\/))([\w-]{11})/
  );

  const src = instagram
    ? `https://www.instagram.com/${instagram[1] === 'reels' ? 'reel' : instagram[1]}/${instagram[2]}/embed`
    : youtube
      ? `https://www.youtube.com/embed/${youtube[1]}`
      : null;

  return src
    ? `<iframe src="${src}" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
    : value;
}
